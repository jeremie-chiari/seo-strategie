# Ce que Google fait et dit en 2026

Document de référence du skill `seo-strategie`. Relevé le 23 septembre 2026, en
partant des sources primaires quand elles existent. **C'est la partie qui vieillit
le plus vite** : avant de s'en servir, faire une recherche web sur les mises à jour
de Google parues depuis cette date, et le dire dans le plan s'il y en a.

Source primaire, à relire avant de conseiller quoi que ce soit :
<https://developers.google.com/search/docs/fundamentals/ai-optimization-guide>
(guide officiel publié par Google le 15 mai 2026).

## 1. Ce qui a changé dans le classement

**Mars 2026** : mise à jour principale du 27 mars au 8 avril, la plus violente
jamais enregistrée à cette date. Sa direction est nette : Google a **basculé la
visibilité vers les sources officielles, de première main et détentrices de la
marque**, et l'a retirée aux contenus d'utilisateurs, aux agrégateurs comparatifs
et **au contenu fabriqué pour le référencement**.

**Mai 2026** : mise à jour principale à partir du 21 mai, volatilité supérieure
encore à celle de mars, visible sur tous les secteurs et tous les pays.

Ce qui a tenu : l'autorité sur un sujet, la fraîcheur, et des signaux d'expérience
et d'expertise réels. Les sites dont le contenu n'avait pas été revu depuis des
mois ont pris le choc.

**Google n'interdit pas le contenu écrit par une IA.** Le système repère le
contenu **dépourvu d'expertise humaine**, ce que la production de masse par IA
présente presque toujours.

## 2. Le risque qui concerne tout site qui publie avec une IA

La règle s'appelle **abus de contenu à grande échelle**. Elle vise « de nombreuses
pages produites dans le but premier de manipuler le classement plutôt que d'aider
l'utilisateur », et l'un des exemples cités par Google est textuellement
« utiliser des outils d'IA générative pour produire de nombreuses pages sans
apporter de valeur ».

**Elle est indifférente à la méthode.** Peu importe qu'un humain, une IA ou les
deux aient écrit : c'est le rapport entre le nombre de pages et la valeur ajoutée
qui est jugé.

Ordres de grandeur rapportés par les analyses du secteur en 2026 :

| Profil de site | Effet observé |
|---|---|
| 1 000 pages IA et plus, sans relecture | **-40 % à -90 %** de trafic |
| Des centaines de pages IA sans contrôle éditorial | -50 % à -80 % |
| 50 à 100 articles IA **relus par un humain** | **+30 % à +80 %** |

Récupération : 3 à 6 mois après une amélioration substantielle, pas avant.

**Ce que ça impose à ce skill.** Avant de recommander d'écrire quoi que ce soit,
regarder le rapport entre le nombre de pages publiées et l'attention obtenue. Un
site à plus de 1 000 pages et quelques centaines d'impressions par mois **ne doit
pas recevoir un plan de production**. Il doit recevoir un plan de réduction et de
réécriture. Mesuré le 23 septembre 2026 sur des sites de l'auteur du skill : l'un
publiait 1 194 pages pour 560 impressions sur 28 jours, un autre 301 pages pour 80.

**Le piège de la variante.** Google écrit noir sur blanc que créer un contenu
distinct pour chaque manière dont une recherche peut être formulée, dans le but
d'occuper le terrain, **viole cette règle**. Une série de pages quasi identiques
qui balaient les déclinaisons d'un même sujet entre dans ce cas.

## 3. Comment fonctionnent les réponses génératives de Google

Deux mécanismes nommés par Google, et ils changent ce qu'il faut écrire :

**L'ancrage (RAG)** : la réponse est construite à partir de pages tirées de
l'index par **les systèmes de classement habituels**. Il n'y a pas de classement
parallèle : ce qui rend visible dans Google rend éligible dans les réponses IA.

**L'éventail de requêtes** : le modèle génère seul des requêtes connexes. Pour
« comment traiter une pelouse envahie de mauvaises herbes », il ira aussi chercher
« meilleurs désherbants », « désherber sans produits chimiques », « prévenir les
mauvaises herbes ». **Conséquence directe : couvrir un sujet en profondeur sur une
page vaut mieux que fabriquer une page par variante**, et c'est aussi ce qui
évite la règle du paragraphe précédent.

