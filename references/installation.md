# Mettre en service sur le site de l'élève

Document de référence du skill `seo-strategie`, phase 6. **Ne s'ouvre qu'après une
validation explicite des cinq points du plan.** Tout ce qui suit modifie un site
en production : un envoi sur GitHub met le site en ligne par Vercel, sans autre
étape.

Le site type : un projet ouvert dans VS Code avec Claude Code, mis en ligne par
Vercel depuis GitHub, une base Supabase, des mails envoyés par Resend, une tâche
Vercel quotidienne (cron) qui envoie un mail chaque matin, et Google Search
Console vérifiée par balise HTML.

## La règle qui gouverne toute cette phase

**Le skill écrit dans le dépôt du site. Il ne publie rien, ne touche à rien hors du
dépôt, sans l'accord de l'élève au moment même.**

| Ce que le skill fait lui-même | Ce qu'il fait seulement après un « oui » de l'élève | Ce que l'élève fait lui-même (quelques clics) |
|---|---|---|
| écrire et modifier les fichiers du dépôt | l'envoi sur GitHub, donc la mise en ligne | envoyer le plan du site dans Search Console |
| passer la porte de contrôle | publier une page commerciale (feu vert écrit) | demander l'indexation d'une adresse |
| construire le site en local pour vérifier | une nouvelle table dans Supabase | relier Bing à Search Console |
| préparer la liste des adresses à faire indexer | une variable d'environnement sur Vercel | ajouter une variable sur Vercel |

Pour la colonne du milieu : montrer ce qui va changer, poser la question avec
`AskUserQuestion`, et attendre. Un accord vaut pour l'opération décrite, pas pour
les suivantes.

## Étape 1 : la validation, et ce qu'elle engage

Avant d'écrire une ligne, faire confirmer, point par point (`AskUserQuestion`) :

1. **Les sujets** : la liste ordonnée, avec volumes et difficulté.
2. **La cadence** : un article par semaine ? deux ? Quel jour ? Une cadence tenue
   vaut mieux qu'un rythme qu'on abandonne au bout d'un mois.
3. **Qui relit, et quand.** Par défaut : Claude Code rédige à la demande, l'élève
   relit **avant** la mise en ligne. Si l'élève veut publier sans relire, le lui
   dire : c'est le profil que Google sanctionne quand le volume monte.
4. **Les pages commerciales** à rédiger. Elles ne partent jamais sans feu vert.
5. **Le mail du matin** : y ajouter les adresses à faire indexer (recommandé), et
   éventuellement un bilan le vendredi.

Consigner ces cinq réponses dans le plan et dans `SEO.md` (« Qui publie, qui
relit », « Régime de rédaction »). Elles sont le mandat de l'installation.

## Étape 2 : préparer le site à recevoir des articles

Lire d'abord comment le site est construit (`package.json`, dossiers des pages,
routeur) et **ce qui existe déjà** : un blog, un dossier de contenus, un plan du
site. Ne rien reconstruire de ce qui marche.

Ce que le site doit offrir avant le premier article, et que le skill installe s'il
manque (en montrant d'abord à l'élève à quoi ressemblera la page, et en attendant
son accord avant de construire) :

- **un endroit où vivent les textes**, de préférence un fichier Markdown par
  article (`content/blog/SLUG.md` avec un en-tête : titre, description, date de
  publication, date de mise à jour). Un fichier par texte, c'est ce que la porte de
  contrôle lit le mieux et ce que l'élève relit le plus facilement ;
- **un contenu servi en HTML.** Un site React construit avec Vite sans rendu
  serveur sert une page vide aux robots d'IA (contrôle b de la phase 1). Dans ce
  cas, la pré-génération des pages au moment de la construction passe avant tout
  article ;
- **un plan du site** (`sitemap.xml`) qui se met à jour seul à chaque construction
  et liste chaque article avec sa date de modification réelle ;
- **une section « derniers articles » sur la page d'accueil**, 3 à 6 liens en
  vrai HTML, mise à jour automatiquement, plus un lien vers l'index du blog ;
- **les données structurées** décrites dans `format-article.md` : `Article`,
  `FAQPage`, `BreadcrumbList`, `Organization` ;
- **la date visible** sur la page, la même que dans les données structurées.

Construire en local pour vérifier (`npm run build`, ou la commande du projet), et
contrôler qu'un article de test apparaît bien dans le plan du site produit.

## Étape 3 : rédiger un article

Un article à la fois, à la demande de l'élève (« écris l'article suivant du
plan »). Dans cet ordre :

1. **Prendre le sujet suivant du plan**, dans l'ordre validé. Ne pas en inventer un.
2. **Rassembler de la matière réelle** avant d'écrire : les sources officielles
   par recherche web (page précise, jamais une page d'accueil d'institution), et
   **une question à l'élève** sur ce qu'il est seul à savoir : un cas vécu, un
   chiffre constaté, une erreur qu'il voit souvent chez ses clients. C'est ce qui
   sépare un article utile d'un contenu banal (voir `format-article.md`). Si
   l'élève n'a rien à apporter sur ce sujet, le dire et proposer le suivant.
