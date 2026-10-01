#!/usr/bin/env node
// Porte de contrôle d'un texte avant publication : phase 6 du skill seo-strategie (édition élève).
//
// Une consigne se lit ; une porte refuse. Ce script REFUSE (code de sortie 1) un texte qui
// ne respecte pas SEO.md sur les points mesurables, et dit pourquoi.
//
//   node ~/.claude/skills/seo-strategie/scripts/porte-article.mjs <fichier> --min 1200 --max 1900
//
// Les bornes --min et --max se recopient À L'IDENTIQUE depuis SEO.md (tableau « Longueurs »).
// Options : --reponse-min 40 --reponse-max 70 (réponse courte en tête), --sans-reponse pour une
// page commerciale qui n'en porte pas.
//
// Formats lus : .md, .mdx, .html. Un fichier .jsx/.tsx/.astro/.vue est lu de façon approchée
// (les balises sont retirées) : le comptage reste indicatif, le dire dans le compte rendu.
//
// Contrôles BLOQUANTS : longueur du corps, réponse courte en tête, date présente et plausible,
// aucun tiret long ni demi-cadratin.
// Contrôles INDICATIFS (affichés, non bloquants) : sections, tableau, FAQ, liens.
import fs from 'node:fs';
import path from 'node:path';

const args = process.argv.slice(2);
const valeur = (nom, def) => { const i = args.indexOf(nom); return i >= 0 ? Number(args[i + 1]) : def; };
const fichier = args.find((a) => !a.startsWith('--') && !/^\d+$/.test(a));
if (!fichier) {
  console.error('Usage : porte-article.mjs <fichier> --min <mots> --max <mots> [--reponse-min 40 --reponse-max 70] [--sans-reponse]');
  process.exit(2);
}
const MIN = valeur('--min'), MAX = valeur('--max');
if (!Number.isFinite(MIN) || !Number.isFinite(MAX) || MIN >= MAX) {
  console.error('--min et --max sont obligatoires, et se recopient depuis SEO.md.');
  process.exit(2);
}
const R_MIN = valeur('--reponse-min', 40), R_MAX = valeur('--reponse-max', 70);
const SANS_REPONSE = args.includes('--sans-reponse');

const brut = fs.readFileSync(fichier, 'utf8');
const ext = path.extname(fichier).toLowerCase();

// ── 1. Séparer l'en-tête (frontmatter) du corps ───────────────────────────
let entete = '', corps = brut;
const fm = brut.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n/);
if (fm) { entete = fm[1]; corps = brut.slice(fm[0].length); }

// ── 2. Ramener le corps à des lignes de texte, titres marqués par des # ───
const decoder = (s) => s.replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/&#39;|&apos;/g, "'")
  .replace(/&quot;/g, '"').replace(/&lt;/g, '<').replace(/&gt;/g, '>');
let texte;
if (ext === '.md' || ext === '.mdx') {
  texte = corps
    .replace(/```[\s\S]*?```/g, '')
    .replace(/^(import|export) .*$/gm, '')
    .replace(/<[^>]+>/g, ' ');
} else {
  texte = corps
    .replace(/<script[\s\S]*?<\/script>/gi, '').replace(/<style[\s\S]*?<\/style>/gi, '')
    .replace(/^(import|export) .*$/gm, '')
    .replace(/<h([1-6])[^>]*>([\s\S]*?)<\/h\1>/gi, (_, n, t) => `\n${'#'.repeat(Number(n))} ${t.replace(/<[^>]+>/g, '')}\n`)
    .replace(/<\/(p|li|tr|div|section|table)>/gi, '\n\n')
    .replace(/<br\s*\/?>/gi, '\n')
    .replace(/<[^>]+>/g, ' ');
  texte = decoder(texte);
}
const lignes = texte.split(/\r?\n/);