**Conditions d'éligibilité**, à vérifier avant tout diagnostic : la page doit être
indexée **et** éligible à un extrait. Et le site doit être inclus dans les
fonctions génératives dans Search Console.

## 4. Ce que ça coûte, et ce que ça rapporte

| Mesure | Chiffre 2026 |
|---|---|
| Clics organiques perdus quand un résumé IA se déclenche | **-38 %** (expérience randomisée) |
| Recherches sans aucun clic | passées de **54 % à 72 %** |
| Recherches sans clic en mode conversationnel | **93 %** |
| Clics par impression quand la marque **est citée** dans le résumé | **+120 %** |
| Visites issues des IA, premier trimestre 2026 | 27,4 milliards, **+42,8 %** sur un an |
| Taux de conversion du trafic venu de ChatGPT | **15,9 %**, contre 1,76 % pour Google naturel |

**La lecture à retenir** : la perte de clics est réelle et ne se rattrape pas. Mais
le trafic qui reste, et surtout celui qui vient des assistants, convertit environ
neuf fois mieux. Pour un site dont l'objectif est une conversation commerciale et
non des impressions, **être cité vaut plus que d'être classé**.

C'est exactement pourquoi la réponse courte de 40 à 70 mots en tête d'article est
la pièce la plus rentable d'un article.

## 5. Ce que Google dit explicitement d'ignorer

À reprendre tel quel face à n'importe quel conseil SEO extérieur.

- **llms.txt et les fichiers « spéciaux »** : « Google Search ne les utilise pas ».
  En garder un ne fait ni bien ni mal. **Ne jamais le présenter comme un levier.**
  Confirmé par ailleurs : sur plus de 500 millions de visites de robots d'IA
  observées sur 90 jours, 408 seulement visaient un `llms.txt`.
- **Découper le contenu en morceaux** pour l'IA : inutile, Google comprend
  plusieurs sujets sur une même page. Il n'y a pas de longueur idéale.
- **Réécrire pour les IA** : inutile, les systèmes comprennent les synonymes. Pas
  besoin de couvrir chaque formulation possible.
- **Aller chercher des mentions artificielles** sur le web : sans effet utile.
- **Sur-investir les données structurées** : aucun balisage particulier n'est requis
  pour les réponses IA. En garder pour les résultats enrichis reste utile, mais
  ce n'est pas un levier d'IA.

**Ce que ça change pour ton site** : si ton site génère un `llms.txt`, le garder
est sans risque. Le compter comme une action SEO est une erreur, et il ne doit
apparaître dans aucun plan comme un levier.

## 6. Ce qui rend réellement citable

Les points qui reviennent dans les mesures indépendantes de 2026, et qui recoupent
ce que dit Google :

- **Le début de page est surexploité.** Les résumés IA puisent massivement dans les
  premiers paragraphes. L'introduction doit être **dense en réponse**, pas
  séduisante. C'est la justification de la réponse courte en tête.
- **Des sous-titres bien découpés** augmentent la probabilité d'être cité sur un
  sous-sujet, même sans posséder la réponse entière.
- **Le contenu « non banal »**, selon le mot de Google : un point de vue propre, une
  expérience vécue. L'exemple donné par Google oppose « 7 conseils pour un premier
  achat immobilier » (banal, sans valeur) à « Pourquoi nous avons renoncé à
  l'inspection et ce que ça nous a coûté » (vécu, unique).
- **La concordance entre sources** : les systèmes cherchent un accord entre
  plusieurs sources indépendantes avant de citer une marque avec assurance.
- **Les preuves** (chiffres, citations, références) augmentent la visibilité dans
  les IA de 30 à 40 %.
- **Chaque plateforme cite différemment** : ChatGPT penche vers l'encyclopédique
  (Wikipédia pèse près de la moitié de ses citations principales), les résumés de
  Google font une large place à la vidéo, Perplexity favorise ce qui est publié
  souvent, daté visiblement, structuré en réponses courtes.
- **Les images et vidéos de qualité** ouvrent des emplacements supplémentaires dans
  les réponses génératives, au-delà des liens.