3. **Écrire selon `SEO.md`**, structure complète, dans le dossier prévu.
4. **Passer la porte de contrôle**, avec les bornes recopiées depuis `SEO.md` :
   ```bash
   node ~/.claude/skills/seo-strategie/scripts/porte-article.mjs content/blog/SLUG.md --min 1200 --max 1900
   ```
   Elle refuse un texte trop court ou trop long, sans réponse courte de 40 à 70
   mots en tête, sans date, ou avec un tiret long. **Un texte refusé n'est pas
   présenté à l'élève** : il est corrigé, puis repassé. Une consigne se lit ; une
   porte refuse.
5. **Rendre le relevé chiffré** exigé en bas de `SEO.md` : mots mesurés, réponse
   courte, sections, tableau, FAQ, sources dont officielle, liens internes.
6. **Faire relire.** Dire à l'élève où lire le texte (le fichier, ou la page en
   local avec `npm run dev`), et attendre son retour.
7. **Publier** (étape 5) seulement après son accord.

Pour un sujet que le plan classe en « renforcer », réécrire la page existante en
place (même adresse, date d'origine gardée, date de mise à jour posée), et passer
la même porte.

## Étape 4 : les pages au-delà du blog

Un blog capte la recherche d'information. Il ne capte pas l'intention d'achat, qui
est ce qui produit des clients. Ces pages manquent sur presque tous les sites.

**Les repérer.** Croiser la phase 2 avec ce que le site possède : toute intention
commerciale mesurée (« accompagnement X », « tarif X », « X vs Y », « X pour
[métier] ») qui n'a **aucune page dédiée** est une page à créer.

Quatre familles, par ordre de rendement :

1. **La page d'offre** : ce qu'on fait, pour qui, comment ça se passe, combien.
2. **La page prix** : même quand le prix dépend du cas. Une fourchette et ce qui
   la fait varier valent mieux qu'une absence, qui renvoie le visiteur ailleurs.
3. **Le comparatif** : « X ou Y », « faire soi-même ou se faire accompagner ».
4. **La page par segment** : le même service dit dans les mots d'un métier.

**Elles ne partent jamais toutes seules.** Une page commerciale engage des prix,
des délais, des garanties. Le skill la rédige à partir de ce que le site dit déjà
et de ce que l'élève lui donne, passe la porte (`--sans-reponse` si la page n'a
pas de réponse courte), la montre, et pose la question avec `AskUserQuestion` :
« Publier telle quelle », « Corriger d'abord », « Garder en brouillon ». Sans un
« Publier » explicite, elle reste dans le dépôt, non publiée.

**Trois interdits**, quel que soit le site : aucun prix, délai ou taux qui ne vienne
de l'élève ou du site ; aucun témoignage ni résultat inventé ; aucune garantie qui
n'existe pas. En cas de doute, formuler sans le chiffre et le signaler.

Les lier depuis les articles qui traitent du même sujet : c'est le chemin qui
transforme la lecture en prise de contact.

## Étape 5 : publier

La publication, c'est l'envoi sur GitHub : Vercel met le site en ligne tout seul.

1. **Construire en local** et vérifier que la construction réussit. Un envoi qui
   casse la construction ne publie rien, et Vercel garde l'ancienne version.
2. **Enregistrer les fichiers un par un** dans git (jamais `git add .` ni
   `git add -A`), avec un message clair (« Article : titre court »). Vérifier avant
   que `.env.local` n'en fait pas partie.
3. **Envoyer sur GitHub**, sur la branche que l'élève utilise d'habitude, après
   son accord. S'il travaille avec des demandes de fusion, en ouvrir une plutôt
   que de pousser directement.
4. **Vérifier la mise en ligne**, quelques minutes plus tard :
   ```bash
   curl -sI https://DOMAINE/blog/SLUG | head -1        # attendu : 200
   curl -s https://DOMAINE/sitemap.xml | grep -c SLUG   # attendu : 1 ou plus
   ```
5. **Ajouter l'adresse à `docs/seo/a-indexer.json`** (étape 7), dans le même envoi
   ou le suivant.
6. **Optionnel : IndexNow** pour Bing et les moteurs participants, si l'élève l'a
   retenu dans le plan. Google ne le prend pas en charge : il ne remplace ni le
   plan du site ni Search Console.

## Étape 6 : Search Console et Bing (gestes de l'élève)

Le skill les décrit clic par clic, et attend que l'élève confirme.

- **Envoyer le plan du site, une seule fois** : dans Search Console, menu de
  gauche « Sitemaps », champ « Ajouter un sitemap », saisir `sitemap.xml`, cliquer
  « Envoyer ». Google le relira ensuite de lui-même. La propriété de l'élève est
  vérifiée par balise HTML, donc de type « préfixe d'URL » : elle ne voit que
  l'adresse exacte déclarée (avec ou sans `www`). Le plan du site doit être sous
  cette même adresse.
