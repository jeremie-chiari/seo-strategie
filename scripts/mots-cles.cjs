#!/usr/bin/env node
// Mesure de la demande : phase 2a du skill seo-strategie (édition élève).
//
// S'exécute sur TON ordinateur, depuis le dossier de ton site, avec TES
// identifiants DataForSEO rangés dans .env.local (jamais envoyé sur GitHub) :
//
//   DATAFORSEO_LOGIN=ton-login
//   DATAFORSEO_PASSWORD=ton-mot-de-passe-api
//
// 1. Essai à blanc, gratuit : rien n'est appelé, rien n'est dépensé.
//   node --env-file=.env.local ~/.claude/skills/seo-strategie/scripts/mots-cles.cjs \
//     --config docs/seo/graines.json --dry-run
//
// 2. Le vrai relevé (payé à l'usage sur ton compte DataForSEO) :
//   node --env-file=.env.local ~/.claude/skills/seo-strategie/scripts/mots-cles.cjs \
//     --config docs/seo/graines.json --sortie docs/seo/snapshots/AAAA-MM-JJ-mots-cles.json
//
// Le fichier de configuration est un JSON : { "graines": [...], "pays": 2250, "langue": "fr" }
//   graines : 3 à 10 portes d'entrée du métier (idéalement 5 à 8), pas des mots-clés.
//   pays    : code de localisation DataForSEO (voir PAYS_CONNUS ci-dessous).
//   langue  : fr, en, de, es, it, pt, nl...
// À défaut de --config, la variable d'environnement KW peut porter le même JSON.
//
// Garde-fous :
//   --dry-run   n'appelle rien, affiche les paramètres et le nombre d'appels prévus ;
//   --sortie    n'écrit le fichier qu'en cas de succès, et REFUSE d'écraser un relevé
//               existant (même jour, déjà payé) sauf si --force est passé ;
//   le nombre d'appels est borné : 10 graines au plus, donc 4 appels d'expansion au plus.
//
// Trois mesures, trois significations, à ne jamais confondre :
//   volume_mensuel        recherches Google par mois sur CE marché ;
//   concurrence_pub       0-100, pression des ANNONCEURS, PAS la difficulté SEO ;
//   difficulte_organique  0-100, plus bas = plus facile ; null = NON MESURÉ.
// Un mot cher en publicité est souvent facile en référencement naturel.
'use strict';

const fs = require('fs');
const path = require('path');

const PAYS_CONNUS = {
  2250: 'France', 2056: 'Belgique', 2756: 'Suisse', 2124: 'Canada',
  2840: 'États-Unis', 2826: 'Royaume-Uni', 2276: 'Allemagne', 2724: 'Espagne',
  2380: 'Italie', 2442: 'Luxembourg', 2504: 'Maroc', 2788: 'Tunisie', 2686: 'Sénégal',
};

const args = process.argv.slice(2);
const DRY = args.includes('--dry-run');
const FORCE = args.includes('--force');
const valeur = (nom) => { const i = args.indexOf(nom); return i >= 0 ? args[i + 1] : undefined; };
const CONFIG = valeur('--config');
const SORTIE = valeur('--sortie');

const stop = (msg) => { console.error(msg); process.exit(1); };

let cfg;
try {
  cfg = CONFIG ? JSON.parse(fs.readFileSync(CONFIG, 'utf8')) : JSON.parse(process.env.KW || '{}');
} catch (e) { stop(`Configuration illisible (${CONFIG || 'KW'}) : ${e.message}`); }

const GRAINES = cfg.graines || [];
const PAYS = Number(cfg.pays || 2250);
const LANGUE = String(cfg.langue || 'fr');

if (!Array.isArray(GRAINES) || GRAINES.length < 3) {
  stop('« graines » : au moins 3 graines attendues. Exemple de docs/seo/graines.json :\n' +
    '  {"graines":["yoga en ligne","cours de yoga débutant","yoga prénatal"],"pays":2250,"langue":"fr"}');
}
if (GRAINES.length > 10) stop('Plus de 10 graines : le bruit dépassera le signal. En garder 5 à 8.');
if (!Number.isInteger(PAYS) || PAYS < 1000) stop(`« pays » doit être un code numérique DataForSEO (France 2250). Reçu : ${cfg.pays}`);
if (!/^[a-z]{2}$/.test(LANGUE)) stop(`« langue » doit être un code à deux lettres (fr, en...). Reçu : ${LANGUE}`);

const login = process.env.DATAFORSEO_LOGIN, pass = process.env.DATAFORSEO_PASSWORD;
const appelsExpansion = Math.ceil(GRAINES.length / 3);

if (SORTIE && fs.existsSync(SORTIE) && !FORCE) {
  stop(`Le relevé ${SORTIE} existe déjà : il a été payé. Réutilise-le, ou ajoute --force pour le refaire.`);
}

