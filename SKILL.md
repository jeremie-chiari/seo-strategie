---
name: seo-strategie
description: >-
  Stratégie SEO complète sur le site de l'utilisateur, de l'enquête à la mise en
  service, édition élève de La méthode Skilzy. Mesure la demande réelle avec son
  propre compte DataForSEO (volumes, difficulté organique, concurrents, intentions
  d'achat sans page) AVANT de choisir les sujets, croise avec Search Console, rend
  un plan daté et chiffré. Puis, une fois ce plan validé, installe la suite dans le
  dépôt du site : règles de contenu, rédaction des articles et des pages
  commerciales par Claude Code avec porte de contrôle, publication par GitHub et
  Vercel, plan du site dans Search Console, adresses à faire indexer dans le mail
  du matin. Gère un site neuf, un site avec du trafic ou un domaine recyclé, et
  applique les règles Google de 2026.
allowed-tools:
  - Bash
  - Read
  - Write
  - Edit
  - Grep
  - Glob
  - WebFetch
  - WebSearch
  - AskUserQuestion
---

# seo-strategie : enquête puis plan, pour un site à la fois

## Comment lancer ce skill

**Un site à la fois, depuis le dossier de ce site.** La session Claude Code est
ouverte dans VS Code sur le projet du site : le plan et les relevés se rangent
dans son dépôt (`docs/seo/`), et la phase 6 y écrit des fichiers.

**Le dossier doit être à jour.** Avant de décrire le site : `git fetch` puis
`git status`. Si le dépôt local est en retard sur GitHub, le dire à l'élève et
proposer `git pull` : un dossier en retard fait conclure qu'une page n'existe pas
alors qu'elle est en ligne, sans erreur ni avertissement.

**Une seule session Claude Code à la fois sur ce dossier.** Deux sessions dans le
même dossier partagent les mêmes fichiers et le même historique git : travaux
entremêlés.

**Ne jamais commencer par la mesure payante.** Les phases 0 et 1 sont gratuites et
suffisent souvent à savoir si le site mérite un plan de production ou un plan de
réduction.

**Parler à l'élève comme à un débutant motivé.** Dire ce que ça change pour son
site avant de dire comment. Aucun nom de fichier dans le corps des explications
sans dire à quoi il sert. Chaque geste qu'il doit faire lui-même (dans Search
Console, Vercel, DataForSEO) est décrit clic par clic.

## Ce que ce skill fait, et ce qu'il ne fait pas

Le skill va en **deux temps séparés par une validation explicite**.

**Temps 1, l'enquête (phases 0 à 5)** : mesurer la demande avant de choisir les
sujets, puis rendre un plan daté et chiffré, lisible sans compétence technique.
Rien n'est publié. Seuls `SEO.md`, l'ancrage dans `CLAUDE.md` et les relevés dans
`docs/seo/` sont écrits.

**Temps 2, la mise en service (phase 6)** : une fois le plan validé, préparer le
site à recevoir des articles, les rédiger avec Claude Code selon `SEO.md`, les
faire passer par une porte de contrôle, rédiger les pages commerciales qui
manquent, publier par GitHub, et ajouter les adresses à faire indexer au mail du
matin.

**La validation n'est pas une formalité.** Elle porte sur cinq points nommés
(sujets, cadence, qui relit, pages commerciales, mails) et elle est le mandat de
tout ce qui suit. Sans elle, le skill s'arrête au plan.

**Ce que le skill ne fait jamais, même après validation :**

- **fusionner ou supprimer deux pages** : une page indexée qu'on fusionne ne
  revient pas. Il la propose chiffrée, l'élève tranche ;
- **publier une page commerciale sans feu vert** : elle engage des prix, des délais
  et des garanties, contrairement à un article ;
- **publier un texte que l'élève n'a pas relu**, tant que l'élève n'a pas
  explicitement choisi un autre régime ;
- **toucher seul à ce qui vit hors du dépôt** : réglages Vercel, DNS, tables
  Supabase, Search Console. Il prépare, montre, explique le geste, et s'arrête ;
- **afficher, lire en entier ou envoyer sur GitHub le fichier `.env.local`**, qui
  contient les identifiants DataForSEO de l'élève.

## Le problème que ce skill existe pour résoudre

Search Console ne connaît que les recherches sur lesquelles le site **apparaît
déjà**. Donc :

- sur un site neuf, il ne dit rien ;
- sur un site avec du trafic, il ne voit jamais les gisements non couverts.

Relevé le 22 septembre 2026 sur l'un des sites de l'auteur du skill : toutes les
publications étaient occupées par une série à une vingtaine de recherches
mensuelles par article, pendant que trois gisements à plus de 2 000 recherches
par mois et à difficulté quasi nulle n'avaient aucune page. Parmi eux, **2 340
recherches mensuelles d'intention d'achat, difficulté 0 à 18, sans aucune page**.
Rien de ce qui était branché ne pouvait le voir.

**Ce skill est l'instrument manquant.** Il regarde ce que le site ne couvre pas.

## Phase 0 : cadrer, le skill DOIT poser ces questions

**Non négociable.** Ne jamais démarrer la phase 1 sans avoir posé ces questions et
obtenu les réponses. Jamais en devinant.