// ── 3. Découper en sections, exclure FAQ et sources du comptage ───────────
const EXCLUES = /\b(faq|questions? fr[ée]quentes?|sources?|r[ée]f[ée]rences?|frequently asked)\b/i;
const sections = [];
let cur = { titre: '(introduction)', niveau: 0, lignes: [] };
for (const l of lignes) {
  const t = l.match(/^\s*(#{1,6})\s+(.*)$/);
  if (t) { sections.push(cur); cur = { titre: t[2].trim(), niveau: t[1].length, lignes: [] }; }
  else cur.lignes.push(l);
}
sections.push(cur);

const mots = (s) => (s.replace(/!?\[([^\]]*)\]\([^)]*\)/g, '$1').replace(/[|*_`>#-]+/g, ' ')
  .match(/[\p{L}\p{N}][\p{L}\p{N}'’.,%€$-]*/gu) || []).length;

let exclu = false, nbMots = 0;
for (const s of sections) {
  if (s.niveau && s.niveau <= 2) exclu = EXCLUES.test(s.titre);
  if (!exclu) nbMots += mots(s.lignes.join('\n'));
}

// ── 4. Réponse courte : premier paragraphe de texte avant la première section h2 ──
const intro = [];
for (const s of sections) { if (s.niveau === 2) break; intro.push(...s.lignes); }
const paragraphes = intro.join('\n').split(/\n\s*\n/).map((p) => p.trim()).filter((p) => mots(p) > 0);
const reponse = paragraphes[0] || '';
const motsReponse = mots(reponse);
const lienDansReponse = /\]\(|href=/.test(reponse);

// ── 5. Date ───────────────────────────────────────────────────────────────
const dates = [
  ...[...entete.matchAll(/^\s*(date|datePublished|dateModified|published|updated|publishedAt|updatedAt|lastmod)\s*:\s*["']?(\d{4}-\d{2}-\d{2})/gmi)].map((m) => m[2]),
  ...[...brut.matchAll(/datetime=["'](\d{4}-\d{2}-\d{2})/g)].map((m) => m[1]),
  ...[...brut.matchAll(/"date(Published|Modified)"\s*:\s*"(\d{4}-\d{2}-\d{2})/g)].map((m) => m[2]),
  ...[...brut.matchAll(/\b(date|datePublished|dateModified|publishedAt|updatedAt)\s*[:=]\s*["'](\d{4}-\d{2}-\d{2})/g)].map((m) => m[2]),
];
const aujourdhui = new Date().toISOString().slice(0, 10);
const datesValides = dates.filter((d) => !Number.isNaN(Date.parse(d)) && d >= '2000-01-01');
const dateFuture = datesValides.some((d) => d > aujourdhui);

// ── 6. Tiret long et demi-cadratin dans le texte ──────────────────────────
const tirets = (texte.match(/[—–]/g) || []).length;

// ── 7. Indicatifs ─────────────────────────────────────────────────────────
const nbH2 = sections.filter((s) => s.niveau === 2 && !EXCLUES.test(s.titre)).length;
const tableau = /^\s*\|.*\|\s*$/m.test(corps) || /<table/i.test(corps);
const faq = sections.find((s) => s.niveau === 2 && /faq|questions? fr[ée]quentes?/i.test(s.titre));
const nbQuestionsFaq = faq ? sections.filter((s, i) => i > sections.indexOf(faq) && s.niveau === 3
  && sections.slice(sections.indexOf(faq) + 1, i).every((x) => x.niveau !== 2)).length : 0;
const liensInternes = (corps.match(/\]\((\/[^)]*)\)|href=["'](\/[^"']*)["']/g) || []).length;

// ── Verdict ───────────────────────────────────────────────────────────────
const fautes = [];
if (nbMots < MIN) fautes.push(`corps trop court : ${nbMots} mots pour un minimum de ${MIN}. Compléter avec de la matière réelle, jamais du remplissage.`);
if (nbMots > MAX) fautes.push(`corps trop long : ${nbMots} mots pour un maximum de ${MAX}. Couper.`);
if (!SANS_REPONSE) {
  if (motsReponse < R_MIN || motsReponse > R_MAX) fautes.push(`réponse courte en tête : ${motsReponse} mots, attendu ${R_MIN} à ${R_MAX}.`);
  if (lienDansReponse) fautes.push('la réponse courte en tête contient un lien : elle doit être autonome, sans lien.');
}
if (!datesValides.length) fautes.push('aucune date trouvée (date de publication ou de mise à jour) dans l\'en-tête ou la page.');
if (dateFuture) fautes.push(`une date est dans le futur (${datesValides.filter((d) => d > aujourdhui).join(', ')}) : une date avancée est un signal de mauvaise foi.`);
if (tirets) fautes.push(`${tirets} tiret(s) long(s) ou demi-cadratin(s) dans le texte : remplacer par une virgule, deux points, des parenthèses ou deux phrases.`);

console.log(`Porte de contrôle : ${fichier}`);
console.log(`  corps mesuré        : ${nbMots} mots (bornes ${MIN} à ${MAX}, hors titres, FAQ et sources)`);
console.log(`  réponse en tête     : ${SANS_REPONSE ? 'non exigée' : `${motsReponse} mots${lienDansReponse ? ', CONTIENT UN LIEN' : ''}`}`);
console.log(`  date                : ${datesValides.length ? [...new Set(datesValides)].join(', ') : 'ABSENTE'}`);
console.log(`  tirets longs        : ${tirets}`);
console.log(`  indicatif : sections ${nbH2} · tableau ${tableau ? 'oui' : 'non'} · FAQ ${faq ? nbQuestionsFaq + ' question(s)' : 'absente'} · liens internes ${liensInternes}`);
if (!['.md', '.mdx', '.html', '.htm'].includes(ext)) console.log('  attention : format lu de façon approchée, comptage indicatif.');

if (fautes.length) {
  console.log('\nREFUSÉ :');
  for (const f of fautes) console.log(`  - ${f}`);
  process.exit(1);
}
console.log('\nACCEPTÉ : le texte peut être présenté à la relecture.');