if (DRY) {
  console.log(JSON.stringify({
    essai_a_blanc: true,
    graines: GRAINES,
    pays: PAYS, marche: PAYS_CONNUS[PAYS] || 'code non répertorié ici : vérifier dans la liste DataForSEO',
    langue: LANGUE,
    identifiants: login && pass ? 'détectés' : 'ABSENTS : ajouter DATAFORSEO_LOGIN et DATAFORSEO_PASSWORD dans .env.local',
    appels_prevus: `${appelsExpansion} appel(s) d'expansion + 1 appel de difficulté par paquet de 1000 mots`,
    sortie: SORTIE || 'affichage à l\'écran',
  }, null, 2));
  process.exit(0);
}

if (!login || !pass) {
  stop('Identifiants DataForSEO absents. Ajoute dans .env.local :\n' +
    '  DATAFORSEO_LOGIN=...\n  DATAFORSEO_PASSWORD=...\n' +
    'puis lance le script avec : node --env-file=.env.local <script> ...');
}

const auth = 'Basic ' + Buffer.from(`${login}:${pass}`).toString('base64');
const post = async (chemin, corps) => {
  const r = await fetch('https://api.dataforseo.com/v3' + chemin, {
    method: 'POST', headers: { Authorization: auth, 'Content-Type': 'application/json' }, body: JSON.stringify(corps),
  });
  if (r.status === 401) throw new Error('identifiants refusés (401) : vérifie le login et le mot de passe API de l\'onglet « API Access »');
  const j = await r.json();
  if (j.status_code !== 20000) throw new Error(`${chemin} : ${j.status_message}`);
  const t = j.tasks?.[0];
  if (t && t.status_code !== 20000) throw new Error(`${chemin} : ${t.status_message}`);
  return j;
};
const MARCHE = { location_code: PAYS, language_code: LANGUE };

(async () => {
  const idees = [];
  // Un appel par paquet de 3 graines : l'API mélange les dérivés d'un même
  // appel, et un gros paquet rend impossible de savoir d'où vient une idée.
  for (let i = 0; i < GRAINES.length; i += 3) {
    const j = await post('/keywords_data/google_ads/keywords_for_keywords/live',
      [{ keywords: GRAINES.slice(i, i + 3), ...MARCHE, search_partners: false, sort_by: 'search_volume', limit: 1000 }]);
    idees.push(...(j.tasks?.[0]?.result || []));
  }

  const retenus = idees.filter((r) => r.search_volume > 0);
  const mots = [...new Set(retenus.map((r) => r.keyword))];
  // La difficulté se demande à part, par paquets de 1000 au maximum.
  const difficulte = new Map();
  for (let i = 0; i < mots.length; i += 1000) {
    const j = await post('/dataforseo_labs/google/bulk_keyword_difficulty/live', [{ keywords: mots.slice(i, i + 1000), ...MARCHE }]);
    for (const r of j.tasks?.[0]?.result?.[0]?.items || []) difficulte.set(r.keyword, r.keyword_difficulty);
  }

  const vus = new Map();
  for (const r of retenus) {
    if (vus.has(r.keyword)) continue;
    vus.set(r.keyword, {
      mot: r.keyword,
      volume_mensuel: r.search_volume,
      concurrence_pub: r.competition_index ?? null,
      cpc: r.cpc ?? null,
      difficulte_organique: difficulte.has(r.keyword) ? difficulte.get(r.keyword) : null,
      // Douze mois : c'est ce qui révèle la saisonnalité et les sujets qui montent.
      historique: (r.monthly_searches || []).slice()
        .sort((x, y) => (x.year - y.year) || (x.month - y.month)).slice(-12)
        .map((m) => ({ mois: `${m.year}-${String(m.month).padStart(2, '0')}`, volume: m.search_volume })),
    });
  }

  const resultat = JSON.stringify({
    releve_le: new Date().toISOString().slice(0, 10),
    source: 'Google Ads Keyword Planner et DataForSEO Labs, via le skill seo-strategie',
    pays: PAYS, marche: PAYS_CONNUS[PAYS] || null, langue: LANGUE, graines: GRAINES,
    lecture: 'volume_mensuel = recherches par mois sur ce marché. concurrence_pub = indice 0-100 des ANNONCEURS, pas la difficulté SEO. difficulte_organique = 0-100, plus bas = plus facile ; null = non mesuré. cpc dans la devise du compte DataForSEO.',
    mots_cles: [...vus.values()].sort((a, b) => b.volume_mensuel - a.volume_mensuel),
  }, null, 2);

  if (SORTIE) {
    fs.mkdirSync(path.dirname(SORTIE), { recursive: true });
    fs.writeFileSync(SORTIE, resultat + '\n');
    console.error(`Relevé écrit : ${SORTIE} (${vus.size} mots-clés)`);
  } else {
    console.log(resultat);
  }
})().catch((e) => stop('ERREUR ' + e.message));