Les poser avec `AskUserQuestion`, jamais noyées dans un paragraphe. Un marché
supposé fausse toute la mesure derrière : les volumes, les concurrents et la
difficulté sont tous relatifs à un pays et à une langue.

Poser les quatre d'un coup, recommandation en premier, options jugeables sans
connaissance technique.

### Question 1 : un seul pays, ou plusieurs ?

**C'est la question qui change le plus de choses en aval**, et c'est celle qu'on
oublie le plus souvent. Une même recherche en France et en Belgique n'a ni le même
volume, ni les mêmes concurrents, ni la même difficulté. Options à proposer :

- *un seul pays, une seule langue* : la mesure est simple, le plan est court ;
- *un seul pays, plusieurs langues* (Suisse, Belgique, Canada) : même marché,
  plusieurs audiences, et un risque de pages qui se concurrencent ;
- *plusieurs pays* : une mesure par marché, un plan par marché, et un coût qui se
  multiplie ;
- *je ne sais pas encore* : alors commencer par un seul et le dire dans le plan.

Demander, pour chaque marché retenu, **le pays ET la langue**. Une langue sans
pays ne se mesure pas.

### Question 2 : quelle est la situation de départ ?

Trois cas, qui ne se traitent pas pareil :

- *site neuf, aucun historique* : Search Console ne dira rien, tout vient de la
  phase 2 ;
- *site existant avec du trafic* : phases 2 et 3, croisées ;
- *domaine recyclé d'un ancien projet* : **piège documenté**, l'historique ment
  pendant 28 jours, voir les garde-fous.

### Question 3 : quel est l'objectif commercial, en une phrase ?

Quelle conversation on veut obtenir : une prise de rendez-vous, une inscription,
une vente. Les impressions ne sont pas un objectif. Tout l'arbitrage de la phase 4
se rapporte à cette phrase, donc elle doit être écrite.

### Question 4 : qui publie, et qui relit ?

Le contenu vit dans le dépôt du site, publié par GitHub et Vercel. Mais : qui
décide de la mise en ligne, et **quelqu'un relit-il** avant ? Cette réponse décide
du contrôle de la phase 1 bis, qui peut à lui seul renverser le plan. La
recommandation par défaut : Claude Code rédige, l'élève relit avant chaque mise en
ligne.

### Questions complémentaires, selon les réponses

- Si plusieurs langues : **rédaction native par langue, ou traduction ?** Les deux
  se défendent, le choix se fait par site, pas par principe.
- Si domaine recyclé : **à quelle date l'ancien projet a-t-il cessé ?** La fenêtre
  de 28 jours se vide seule ; inscrire la date à partir de laquelle Search Console
  redevient lisible, et ne rien en conclure avant.

Consigner toutes les réponses en tête du plan livré : elles datent les hypothèses,
et un plan dont on ne sait plus sur quel marché il portait est inutilisable.

## Étape obligatoire : écrire `SEO.md` et l'ancrer dans `CLAUDE.md`

**Non négociable, juste après les réponses de la phase 0, avant la phase 1.**
Même si le skill s'arrête ensuite au plan.

**Pourquoi.** Les règles de ce skill ne vivent que dans la session qui l'a lancé.
Une session ouverte plus tard pour rédiger un article ne les voit pas et écrit à
sa façon : c'est ainsi que des articles sont sortis bien plus courts que prévu.
Le `CLAUDE.md` du site, lui, est lu par toutes les sessions.

1. **Écrire `SEO.md` à la racine du dépôt du site**, à partir du modèle
   `references/modele-seo-md.md`. Chaque valeur est **un chiffre fixé**, pas une
   fourchette ouverte ni un « selon le brief » : minimum et maximum de mots par
   type de texte, avertissement exact, interdits du métier. Les longueurs se
   choisissent avec `references/format-article.md` et se **confirment avec
   l'élève** (une question cliquable), puisqu'elles engagent tout ce qui sera
   écrit ensuite.
2. **Ajouter le bloc d'ancrage en tête du `CLAUDE.md` du site** (le créer s'il
   manque), et dans `AGENTS.md` s'il existe. Le texte exact est dans le modèle.
   Il importe `@SEO.md`, ce qui le charge dans chaque session. Si `CLAUDE.md` ne
   fait qu'importer `@AGENTS.md`, le bloc dans `AGENTS.md` suffit.
3. **Si `SEO.md` existe déjà**, le relire, le compléter, ne rien écraser sans
   accord. Si le bloc est déjà présent, ne pas le dupliquer.
4. **Vérifier** avant de continuer :
   ```bash
   grep -nE '<[^<>|]{1,60}>' SEO.md ; cat CLAUDE.md AGENTS.md 2>/dev/null | grep -c '@SEO.md'
   ```
   La première commande ne doit rien afficher (aucun `<…>` oublié), la seconde
   doit afficher au moins `1`. Sinon, l'étape n'est pas faite.

**Tout texte que ce skill rédige lui-même** (articles, pages commerciales de la
phase 6) respecte `SEO.md`, passe la porte de contrôle
(`scripts/porte-article.mjs`) avec les bornes de `SEO.md` recopiées à
l'identique, et se termine par le relevé chiffré demandé en bas de ce fichier :
nombre de mots mesuré par commande, pas estimé. Une consigne se lit ; une porte
refuse.