## 7. Mesurer la visibilité dans les réponses IA

Google a ouvert un **rapport de performance « IA générative »** dans Search Console
le 3 juin 2026, déployé partout au 31 août 2026. Il sépare les fonctions
génératives des résultats classiques.

**Deux limites à connaître avant de promettre un suivi :**

1. Il donne les impressions, les pages, les pays, les appareils et les dates,
   **mais ni les clics, ni le taux de clic, ni les requêtes**.
2. **Il n'est pas accessible par l'API.** Le champ de type de l'API n'accepte
   toujours que les valeurs historiques. Donc aucun moteur automatique ne peut le
   lire : c'est un **relevé manuel**, à faire à la main et à dater.

Le complément : le relevé mensuel des citations d'IA, fait à la main sur un jeu
fixe de questions (voir `enquete-mots-cles.md`), qui dit si le site est cité.

## 8. Découverte et exploration des nouveaux articles

Ce que les mesures de 2026 établissent, et qui justifie une règle fixe du skill :

**Une page liée depuis une page à forte priorité fraîchement explorée hérite d'un
coup de pouce temporaire.** Si l'index du blog est prioritaire et que Google vient
de le parcourir, un article neuf lié depuis lui est exploré **dans l'heure**.
Attendre un jour et le lier depuis une page de moindre priorité peut repousser
l'exploration **d'une semaine**.

Corollaires :
- **Une page orpheline** (aucun lien interne) est très difficile à découvrir et à
  réexplorer, même présente au sitemap.
- **Le lien réciproque** (les anciens articles populaires pointant vers les
  nouveaux) compte autant que le lien descendant.
- Google réexplore pour capter les changements, **mais seulement s'il juge la
  visite rentable**. Un site qui change souvent et utilement est réexploré plus.

C'est exactement ce qu'a montré un site de l'auteur le 22 septembre 2026 : l'exploration
était retombée à moins d'une page par jour, treize articles publiés depuis le 17
n'avaient jamais été visités, et les seules pages que Google continuait de voir
étaient l'accueil et deux pages de service.

**D'où la règle 100 % systématique de la phase 1 : une section « derniers
articles » sur la page d'accueil, sur tous les sites, sans exception.**

## 9. Les robots : distinguer l'entraînement de la recherche

**Le point technique le plus souvent raté**, et il décide de l'éligibilité même à
être cité. Chaque éditeur fait tourner plusieurs robots qui n'ont rien à voir
entre eux, et qui se ressemblent dans les journaux du serveur.

| Robot | Ce qu'il fait | Effet de le bloquer |
|---|---|---|
| `Googlebot` | indexe pour la recherche **et** pour les réponses IA de Google | invisibilité totale |
| `Google-Extended` | jeton de contrôle : entraînement de Gemini/Vertex | **aucun** effet sur le classement ni sur les réponses IA de Search |
| `OAI-SearchBot` | indexe pour ChatGPT Search | plus de citation possible dans ChatGPT |
| `ChatGPT-User` | va chercher une page **quand un utilisateur la demande** | la page ne peut plus être lue à la demande |
| `GPTBot` | entraînement des modèles OpenAI | pas d'effet direct sur la citation en recherche |
| `Claude-SearchBot` | indexe pour que Claude cite des pages | plus de citation possible dans Claude |
| `Claude-User` | va chercher une page à l'initiative de l'utilisateur | idem |
| `ClaudeBot` | entraînement des modèles Anthropic | pas d'effet direct sur la citation en recherche |
| `PerplexityBot` | indexe pour Perplexity | plus de citation possible |
| `Perplexity-User` | vérification à la demande | idem |

**Les trois règles qui en découlent :**

1. **Ne jamais bloquer un robot de recherche ou de consultation à la demande.** Les
   estimations du secteur situent la perte entre 18 % et 34 % des citations sur le
   moteur concerné.
2. **Bloquer un robot d'entraînement est un arbitrage, pas une bonne pratique.**
   Les conseils courants recommandent de fermer `GPTBot` et `ClaudeBot` pour
   protéger la propriété intellectuelle. C'est défendable pour un éditeur qui vend
   son contenu. Ce ne l'est pas pour une marque qui veut que les modèles la
   connaissent. **Poser la question, ne pas trancher à la place du propriétaire.**
