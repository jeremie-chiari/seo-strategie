#!/usr/bin/env node
// Concurrents réels et écart de mots-clés : phase 2b du skill seo-strategie (édition élève).
// OPTIONNEL. La phase 2a (mots-cles.cjs) suffit à bâtir un premier plan.
//
// S'exécute sur TON ordinateur avec TES identifiants DataForSEO (.env.local).
// Deux étapes, toutes deux en lecture seule côté site :
//   1. qui sort réellement dans Google sur tes mots-clés principaux (concurrents SERP) ;
//   2. pour les plus pertinents d'entre eux, les mots-clés sur lesquels ILS sortent
//      et TOI non (l'écart, ou « gap »).
//
//   node --env-file=.env.local ~/.claude/skills/seo-strategie/scripts/concurrents.cjs \
//     --config docs/seo/concurrents.json --dry-run
//   node --env-file=.env.local ~/.claude/skills/seo-strategie/scripts/concurrents.cjs \
//     --config docs/seo/concurrents.json --sortie docs/seo/snapshots/AAAA-MM-JJ-concurrents.json
//
// Configuration (JSON) :
// {
//   "site": "mon-site.fr",                        domaine sans https:// ni www.
//   "releve": "docs/seo/snapshots/AAAA-MM-JJ-mots-cles.json",   relevé de la phase 2a
//   "mots_cles_max": 50,                          les N mots les plus recherchés du relevé (200 au plus)
//   "concurrents_max": 3,                         écarts à calculer (5 au plus : 1 appel chacun)
//   "exclure": ["wikipedia.org", "youtube.com"],  domaines à ne pas traiter comme concurrents
//   "concurrents": []                             facultatif : imposer ses concurrents, saute l'étape 1
// }
// Le pays et la langue sont repris du relevé de la phase 2a, pour que les deux mesures
// portent toujours sur le même marché.
//
// Nombre d'appels borné : 1 appel (concurrents) + 1 appel par concurrent retenu, 6 au plus.
'use strict';

const fs = require('fs');
const path = require('path');

const args = process.argv.slice(2);
const DRY = args.includes('--dry-run');
const FORCE = args.includes('--force');
const valeur = (nom) => { const i = args.indexOf(nom); return i >= 0 ? args[i + 1] : undefined; };
const CONFIG = valeur('--config');
const SORTIE = valeur('--sortie');
const stop = (msg) => { console.error(msg); process.exit(1); };

if (!CONFIG) stop('Usage : concurrents.cjs --config docs/seo/concurrents.json [--dry-run] [--sortie fichier.json]');
let cfg, releve;
try { cfg = JSON.parse(fs.readFileSync(CONFIG, 'utf8')); } catch (e) { stop(`Configuration illisible : ${e.message}`); }
try { releve = JSON.parse(fs.readFileSync(cfg.releve, 'utf8')); } catch (e) {
  stop(`Relevé de la phase 2a illisible (${cfg.releve}) : ${e.message}\nLancer d'abord mots-cles.cjs.`);
}