## Phase 1 : inventaire, ce que le site couvre déjà

Sans cet inventaire, la phase 2 propose des sujets déjà publiés.

**Tout cet inventaire tient en une commande**, qui fait aussi les contrôles
techniques décrits plus bas :

```bash
bash ~/.claude/skills/seo-strategie/scripts/inventaire.sh DOMAINE
```

Elle est en lecture seule et ne demande aucune authentification. Elle déplie les
index de sitemaps, trouve les pages de contenu **sans présumer du chemin** du site,
signale les alertes, et vérifie que la balise de vérification Search Console est
bien servie. Si le site n'est pas encore en ligne, faire l'inventaire sur le dépôt
lui-même (pages, routes, contenus) et le dire dans le plan.

À relever :
- le nombre de pages **par langue** (un sitemap par langue, ou les préfixes) ;
- la forme canonique (avec ou sans `www`) et si les deux répondent 200 : défaut
  grave. Sur Vercel, un domaine doit rediriger vers l'autre ;
- les balises `hreflang` : présentes ? réciproques ? un `x-default` ?
- les données structurées d'un article : `FAQPage`, `BlogPosting`, `Breadcrumb`,
  `Organization`, `Person` pour l'auteur ;
- la présence d'une **réponse courte de 40 à 70 mots** en tête d'article. C'est ce
  que les moteurs de réponse recopient. Son absence est le défaut le plus rentable
  à corriger, et il est absent sur presque tous les sites.

Puis la liste des sujets déjà couverts, pour la soustraire en phase 2 :

```bash
curl -s https://DOMAINE/sitemap.xml | grep -o '<loc>[^<]*' | sed 's/<loc>//'
```

### Trois contrôles techniques qui décident de l'éligibilité

Ils passent avant le contenu : un site qui échoue à l'un des trois ne peut pas
être cité, quelle qu'en soit la qualité rédactionnelle. Détail et commandes dans
`references/google-2026.md`, points 9 à 11.

**a. Les robots d'IA, en distinguant l'entraînement de la recherche.** `GPTBot`
entraîne, `OAI-SearchBot` indexe pour ChatGPT Search, `ChatGPT-User` va chercher
la page à la demande. Même chose chez Anthropic : `ClaudeBot` entraîne,
`Claude-SearchBot` indexe, `Claude-User` va chercher. Bloquer un robot de
recherche coûte les citations sur ce moteur ; bloquer un robot d'entraînement est
un arbitrage de propriété intellectuelle, **à poser en question à l'élève, jamais
à trancher soi-même**.

```bash
curl -sL https://DOMAINE/robots.txt
```

**Ne pas crier au blocage trop vite** : un agent absent du fichier suit la règle
`User-agent: *`. S'il autorise tout, l'agent est autorisé. Demander aussi à
l'élève si le pare-feu de Vercel bloque les robots d'IA (règle de blocage des
robots, mode « Attack Challenge » laissé actif) : il les arrête sans qu'aucun
fichier ne le montre.

**b. Le contenu est-il servi en HTML ?** Googlebot exécute le JavaScript ; la
plupart des robots de recherche d'IA non. Un site React construit avec Vite, sans
rendu serveur ni pré-génération, leur présente une page vide. **C'est le cas le
plus fréquent sur les sites d'élèves.**

```bash
curl -sL https://DOMAINE/ | sed 's/<script[^>]*>.*<\/script>//g;s/<[^>]*>/ /g' \
  | tr -s ' \n' ' ' | wc -w
```

Quelques centaines de mots ou plus : c'est bon. Quelques dizaines : c'est le
problème numéro un, avant tout le reste, et il entre en tête du plan.

**c. Bing est-il au courant ?** ChatGPT Search et Copilot vont chercher leurs
pages dans l'index de Bing. Un site absent de Bing est invisible dans ChatGPT,
quel que soit son classement Google. Demander à l'élève si le site est dans Bing
Webmaster Tools ; sinon, l'import depuis Search Console prend quelques clics.
IndexNow (signalement immédiat à Bing à chaque publication) est un plus
optionnel, **que Google ne prend pas en charge**.

### Contrôle systématique : la section « derniers articles » sur la page d'accueil

**À vérifier sur tous les sites, sans exception, et à inscrire dans le plan dès
qu'elle manque.** C'est la correction la moins chère du catalogue et l'une des
plus rentables.

Une page liée depuis une page à forte priorité **fraîchement explorée** hérite
d'un coup de pouce temporaire : un article neuf lié depuis l'index du blog ou
l'accueil est exploré **dans l'heure**. Le même article lié seulement depuis une
page de moindre priorité peut attendre **une semaine**. Une page qu'aucun lien
interne ne désigne est très difficile à découvrir, même présente au sitemap.

Ce qui doit exister sur la page d'accueil, et que le plan réclame si ce n'est pas
le cas :

- une **section « derniers articles »** montrant les 3 à 6 publications les plus
  récentes, avec un vrai lien `<a href>` en HTML, pas un carrousel qui ne se
  remplit qu'en JavaScript après le chargement ;