3. **Un robot non nommé suit la règle `User-agent: *`.** Ne jamais conclure qu'un
   agent absent du fichier est bloqué : si la règle générale autorise tout, il est
   autorisé. C'est le cas le plus fréquent. Nommer les agents explicitement reste une bonne pratique de lisibilité,
   pas une correction urgente.

**À vérifier aussi** : le pare-feu applicatif. Une règle de sécurité qui bloque les
plages d'adresses de ces robots produit exactement le même effet qu'un `Disallow`,
sans qu'aucun fichier ne le montre. Le seul moyen de le savoir est de **lire les
journaux d'accès du serveur** et de constater que ces agents passent vraiment.

## 10. Le rendu : ce que les robots d'IA voient réellement

Googlebot exécute le JavaScript dans un navigateur sans interface. **La plupart des
robots de recherche d'IA ne le font pas** : ils lisent le HTML brut envoyé par le
serveur.

Conséquence : un site bâti en application monopage, sans rendu côté serveur ni
pré-génération, présente aux assistants une page vide de contenu. Il peut être
parfaitement classé dans Google et totalement invisible dans les réponses IA.

**Contrôle à faire en phase 1**, et il tient en une commande :

```bash
curl -sL https://<domaine>/ | sed 's/<script[^>]*>.*<\/script>//g;s/<[^>]*>/ /g' \
  | tr -s ' \n' ' ' | wc -w
```

Quelques centaines de mots ou plus : le contenu est servi. Quelques dizaines : le
site dépend du JavaScript et le problème est prioritaire sur tout le reste.
**Cas fréquent chez les élèves** : un site construit en React avec Vite, sans rendu
serveur ni pré-génération, sert une page presque vide. Le corriger (pré-génération
des pages au moment de la construction, ou passage à un cadre qui rend côté
serveur) passe avant tout article.

## 11. Bing, la porte d'entrée de ChatGPT

ChatGPT Search et Copilot s'appuient sur l'index de Bing pour aller chercher des
pages. Les mesures du secteur situent autour de 87 % la part des citations de
ChatGPT provenant du haut de l'index Bing.

**Conséquence opérationnelle : Bing Webmaster Tools n'est pas facultatif.** Un site
mal exploré par Bing est invisible dans ChatGPT, quelles que soient ses
performances dans Google. Le vérifier fait partie de la phase 1.

**IndexNow** permet de signaler une adresse nouvelle ou modifiée aux moteurs
participants (Bing, Yandex, Seznam, Naver) et déclenche une réexploration en
quelques heures au lieu de quelques jours. Une clé publique à la racine du
domaine, un appel à chaque publication : c'est peu de travail pour un vrai gain.

**Google n'y participe pas** : pour lui, le sitemap et Search Console. Et
**l'API d'indexation de Google n'est pas une solution** : elle n'accepte
officiellement que les offres d'emploi et les événements en direct, répond « OK » à
n'importe quelle adresse sans rien promettre, et s'en servir pour un blog est hors
cadre. Les conseils qui la recommandent pour accélérer un blog ont tort.

Brancher IndexNow est une action optionnelle à inscrire dans le plan : une clé
dans le dossier public du site, et un appel après chaque publication. **Il ne
remplace rien côté Google**, qui ne le prend pas en charge.

## 12. Mesurer la visibilité générative : trois indicateurs

Les métriques classiques ne disent rien de la présence dans les réponses. Trois
indicateurs à ajouter, et aucun n'est fourni clé en main :

1. **Fréquence de citation** : sur un jeu de requêtes stratégiques figé, la part de
   celles où le site est cité comme source dans ChatGPT, Perplexity, Gemini, Claude
   et les résumés de Google. Se relève à la main, une fois par mois, toujours sur
   les mêmes questions.
2. **Part de voix conversationnelle** : sur le même jeu de requêtes, la présence
   relative face aux concurrents directs.
3. **Trafic venu des assistants** : isolable dans l'outil de mesure d'audience en
   filtrant les sites référents `chatgpt.com`, `perplexity.ai`, `claude.ai`. À
   suivre en **conversions**, pas en sessions : ce trafic est faible en volume et
   convertit environ neuf fois mieux que le trafic Google naturel.