const SITE = String(cfg.site || '').replace(/^https?:\/\//, '').replace(/^www\./, '').replace(/\/.*$/, '');
if (!/^[a-z0-9.-]+\.[a-z]{2,}$/i.test(SITE)) stop(`« site » doit être un domaine (mon-site.fr). Reçu : ${cfg.site}`);
const PAYS = Number(releve.pays), LANGUE = String(releve.langue);
const MOTS_MAX = Math.min(Number(cfg.mots_cles_max || 50), 200);
const CONC_MAX = Math.min(Number(cfg.concurrents_max || 3), 5);
const EXCLURE = new Set(['wikipedia.org', 'youtube.com', 'facebook.com', 'instagram.com', 'linkedin.com',
  'reddit.com', 'amazon.fr', 'amazon.com', 'pinterest.com', 'pinterest.fr', 'tiktok.com', 'x.com',
  ...(cfg.exclure || [])].map((d) => d.toLowerCase()));
const IMPOSES = (cfg.concurrents || []).map((d) => d.replace(/^www\./, '').toLowerCase());

const mots = (releve.mots_cles || []).slice()
  .sort((a, b) => b.volume_mensuel - a.volume_mensuel).slice(0, MOTS_MAX).map((m) => m.mot);
if (!IMPOSES.length && mots.length < 5) stop('Moins de 5 mots-clés dans le relevé : trop peu pour trouver des concurrents.');

if (SORTIE && fs.existsSync(SORTIE) && !FORCE) {
  stop(`Le relevé ${SORTIE} existe déjà : il a été payé. Réutilise-le, ou ajoute --force pour le refaire.`);
}

const login = process.env.DATAFORSEO_LOGIN, pass = process.env.DATAFORSEO_PASSWORD;

if (DRY) {
  console.log(JSON.stringify({
    essai_a_blanc: true, site: SITE, pays: PAYS, langue: LANGUE,
    mots_cles_utilises: mots.length,
    concurrents: IMPOSES.length ? `imposés : ${IMPOSES.join(', ')}` : `découverts automatiquement, ${CONC_MAX} au plus`,
    identifiants: login && pass ? 'détectés' : 'ABSENTS : ajouter DATAFORSEO_LOGIN et DATAFORSEO_PASSWORD dans .env.local',
    appels_prevus: (IMPOSES.length ? 0 : 1) + (IMPOSES.length ? Math.min(IMPOSES.length, 5) : CONC_MAX),
    sortie: SORTIE || 'affichage à l\'écran',
  }, null, 2));
  process.exit(0);
}

if (!login || !pass) stop('Identifiants DataForSEO absents de .env.local (DATAFORSEO_LOGIN, DATAFORSEO_PASSWORD).');
const auth = 'Basic ' + Buffer.from(`${login}:${pass}`).toString('base64');
const post = async (chemin, corps) => {
  const r = await fetch('https://api.dataforseo.com/v3' + chemin, {
    method: 'POST', headers: { Authorization: auth, 'Content-Type': 'application/json' }, body: JSON.stringify(corps),
  });
  if (r.status === 401) throw new Error('identifiants refusés (401)');
  const j = await r.json();
  if (j.status_code !== 20000) throw new Error(`${chemin} : ${j.status_message}`);
  const t = j.tasks?.[0];
  if (t && t.status_code !== 20000) throw new Error(`${chemin} : ${t.status_message}`);
  return t?.result?.[0] || {};
};
const MARCHE = { location_code: PAYS, language_code: LANGUE };
const estExclu = (d) => d === SITE || [...EXCLURE].some((x) => d === x || d.endsWith('.' + x));

(async () => {
  let concurrents = [];
  if (IMPOSES.length) {
    concurrents = IMPOSES.slice(0, 5).map((domaine) => ({ domaine, impose: true }));
  } else {
    const r = await post('/dataforseo_labs/google/serp_competitors/live',
      [{ keywords: mots, ...MARCHE, item_types: ['organic'], limit: 30 }]);
    concurrents = (r.items || [])
      .map((i) => ({ domaine: String(i.domain || '').replace(/^www\./, '').toLowerCase(),
        position_moyenne: i.avg_position ?? null, mots_communs: i.keywords_count ?? null,
        trafic_estime: i.etv ?? null, visibilite: i.visibility ?? null }))
      .filter((c) => c.domaine && !estExclu(c.domaine));
  }

  const ecarts = [];
  for (const c of concurrents.slice(0, CONC_MAX)) {
    // intersections:false = les mots sur lesquels le concurrent (target1) sort et le site (target2) non.
    const r = await post('/dataforseo_labs/google/domain_intersection/live', [{
      target1: c.domaine, target2: SITE, intersections: false, ...MARCHE, limit: 200,
      order_by: ['keyword_data.keyword_info.search_volume,desc'],
    }]);
    ecarts.push({
      concurrent: c.domaine,
      mots_cles: (r.items || []).map((i) => ({
        mot: i.keyword_data?.keyword ?? null,
        volume_mensuel: i.keyword_data?.keyword_info?.search_volume ?? null,
        difficulte_organique: i.keyword_data?.keyword_properties?.keyword_difficulty ?? null,
        position_concurrent: i.first_domain_serp_element?.rank_absolute ?? null,
        page_concurrent: i.first_domain_serp_element?.url ?? null,
      })).filter((m) => m.mot),
    });
  }

  const resultat = JSON.stringify({
    releve_le: new Date().toISOString().slice(0, 10),
    source: 'DataForSEO Labs (serp_competitors, domain_intersection), via le skill seo-strategie',
    site: SITE, pays: PAYS, langue: LANGUE, mots_cles_utilises: mots.length,
    lecture: 'concurrents = domaines qui sortent réellement sur tes mots-clés. ecarts = mots sur lesquels le concurrent sort et ton site non. À filtrer avec les quatre portes (vocabulaire, public, marque, Search Console) avant tout usage.',
    concurrents, ecarts,
  }, null, 2);

  if (SORTIE) {
    fs.mkdirSync(path.dirname(SORTIE), { recursive: true });
    fs.writeFileSync(SORTIE, resultat + '\n');
    console.error(`Relevé écrit : ${SORTIE} (${concurrents.length} concurrents, ${ecarts.length} écarts calculés)`);
  } else {
    console.log(resultat);
  }
})().catch((e) => stop('ERREUR ' + e.message));