- **mise à jour à chaque publication**, automatiquement ;
- un **lien vers l'index du blog** depuis l'accueil ;
- des **liens en retour** depuis les anciens articles qui marchent vers les
  nouveaux : le lien réciproque compte autant que le lien descendant.

**Comment le mesurer sans se tromper.** Le script d'inventaire le fait
(ligne « pages de contenu liées depuis l'accueil »). Ne jamais présumer du chemin :
un site range son contenu sous `/blog/`, un autre sous `/guides/` ou `/conseils/`.
La mesure juste extrait les adresses de contenu du sitemap, puis regarde
lesquelles apparaissent dans le HTML de l'accueil. Un comptage fondé sur un
chemin deviné produit de faux diagnostics.

Le cas qui a établi la règle, sur un site de l'auteur le 22 septembre 2026 :
l'exploration était retombée à moins d'une page par jour, treize articles publiés
en cinq jours n'avaient jamais été visités par Google, et les seules pages encore
revisitées étaient l'accueil et deux pages de service. Lier les derniers articles
depuis l'accueil a été l'une des deux corrections retenues.

## Phase 1 bis : le contrôle qui peut renverser le plan

**À faire avant la phase 2, et à ne jamais sauter.** Sur un site qui a déjà publié
beaucoup, ce contrôle décide si le plan sera un plan de production ou un plan de
réduction. Les deux existent, et se tromper coûte cher.

Calculer le rapport entre les pages publiées et l'attention obtenue. Le nombre de
pages vient du script d'inventaire (ligne « pages déclarées »), qui déplie les
index de sitemaps : **un comptage direct sur `sitemap.xml` peut renvoyer le nombre
de sitemaps, pas de pages**.

Croiser avec les impressions sur 28 jours (Search Console, menu « Performances »).

| Ce qu'on observe | Ce que le plan doit dire |
|---|---|
| Beaucoup de pages, presque aucune impression | **plan de réduction et de réécriture**, pas de production |
| Peu de pages, des impressions correctes | plan de production, la mécanique marche |
| Des centaines de pages et aucune relecture humaine | **alerte** : voir ci-dessous |

**Pourquoi c'est sérieux.** La règle de Google sur l'abus de contenu à grande
échelle vise « de nombreuses pages produites dans le but premier de manipuler le
classement plutôt que d'aider l'utilisateur », et cite explicitement l'usage
d'outils d'IA générative pour produire beaucoup de pages sans valeur ajoutée. Elle
est indifférente à la méthode : ce qui est jugé est le rapport entre le nombre de
pages et la valeur. Les sites publiant plus de mille articles non relus ont perdu
40 à 90 % de leur trafic ; ceux publiant 50 à 100 articles relus en ont gagné 30
à 80 %. La récupération prend trois à six mois.

**Le piège de la variante**, à chercher systématiquement : une série de pages
quasi identiques qui balaient les déclinaisons d'un même sujet. Google écrit
explicitement que créer un contenu distinct pour chaque formulation d'une
recherche, pour occuper le terrain, viole cette règle. Le moteur de Google génère
déjà seul les requêtes connexes : **une page profonde couvre l'éventail mieux que
dix pages minces**, et sans le risque.

Si le contrôle est mauvais, le plan commence par : ce qu'on arrête de publier, ce
qu'on propose de fusionner, ce qu'on réécrit, et seulement ensuite ce qu'on crée.

## Phase 2 : mesurer la demande (le cœur du skill)

La mesure tourne **sur l'ordinateur de l'élève**, avec **son** compte DataForSEO,
dont les identifiants sont rangés par lui dans `.env.local` (`DATAFORSEO_LOGIN`
et `DATAFORSEO_PASSWORD`). Rien n'est écrit sur le site en ligne. Méthode
complète, vérifications de sécurité et lecture des résultats :
`references/enquete-mots-cles.md`, **à lire avant le premier appel**.

### 2a. Volumes et difficulté, à partir de graines

Partir de 5 à 8 **graines** : les portes d'entrée du métier, pas des mots-clés.
Demander les dérivés à Google plutôt que de les deviner : c'est ce qui évite
d'enfermer la mesure dans ce qu'on croit déjà savoir. Proposer les graines à
l'élève et les lui faire valider, puis les ranger dans `docs/seo/graines.json`.

```bash
# 0. Vérifier les identifiants SANS les afficher, et que .env.local est ignoré par git
grep -cE '^DATAFORSEO_LOGIN=.+' .env.local ; grep -cE '^DATAFORSEO_PASSWORD=.+' .env.local
git check-ignore -q .env.local && echo "ignoré : bien" || echo "ALERTE : à ajouter au .gitignore"

# 1. Essai à blanc : gratuit, n'appelle rien
node --env-file=.env.local ~/.claude/skills/seo-strategie/scripts/mots-cles.cjs \
  --config docs/seo/graines.json --dry-run

# 2. Le vrai relevé, rangé dans le dépôt du site
node --env-file=.env.local ~/.claude/skills/seo-strategie/scripts/mots-cles.cjs \
  --config docs/seo/graines.json --sortie docs/seo/snapshots/$(date +%F)-mots-cles.json
```

Codes de marché : France 2250, Belgique 2056, Suisse 2756, Canada 2124,
Luxembourg 2442, Maroc 2504, Tunisie 2788, Sénégal 2686, États-Unis 2840,
Royaume-Uni 2826, Allemagne 2276, Espagne 2724, Italie 2380.

**Toujours faire l'essai à blanc d'abord** : il affiche les graines retenues, le
marché, le nombre d'appels prévus et si les identifiants sont détectés, et
n'appelle rien. **Puis demander l'accord de l'élève** avant le vrai relevé
(`AskUserQuestion`), en lui rappelant que c'est son compte qui paie, à l'usage :
quelques centimes par relevé. Le script refuse de refaire un relevé déjà payé le
même jour (`--force` pour passer outre).

Il retourne par mot-clé :

| Mesure | Ce que c'est | Piège |
|---|---|---|
| `volume_mensuel` | recherches par mois sur le marché visé | un pic saisonnier se lit dans l'historique 12 mois, pas dans la moyenne |
| `concurrence_pub` | pression des **annonceurs**, 0-100 | **ne dit rien de la difficulté en référencement naturel** |
| `difficulte_organique` | 0-100, plus bas = plus facile | `null` = non mesuré, pas « facile » |
| `historique` | 12 mois | révèle la saisonnalité et les sujets qui montent |

Confondre `concurrence_pub` et `difficulte_organique` est l'erreur la plus
coûteuse de toute la chaîne : un mot cher en publicité est souvent facile en
naturel.

### 2b. Concurrents réels et gap de mots-clés (optionnel)

`scripts/concurrents.cjs` découvre les concurrents qui sortent réellement dans
Google sur les mots du relevé 2a, puis liste ce sur quoi ils sortent et le site
non. Même marché que le relevé 2a, six appels au plus. **Toujours en `--dry-run`
d'abord, puis accord de l'élève.** Commandes dans `references/enquete-mots-cles.md`.
Sans ce script, la démarche manuelle décrite au même endroit (cinq recherches en
navigation privée) donne une première idée gratuitement.

Filtrer le bruit, sinon le gap est inexploitable :
- **porte de vocabulaire** : le mot appartient-il au métier du site ?
- **porte de public** : un gros volume peut viser un autre métier. Un « calculateur
  de peptides » pour chimistes de synthèse n'achètera jamais une app de dosage.
- **porte de marque** : le nom d'un concurrent n'est pas une opportunité.
- **recoupement Search Console** : ne jamais proposer de construire ce qu'on a déjà.

### 2c. Les intentions commerciales sans page : le gisement hors blog

**À extraire systématiquement de la mesure**, parce que c'est ce qui produit des
clients et que le blog ne le capte pas.

Dans les mots-clés mesurés, isoler les formulations d'achat : « accompagnement X »,
« tarif X », « prix X », « X vs Y », « cabinet X », « X pour [métier] », « faire
soi-même ou faire faire ». Pour chacune, regarder si le site a **une page dédiée**.

Celles qui n'en ont pas sont des pages à créer, pas des articles. Elles ont peu de
volume et une valeur par visite sans commune mesure. Le cas de référence, relevé
sur l'un des sites de l'auteur le 22 septembre 2026 : **2 340 recherches
mensuelles d'intention d'achat, difficulté 0 à 18, et aucune page**.

Les classer en quatre familles, par rendement décroissant : page d'offre, page
prix, comparatif, page par segment de clientèle. Détail dans
`references/installation.md`, étape 4.

### 2d. Visibilité dans les réponses d'IA (optionnel, relevé manuel)

Deux états à ne jamais confondre : **lu** (l'IA a tiré la page dans ses résultats)
et **cité** (l'IA a nommé le site comme source). *Lu mais jamais cité* est
réparable ; *jamais lu* est un problème plus précoce et plus grave. Ne jamais
fusionner les deux dans le plan.

Pour un site d'élève, le relevé se fait à la main : dix questions fixes qu'un
client poserait, posées une fois par mois à ChatGPT, Perplexity, Gemini et Claude,
en notant si le site est cité. Méthode dans `references/enquete-mots-cles.md`.

## Phase 3 : croiser avec Search Console (si le site a de l'historique)

Sur un site neuf ou sans impressions, sauter cette phase et le dire dans le plan.

**L'export, geste de l'élève** : dans Search Console, menu « Performances »,
choisir la période « 3 derniers mois », cliquer « Exporter » puis « Télécharger
le fichier CSV ». Déposer le fichier zip reçu dans le dossier du projet. Le skill
le range dans `docs/seo/snapshots/AAAA-MM-JJ-search-console/` et le décompresse :
il contient notamment les requêtes et les pages, avec clics, impressions, taux de
clic et position moyenne.

Lecture seule. Ranger chaque recherche dans **une seule** case :

| Décision | Déclencheur | Verdict rendu au bout de |
|---|---|---|
| **CRÉER** | demande réelle (phase 2), aucune page positionnée, sujet non couvert | 60 jours |
| **RENFORCER** | une page entre la 4ᵉ et la 20ᵉ place | 30 jours |
| **REGROUPER** | 2 pages ou plus **de la même langue** se concurrencent sur la même recherche | 30 jours |
| **RETITRER** | bien placé, peu cliqué, la page correspond à la recherche | 14 jours |
| **PERTINENCE** | peu cliqué mais mauvaise page, ou résumé IA dominant | selon le cas |

Trois propriétés à préserver dans tout plan :
- **le seuil de bruit s'adapte à la taille du site.** Sur un petit site, une
  requête à 3 impressions ne dit rien ; sur un site à quelques dizaines
  d'impressions en tout, ne rien conclure et le dire. Écrire dans le plan le
  seuil retenu et sa raison ;
- deux pages de **langues différentes** sur la même recherche ne sont pas une
  cannibalisation, ce sont deux marchés. Regrouper là serait destructeur ;
- l'export par requêtes ne dit pas quelle page sort sur quelle requête. Pour un
  soupçon de **REGROUPER**, demander à l'élève de cliquer la requête dans
  Search Console puis l'onglet « Pages », et de dire ce qu'il voit.

Quand une page est bien placée mais peu cliquée, regarder la vraie page de
résultats : l'élève tape la recherche dans Google en navigation privée et dit (ou
colle une capture) ce qui apparaît en haut. Mauvais titre, mauvaise page, ou
résumé IA imbattable ? Un « résumé IA » se sort du plan d'action de titres et part
sur la piste citations d'IA. Retoucher un titre contre un résumé IA ne rapporte
rien.

## Phase 4 : arbitrer

Croiser les phases 2 et 3, et trancher **sujet par sujet**. L'ordre n'est pas le
volume : c'est le rapport entre la demande, la difficulté, et la distance à
l'argent.

Ordre de priorité par défaut, du plus rentable au moins :

0. **Les corrections techniques bloquantes** de la phase 1 (contenu non servi en
   HTML, robots de recherche bloqués, site absent de Bing, accueil sans lien vers
   les articles). Un article publié avant est un article que personne ne trouve.
1. **Les pages commerciales manquantes** (repérées en 2c). Elles passent avant tout
   article, parce qu'un article qui convertit renvoie vers une page qui n'existe
   pas. Elles sont rédigées, mais **ne partent qu'après feu vert**.
2. **Intention d'achat, non couverte, difficulté basse.** Peu de volume, mais la
   conversation commerciale est au bout.
3. **Gisement à fort volume et difficulté basse, non couvert.** Vérifier la
   saisonnalité avant de planifier : un sujet qui pique en mai ne se publie pas
   en octobre.
4. **Renforcer une page entre la 4ᵉ et la 20ᵉ place.** Le moins cher au clic
   gagné, et le plus rapide à mesurer.
5. **Retitrer** ce que le regard sur la page de résultats dit gagnable.
6. **Créer sur un gros volume difficile** : en dernier, et en le disant.

Pour chaque ligne du plan, écrire : le mot-clé, le volume, la difficulté, la page
concernée s'il y en a une, l'action, et **la date à laquelle on regardera si ça a
marché** (14, 30 ou 60 jours selon l'action).

Trois critères de 2026 qui pèsent autant que le volume :

- **Le sujet permet-il un point de vue propre ?** Google oppose explicitement le
  contenu banal (« 7 conseils pour... », recomposable par n'importe quelle IA) au
  contenu qui apporte une expérience ou une expertise réelle. Un gisement à fort
  volume sur lequel l'élève n'a rien d'original à dire produira une page de plus
  dans un océan, et pèsera du mauvais côté du contrôle de la phase 1 bis.
- **Le sujet est-il servi par un résumé IA imbattable ?** Si oui, le sujet ne sort
  pas du plan, mais il change de piste : on ne vise plus le clic, on vise **la
  citation** : réponse courte dense, preuves chiffrées, sous-titres découpés.
- **Le sujet est-il une variante d'un sujet déjà couvert ?** Alors il ne devient
  pas un article : il devient une section de l'article existant, ou une question
  de sa FAQ.

Règles d'arbitrage non négociables :
- **Aucune fusion ni suppression n'est jamais exécutée par ce skill.** Elle est
  proposée, chiffrée, et tranchée par l'élève. Une page indexée qu'on fusionne ne
  revient pas.
- **Une série entière ne prend jamais toutes les publications.** Alterner un sujet
  de série et un sujet de gisement. C'est exactement ce qui avait vidé le site de
  l'auteur de ses meilleurs gisements jusqu'au 22 septembre 2026.
- **Ne pas planifier un sujet déjà présent dans le plan en vigueur**, même en retard.

## Phase 5 : livrer

Un seul fichier, rangé dans le dépôt du site (`docs/seo/plan-AAAA-MM-JJ.md`), plus
les relevés bruts à côté (`docs/seo/snapshots/`). Mettre à jour dans `SEO.md` la
ligne « Plan en vigueur », et revérifier que `CLAUDE.md` (ou `AGENTS.md`) importe
toujours `@SEO.md`.

Le plan se lit sans compétence technique. Dans cet ordre :

1. **Ce qu'on va gagner et quand**, en français, sans nom de fichier.
2. **Ce qu'il faut réparer d'abord** (corrections techniques bloquantes), s'il y en a.
3. **Les pages commerciales à créer** : lesquelles, pourquoi, quelle recherche
   elles visent.
4. **Le tableau des sujets**, dans l'ordre d'exécution, avec volume, difficulté,
   action et date de contrôle.
5. **Ce qui se décide** (regroupements, titres) : présenté comme des choix, pas des
   faits.
6. **Il reste quoi à faire**, avec qui fait quoi (l'élève, Claude Code) et combien
   de temps.

Puis proposer le régime de notification, dans le mail du matin que l'élève reçoit
déjà :

- **une section « à faire indexer »** avec au plus dix adresses, et **aucune
  section les jours où il n'y a rien à faire** ;
- **optionnel, le vendredi** : ce qui a été publié et ce qu'il reste à décider.

Et proposer les **trois indicateurs de visibilité générative**, qu'aucun outil ne
fournit clé en main et qu'il faut donc décider de suivre ou non :

1. **Fréquence de citation** : sur un jeu de questions figé, la part de celles où
   le site est cité comme source par ChatGPT, Perplexity, Gemini, Claude et les
   résumés de Google.
2. **Part de voix conversationnelle** : la présence relative face aux concurrents
   sur ce même jeu.
3. **Trafic venu des assistants** : en filtrant les référents `chatgpt.com`,
   `perplexity.ai`, `claude.ai` dans l'outil de mesure d'audience. À suivre **en
   conversions, pas en visites** : ce trafic est faible en volume et convertit
   environ neuf fois mieux.

### Puis demander la validation, point par point

Le plan livré, **s'arrêter et demander** avec `AskUserQuestion`, sur ces cinq
points nommés, pas un « on y va ? » global :

1. **Les sujets** de la liste, dans cet ordre.
2. **La cadence** et le jour de publication.
3. **Qui relit, et quand.** Par défaut, l'élève relit avant chaque mise en ligne.
   Si personne ne relit, le dire : c'est le profil que Google sanctionne.
4. **Les pages commerciales** à rédiger.
5. **Les mails** : section du matin, bilan du vendredi, ou les deux.

Ces cinq réponses sont le mandat de la phase 6. Sans elles, le skill s'arrête ici,
et c'est une fin normale : un plan non validé est un plan, pas un échec.

## Phase 6 : mettre en service (seulement après validation)

**Ne jamais ouvrir cette phase sans validation explicite des cinq points.** La
procédure complète, les gestes de l'élève et les pièges sont dans
`references/installation.md`. Résumé :

1. **Valider** : sujets, cadence, qui relit, pages commerciales, mails.
2. **Préparer le site** à recevoir des articles s'il ne le fait pas encore : un
   fichier par texte, contenu servi en HTML, plan du site automatique, section
   « derniers articles » sur l'accueil, données structurées, date visible. Montrer
   la page à l'élève avant de la construire.
3. **Rédiger les pages commerciales** repérées en phase 2 : offre, prix,
   comparatif, page par segment. **Elles attendent le feu vert écrit**,
   contrairement aux articles.
4. **Rédiger les articles**, un à la fois, à la demande de l'élève, selon
   `SEO.md`, avec une question à l'élève sur ce qu'il est seul à savoir.
5. **Passer la porte de contrôle** (`scripts/porte-article.mjs`) : longueur dans
   les bornes de `SEO.md`, réponse de 40 à 70 mots en tête, date présente, aucun
   tiret long. Un texte refusé est corrigé avant d'être montré.
6. **Faire relire, puis publier** par l'envoi sur GitHub, après accord : Vercel
   met en ligne. Vérifier que la page répond et figure au plan du site.
7. **Search Console** : faire envoyer le plan du site une fois (geste de
   l'élève), et ajouter chaque nouvelle adresse à `docs/seo/a-indexer.json`, que
   la tâche quotidienne de l'élève lit pour l'afficher dans le mail du matin.
8. **Revenir à J+1, J+2, J+7, J+14 et J+30.** Une installation n'est pas finie le
   jour où elle démarre. Le contrôle qui prime : le rapport entre pages publiées et
   attention obtenue. S'il se dégrade pendant qu'on publie, arrêter.

**Pas de rédaction automatique sans relecture** tant que l'élève n'a pas
explicitement choisi ce régime, après avoir entendu ce qu'il engage
(`references/installation.md`, étape 8). Ce skill rédige en session ; il ne met
pas en place de publication automatique.

## Garde-fous

**Domaine recyclé.** Search Console garde l'historique du **domaine**, pas du
projet. Un domaine qui servait autre chose il y a moins de 28 jours rend des
recommandations empoisonnées : sur un site de l'auteur, l'historique proposait des
sujets de publicité pour un site de formation, hérités de l'ancien projet. La
fenêtre glissante se vide seule. **Dater le jour où elle sera propre, et ne rien
conclure de Search Console avant.**

**Le contenu produit en masse.** Publier beaucoup de pages sans valeur propre est
ce que Google sanctionne, quelle que soit la méthode. Moins d'articles, relus et
nourris de l'expérience de l'élève, gagne. Voir la phase 1 bis.

**Ne jamais publier une page commerciale sans feu vert écrit**, ni un article non
relu tant que l'élève n'a pas choisi un autre régime.

**Les identifiants restent chez l'élève.** Ne jamais afficher, lire en entier,
copier ou envoyer sur GitHub le contenu de `.env.local`. Vérifier qu'il est
ignoré par git avant le premier appel payant.

**Ne jamais déclencher la tâche quotidienne pour vérifier quelque chose.** Elle
envoie réellement des mails. Utiliser un mode aperçu ou tester la fonction qui
construit le mail.

**Ne pas confondre l'indexation et le classement.** Une page indexée n'est pas une
page qui se positionne, et une demande d'indexation ne garantit rien. La répéter
n'accélère pas l'exploration et use un quota d'une dizaine par jour.

**L'API d'indexation de Google n'accepte officiellement que les offres d'emploi et
les événements en direct.** Elle répond « OK » à n'importe quelle adresse sans
rien promettre. S'en servir pour un blog est hors cadre : les clics restent humains.

**IndexNow n'est pas pris en charge par Google.** Il prévient Bing et quelques
autres moteurs ; pour Google, ce sont le plan du site et Search Console.

**Publier plus vite que Google n'explore fait grossir le retard.** Si l'exploration
tombe à une page par jour, deux articles quotidiens creusent l'écart. Lier les
derniers articles depuis les pages que Google revisite vraiment, en général
l'accueil, avant d'augmenter la cadence.

**Trier les conseils GEO du marché.** Ils mélangent du solide et du vendu. Quatre
affirmations courantes à écarter, avec leur raison, détaillées dans
`references/google-2026.md` point 13 : le `llms.txt` présenté comme une étape clé,
l'API d'indexation de Google pour accélérer un blog, le « recouvrement tombé à
17-38 % donc le SEO ne suffit plus » (deux mesures différentes confondues), et le
blocage des robots d'entraînement présenté comme une bonne pratique.

**Les chiffres des études GEO sont des ordres de grandeur, pas des promesses.**
L'étude de référence est solide sur les directions (les données chiffrées aident,
les sources aident, le bourrage nuit) mais ses pourcentages viennent d'un cadre de
laboratoire à somme nulle, sur des modèles de 2023-2024, en anglais. **Ne jamais
bâtir un plan sur « +115 % ».**

**`llms.txt` n'est pas un levier.** Google déclare explicitement ne pas l'utiliser
pour ses fonctions génératives, et en garder un « ne nuira ni n'aidera ». Sur plus
de 500 millions de visites de robots d'IA observées sur 90 jours, 408 seulement le
visaient. Le garder est sans risque ; **le compter comme une action dans un plan
est une erreur**.

**Aucun balisage spécial n'existe pour les réponses IA.** Pas de schéma dédié, pas
de fichier à créer, pas de contenu à découper en morceaux, pas de texte à réécrire
pour les modèles. Google le dit dans son guide officiel. Les données structurées
restent utiles pour les résultats enrichis, pas comme levier d'IA.

**Le rapport de performance IA de Search Console n'est pas accessible par l'API.**
Il donne les impressions, les pages, les pays et les dates, mais ni les clics, ni
le taux de clic, ni les requêtes. C'est un **relevé manuel, à dater**. Ne jamais
promettre un suivi automatique de la visibilité dans les résumés IA.

**Une page doit être indexée ET éligible à un extrait** pour apparaître dans les
fonctions génératives. Un diagnostic de citation sur une page non indexée n'a
aucun sens : vérifier l'indexation d'abord.

**La perte de clics due aux résumés IA est réelle et ne se rattrape pas.** Moins
38 % sur les recherches concernées, et jusqu'à 93 % de recherches sans clic en
mode conversationnel. Ne jamais bâtir un plan sur l'hypothèse que le trafic
reviendra. En revanche, une marque **citée** dans le résumé obtient +120 % de clics
par impression, et le trafic venu des assistants convertit environ neuf fois mieux
que le trafic Google naturel. **Pour un site qui cherche des clients, être cité
vaut plus qu'être classé**, et c'est la justification chiffrée de la réponse
courte en tête d'article.

## Références

- `references/google-2026.md` : **à relire en premier, et à vérifier par une
  recherche web** : les mises à jour de 2026, la règle sur le contenu produit en
  masse, ce que Google dit explicitement d'ignorer, les robots d'IA, Bing.
- `references/enquete-mots-cles.md` : la méthode de mesure, la sécurité des
  identifiants, les trois indicateurs, les portes de filtrage, les commandes
  exactes, la démarche concurrents et la visibilité IA.
- `references/modele-seo-md.md` : **le modèle de `SEO.md`** et le bloc à ajouter
  au `CLAUDE.md` du site. Obligatoire après la phase 0.
- `references/format-article.md` : le format d'article de référence et le balisage
  attendu.
- `references/installation.md` : **la phase 6 en entier** : préparer le site,
  rédiger, porte de contrôle, publier, Search Console, mail du matin, contrôles
  d'après-installation.
- `scripts/inventaire.sh` : la phase 1 en une commande, en lecture seule.
- `scripts/mots-cles.cjs` : la phase 2a, avec essai à blanc.
- `scripts/concurrents.cjs` : la phase 2b, optionnelle, avec essai à blanc.
- `scripts/porte-article.mjs` : la porte de contrôle de la phase 6.