**Le quatrième contrôle, et le plus fiable** : les journaux d'accès du site. Ils
disent lesquels de ces robots passent réellement, à quelle fréquence, et sur
quelles pages. Sur Vercel, ils se lisent dans l'onglet « Logs » du projet, en
filtrant sur le nom du robot (par exemple `OAI-SearchBot` ou `Claude-SearchBot`).
Leur durée de conservation dépend de l'offre Vercel : faire le relevé à date fixe.

## 13. Ce qu'il faut refuser dans les conseils GEO courants

Les guides du secteur mélangent du solide et du vendu. Quatre points à écarter
systématiquement, parce qu'ils contredisent la source primaire ou la mesure :

- **« Déployer un `llms.txt` est une étape clé. »** Non. Google déclare ne pas
  l'utiliser, et sur plus de 500 millions de visites de robots d'IA observées,
  408 le visaient. Il sert aux outils de développement et aux agents autonomes,
  pas à la visibilité. En garder un est sans risque ; le compter comme une action
  est une erreur.
- **« Utiliser l'API d'indexation de Google pour accélérer le blog. »** Hors cadre,
  voir le point 11.
- **« Le recouvrement entre le top 10 et les sources citées est tombé à 17-38 %,
  donc le SEO ne suffit plus. »** Le chiffre existe, mais il mesure la part des URL
  citées qui figurent au top 10. Une autre mesure, souvent citée dans le même
  souffle, dit que plus de 93 % des résumés IA contiennent **au moins une** source
  du top 10. Les deux sont compatibles et ne disent pas la même chose. La lecture
  juste : **être bien classé reste la condition d'entrée ; ce n'est plus la
  condition suffisante.**
- **« Bloquer les robots d'entraînement. »** C'est un arbitrage de propriété
  intellectuelle, pas une optimisation. Voir le point 9.

## Sources

- [Google : Optimiser son site pour les fonctions d'IA générative (15 mai 2026)](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide)
- [Google : Nouveau rapport de performance IA générative dans Search Console (juin 2026)](https://developers.google.com/search/blog/2026/06/gen-ai-performance-reports)
- [Search Engine Land : Google publie son guide d'optimisation pour l'IA générative](https://searchengineland.com/google-publishes-guide-on-optimizing-for-generative-ai-features-477671)
- [Search Engine Land : Déploiement mondial des rapports IA de Search Console](https://searchengineland.com/google-search-console-ai-performance-reports-and-search-generative-ai-control-rolling-out-globally-486269)
- [Search Engine Journal : Les résumés IA réduisent les clics organiques de 38 %](https://www.searchenginejournal.com/ai-overviews-cut-organic-clicks-38-field-study-finds/573145/)
- [Amsive : Mise à jour principale de mars 2026, gagnants et perdants](https://www.amsive.com/insights/seo/google-march-2026-core-update-winners-losers-analysis/)
- [Digital Applied : Abus de contenu à grande échelle, la répression de mars](https://www.digitalapplied.com/blog/scaled-content-abuse-google-march-update-ai-pages-decimated)
- [Digital Applied : Stratégie de maillage interne 2026 pour les grands sites](https://www.digitalapplied.com/blog/internal-linking-strategy-2026-large-site-architecture-guide)
- [SE Ranking via Passionfruit : llms.txt, la position de Google en 2026](https://www.getpassionfruit.com/blog/should-i-create-an-llms.txt-file-google-s-2026-guidance-explained)
- [Try Profound : Comment ChatGPT, les résumés Google et Perplexity choisissent leurs sources](https://www.tryprofound.com/blog/ai-platform-citation-patterns)
- [Aggarwal et al. : GEO: Generative Engine Optimization (arXiv 2311.09735, ACM SIGKDD 2024)](https://arxiv.org/abs/2311.09735)
- [Critique méthodologique de l'étude GEO](https://blckalpaca.at/en/knowledge-base/seo-geo/geo-generative-engine-optimization/the-princeton-geo-study-methodology-results-and-critique)
- [Référence des agents d'exploration d'IA en 2026](https://www.honeyb.ai/blog/ai-crawler-user-agents-reference-2026)
