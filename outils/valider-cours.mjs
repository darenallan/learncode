// Vérifie les fichiers d'un cours avant de le publier dans cours.html.
// Usage : node outils/valider-cours.mjs "cours/SQL_Avancé"
// - Toujours : structure des briques et des exercices (ids uniques, index de QCM, trous ___…).
// - Si le cours a une base (seed) : exécute chaque exemple et chaque solution sur PostgreSQL 18 (PGlite).
// Code de sortie 1 s'il reste un problème.
import { readFileSync, readdirSync, existsSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import vm from "node:vm";

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const arg = process.argv[2];
if (!arg) {
  console.error('Usage : node outils/valider-cours.mjs "cours/<Nom>"');
  process.exit(2);
}
const rel = arg.replace(/\\/g, "/").replace(/^\.?\//, "").replace(/\/$/, "");
const dir = resolve(ROOT, rel);
if (!existsSync(dir)) {
  console.error("Dossier introuvable : " + dir);
  process.exit(2);
}

// Ordre des fichiers : celui de MANIFEST s'il y a une entrée, sinon cours.js puis les autres .js triés.
const html = readFileSync(join(ROOT, "cours.html"), "utf8");
const manifest = html.match(/const MANIFEST = (\[[\s\S]*?\]);/);
const entries = manifest ? vm.runInNewContext(manifest[1]) : [];
const sameDir = (m) => m.dir.replace(/\/$/, "").normalize("NFC") === rel.normalize("NFC");
let files = entries.find(sameDir)?.files;
if (!files) {
  console.log("(info) " + rel + " n'est pas encore dans MANIFEST (cours.html).");
  const js = readdirSync(dir).filter((f) => f.endsWith(".js") && f !== "cours.js");
  js.sort((a, b) => a.localeCompare(b, "fr", { numeric: true }));
  files = ["cours.js", ...js];
}

let problems = 0;
let db = null;
const bad = (where, msg) => {
  problems++;
  console.log("✗", where, "—", msg);
};
function finish() {
  if (db) db.close().catch(() => {});
  process.exit(problems ? 1 : 0);
}

const COURSES = [];
const ctx = {
  COURS: {
    add(c) {
      c.days = [];
      COURSES.push(c);
    },
    day(id, d) {
      const c = COURSES.find((x) => x.id === id);
      if (c) c.days.push(d);
      else bad(d.id || "?", 'COURS.day("' + id + '") : aucun cours avec cet id');
    },
  },
};
vm.createContext(ctx);
for (const f of files) {
  const p = join(dir, f);
  if (!existsSync(p)) {
    bad(f, "fichier listé mais absent");
    continue;
  }
  try {
    vm.runInContext(readFileSync(p, "utf8"), ctx, { filename: f });
  } catch (e) {
    bad(f, "erreur JavaScript : " + e.message);
  }
}
if (COURSES.length !== 1) {
  bad(rel, COURSES.length + " appel(s) à COURS.add (il en faut exactement 1, dans cours.js)");
  if (!COURSES.length) finish();
}
const c = COURSES[0];
for (const k of ["id", "title", "summary"]) if (!c[k]) bad("cours.js", "champ " + k + " manquant");

// Les cours déjà publiés ne doivent pas utiliser le même id.
for (const m of entries) {
  if (sameDir(m)) continue;
  const p = join(ROOT, m.dir, "cours.js");
  if (existsSync(p) && new RegExp("id:\\s*[\"']" + c.id + "[\"']").test(readFileSync(p, "utf8"))) bad("cours.js", 'id "' + c.id + '" déjà pris par ' + m.dir);
}

// PostgreSQL seulement si le cours a une base d'exemple.
let run = null;
if (c.seed) {
  let PGlite;
  try {
    ({ PGlite } = await import("@electric-sql/pglite"));
  } catch {
    console.error("PGlite manquant. Lance d'abord : npm install --prefix outils");
    process.exit(2);
  }
  const CLEAN = html.match(/const CLEAN = `([\s\S]*?)`;/)[1];
  const keep = (v) => v;
  const RAW = { rowMode: "array", parsers: { 1082: keep, 1083: keep, 1114: keep, 1184: keep, 1186: keep, 1266: keep } };
  db = await PGlite.create();
  try {
    await db.exec(CLEAN + c.seed);
  } catch (e) {
    bad("seed", e.message);
    finish();
  }
  if (c.bench) {
    try {
      await db.exec(c.bench);
    } catch (e) {
      bad("bench", e.message);
    }
  }
  const sets = (r) => r.filter((x) => x.fields && x.fields.length);
  run = async (sql, verify) => {
    await db.exec(CLEAN + c.seed);
    const r = await db.exec(sql, RAW);
    if (verify) {
      await db.exec("ROLLBACK").catch(() => {});
      return sets(await db.exec(verify, RAW));
    }
    return sets(r);
  };
}

// Python (Pyodide) seulement si le cours déclare lang: "python" ; même harnais que cours.html.
let pyRun = null;
if (c.lang === "python") {
  let loadPyodide;
  try {
    ({ loadPyodide } = await import("pyodide"));
  } catch {
    console.error("Pyodide manquant. Lance d'abord : npm install --prefix outils");
    process.exit(2);
  }
  const harness = html.match(/const PY_HARNESS = String\.raw`([\s\S]*?)`;/);
  if (!harness) {
    console.error("PY_HARNESS introuvable dans cours.html");
    process.exit(2);
  }
  const py = await loadPyodide();
  py.runPython(harness[1]);
  const f = py.globals.get("_lc_run");
  pyRun = (code, tests, stdin) => {
    const r = f(code, tests || "", stdin || "");
    const o = r.toJs({ dict_converter: Object.fromEntries });
    r.destroy();
    return o;
  };
}
const outNorm = (s) =>
  String(s || "")
    .replace(/\r/g, "")
    .split("\n")
    .map((l) => l.trimEnd())
    .join("\n")
    .replace(/\n+$/, "");
const optNorm = (s) => outNorm(String(s).replace(/`/g, "")).trim();
const short = (s) => JSON.stringify(outNorm(s)).slice(0, 110);
let toReview = 0;

const ids = new Set();
const dayIds = new Set();
let nb = 0;
let nex = 0;
if (!c.days.length) bad(rel, "aucun jour (COURS.day) chargé");
for (const d of c.days) {
  if (!d.id || !d.label || !d.title) bad(d.id || "jour ?", "id, label ou title manquant");
  if (dayIds.has(d.id)) bad(d.id, "id de jour dupliqué");
  dayIds.add(d.id);
  if (!d.bricks?.length) bad(d.id, "aucune brique");
  for (const b of d.bricks || []) {
    nb++;
    if (ids.has(b.id)) bad(b.id, "id de brique dupliqué");
    ids.add(b.id);
    if (!b.title || !b.learn?.length || !b.ex?.length) bad(b.id, "title, learn ou ex manquant");
    if (b.bench && !c.bench) bad(b.id, "bench:true mais le cours n'a pas de bench");
    for (const k of b.keys || []) if (!Array.isArray(k) || k.length !== 2) bad(b.id, "keys : chaque entrée doit être [terme, définition]");
    if (b.code && run) {
      try {
        await run(b.code);
      } catch (e) {
        bad(b.id + " code", e.message);
      }
    }
    if (b.code && pyRun && !b.brut) {
      const r = pyRun(b.code, "", b.stdin);
      if (r.err && !b.codeErr) bad(b.id + " code", "l'exemple lève une erreur : " + r.err.split("\n").pop());
      else if (!r.err && b.codeErr) bad(b.id + " code", "codeErr:true mais l'exemple ne lève aucune erreur");
    }
    for (const [i, ex] of (b.ex || []).entries()) {
      nex++;
      const w = b.id + " ex" + (i + 1) + " (" + ex.t + ")";
      if (!ex.q) bad(w, "pas d'énoncé q");
      if (ex.t === "qcm") {
        if (!Array.isArray(ex.o) || ex.o.length < 2) bad(w, "il faut au moins 2 options o");
        else {
          if (!(Number.isInteger(ex.a) && ex.a >= 0 && ex.a < ex.o.length)) bad(w, "index a invalide");
          if (new Set(ex.o).size !== ex.o.length) bad(w, "options en double");
          // Prédis : la sortie réelle (ou le nom de l'erreur) doit désigner la bonne option.
          if (ex.code && pyRun && Number.isInteger(ex.a)) {
            const r = pyRun(ex.code, "", ex.stdin);
            const o = ex.o.map(optNorm);
            const hit = r.err ? o.findIndex((x) => x.includes(r.errType)) : o.indexOf(optNorm(r.out));
            if (hit >= 0 && hit !== ex.a) bad(w, "Prédis : le code donne " + (r.err ? r.errType : short(r.out)) + ", soit l'option " + hit + ", mais a = " + ex.a);
            else if (hit < 0) {
              toReview++;
              console.log("  ? " + w + " à relire — sortie réelle : " + (r.err ? r.err.split("\n").pop() : short(r.out)) + " | bonne option : " + JSON.stringify(ex.o[ex.a]));
            }
          }
        }
      } else if (ex.t === "fill") {
        if (!Array.isArray(ex.a) || !ex.a.length) bad(w, "a doit être une liste de réponses acceptées");
        if (!ex.q?.includes("___")) bad(w, "pas de trou ___ dans q");
      } else if (ex.t === "sql") {
        if (!run) {
          bad(w, "exercice sql dans un cours sans seed");
          continue;
        }
        if (!ex.sol) {
          bad(w, "pas de solution sol");
          continue;
        }
        try {
          const s = await run(ex.sol, ex.verify);
          const last = s[s.length - 1];
          const up = ex.sol.replace(/\s+/g, " ").toUpperCase();
          for (const k of ex.need || []) if (!up.includes(k.toUpperCase())) bad(w, "la solution n'utilise pas " + k);
          for (const k of ex.ban || []) if (up.includes(k.toUpperCase())) bad(w, "la solution utilise " + k);
          if (!last && ex.check !== "run") bad(w, 'la solution ne renvoie rien à comparer (ajoute verify ou check:"run")');
          else console.log("  ✓", w, last ? last.rows.length + " lignes : " + JSON.stringify(last.rows.slice(0, 3)).slice(0, 120) : "exécutée");
        } catch (e) {
          bad(w, e.message);
        }
      } else if (ex.t === "py") {
        if (!pyRun) {
          bad(w, 'exercice py dans un cours sans lang: "python"');
          continue;
        }
        if (!ex.sol) {
          bad(w, "pas de solution sol");
          continue;
        }
        if (!ex.tests && ex.out == null) bad(w, "rien à vérifier : ajoute tests ou out");
        for (const k of ex.need || []) if (!ex.sol.includes(k)) bad(w, "la solution n'utilise pas " + k);
        for (const k of ex.ban || []) if (ex.sol.includes(k)) bad(w, "la solution utilise " + k);
        const passes = (code) => {
          const r = pyRun(code, ex.tests, ex.stdin);
          if (r.err) return { ok: false, why: "erreur : " + r.err.split("\n").pop() };
          if (r.test) return { ok: false, why: "test : " + r.test };
          if (ex.out != null && outNorm(r.out) !== outNorm(ex.out)) return { ok: false, why: "sortie " + short(r.out) + " ≠ attendu " + short(ex.out) };
          return { ok: true, out: r.out };
        };
        const s = passes(ex.sol);
        if (!s.ok) bad(w, "la solution ne passe pas — " + s.why);
        else console.log("  ✓", w, "sortie : " + short(s.out));
        if (ex.start && passes(ex.start).ok) bad(w, "le code de départ (start) passe déjà la vérification");
      } else bad(w, "type inconnu (qcm, fill, sql ou py)");
    }
  }
}
console.log(`\n${c.title} : ${c.days.length} jour(s), ${nb} briques, ${nex} exercices, ${problems} problème(s)` + (toReview ? `, ${toReview} « Prédis » à relire à la main` : ""));
finish();