- **Ne jamais retirer la balise de vérification** de la page d'accueil en
  retouchant le site : Search Console perdrait l'accès.
- **Demander l'indexation d'une adresse** : coller l'adresse dans la barre en haut
  de Search Console, attendre l'inspection, cliquer « Demander une indexation ».
  Une fois par adresse. La répéter n'accélère rien et use un quota d'une dizaine
  par jour.
- **Relier Bing** : dans Bing Webmaster Tools, choisir l'import depuis Google
  Search Console. ChatGPT Search s'appuie sur l'index de Bing : ce n'est pas
  facultatif.

## Étape 7 : les adresses à faire indexer dans le mail du matin

L'élève a déjà une tâche Vercel quotidienne qui lui envoie un mail par Resend. Le
skill **y ajoute une section**, il ne crée pas un second mail.

**La liste** vit dans le dépôt, `docs/seo/a-indexer.json`, et s'enrichit à chaque
publication :

```json
[
  { "url": "https://DOMAINE/blog/SLUG", "publiee_le": "2026-10-02", "type": "article" }
]
```

**La règle d'affichage**, sans base de données ni mémoire :

- les adresses publiées **dans les deux derniers jours** : « à soumettre
  aujourd'hui » ;
- les adresses publiées **il y a 14 jours** : « vérifier qu'elle est indexée ;
  sinon, la soumettre une dernière fois » ;
- **dix adresses au plus**, la limite quotidienne de l'outil de Google ;
- **aucune section les jours où il n'y a rien à faire.** Pas de « rien à signaler ».

Les dix clics restent humains : **l'API d'indexation de Google n'accepte
officiellement que les offres d'emploi et les événements en direct.** Elle répond
« OK » à n'importe quoi sans rien promettre. Ne jamais la brancher.

**Comment l'installer :**

1. **Lire le code existant** de la tâche (le fichier `vercel.json`, section
   `crons`, et la route qu'elle appelle) avant de toucher à quoi que ce soit.
2. Faire lire la liste par le code de la tâche **par une importation du fichier
   JSON**, pour qu'elle soit embarquée à chaque déploiement. Une lecture de fichier
   au moment de l'exécution peut ne pas trouver le fichier sur Vercel.
3. Calculer les dates **en heure de Paris** (ou du pays de l'élève) : les tâches
   Vercel tournent en UTC.
4. **Vérifier sans envoyer.** Ces tâches envoient réellement des mails : ne
   jamais les déclencher pour tester. Ajouter (s'il n'existe pas) un mode aperçu
   qui affiche le mail au lieu de l'envoyer, ou tester la fonction qui construit la
   section avec une liste d'exemple.
5. Publier comme un article, puis regarder le mail du lendemain.

**Optionnel, le bilan du vendredi** : le même mail, le vendredi, ajoute ce qui a
été publié dans la semaine (lu dans la liste) et les décisions en attente du plan
(lues dans `docs/seo/plan-AAAA-MM-JJ.md`). Sa valeur tient à une chose : **il dit
ce qu'il reste à décider**.

## Étape 8 : le régime de rédaction

**Par défaut, et tant que l'élève n'a pas choisi autre chose : aucune rédaction
automatique.** Claude Code rédige quand l'élève le demande, l'élève relit, puis
publie.

Si l'élève demande une rédaction automatique, c'est une décision à part, posée
avec `AskUserQuestion`, après lui avoir dit ce qu'elle engage :

- la version prudente produit des **brouillons** à intervalle régulier, que
  l'élève relit et accepte avant mise en ligne. Rien ne part sans lui ;
- la publication automatique sans relecture est le profil que sanctionne la règle
  de Google sur le contenu produit en masse (voir `google-2026.md`, point 2).

Ce skill ne met en place **ni l'une ni l'autre** : il rédige en session. Une
automatisation est un chantier distinct, à cadrer avec l'élève, et elle reprend
`SEO.md` et la porte de contrôle à l'identique.

## Étape 9 : ce qu'on vérifie après

Une installation n'est pas finie le jour où elle démarre.

| Quand | Ce qu'on regarde | Ce que ça veut dire si c'est faux |
|---|---|---|
| J+1 | le premier article est-il en ligne, dans le plan du site, et bon ? | la construction, le plan du site ou la porte sont à revoir |
| J+2 | le mail du matin contient-il la section ? | la liste n'est pas embarquée, ou la règle de dates est fausse |
| J+7 | Google a-t-il exploré les nouveaux articles (inspection d'URL) ? | il manque un chemin depuis l'accueil |
| J+14 | les articles sont-ils indexés ? | sinon, demander l'indexation, une fois chacun |
| J+30 | les impressions montent-elles dans Search Console ? | revoir les sujets avant d'augmenter la cadence |

**Et le contrôle qui prime sur tous les autres** : le rapport entre les pages
publiées et l'attention obtenue. S'il se dégrade pendant qu'on publie, le site
fabrique du volume sans valeur. Arrêter, et revenir au plan.
