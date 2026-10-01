# Le format d'article de référence

Document de référence du skill `seo-strategie`. Il décrit **ce qu'un article doit
contenir**, sur n'importe quel site. Il réunit ce que plusieurs sites de l'auteur
du skill font de mieux, éprouvé en production. Ce n'est pas une charte de
rédaction pour un site donné : chaque site garde la sienne (son `SEO.md`), et ce
document dit ce qu'elle doit couvrir.

## Les dix pièces d'un article

### 1. La réponse courte : 40 à 70 mots, en tête

**La pièce la plus rentable, et la plus souvent absente.** Une réponse directe à
la question du titre, factuelle, sans lien, autonome. C'est ce passage que les
moteurs de réponse recopient : ChatGPT, Perplexity, les résumés de Google.

Elle manque sur la plupart des sites. L'ajouter est l'action à meilleur
rendement, et elle ne coûte qu'un champ de plus dans le gabarit d'article.

**Ce qui le prouve, chiffré en 2026** : les résumés IA puisent massivement dans les
premiers paragraphes d'une page, une marque citée dans un résumé obtient +120 % de
clics par impression, et le trafic venu des assistants convertit environ neuf fois
mieux que le trafic Google naturel. À l'inverse, un résumé IA qui se déclenche fait
perdre 38 % des clics organiques, et cette perte ne se rattrape pas. Pour un site
qui cherche des conversations commerciales, **être cité vaut plus qu'être classé**.

L'introduction doit donc être **dense en réponse**, pas séduisante.

### 2. Le titre, et les trois titres

Trois titres distincts, parce qu'ils s'adressent à trois lecteurs :

- **le titre complet** (60 à 90 caractères) : ce que lit le visiteur ;
- **le titre court** (25 à 45) : les cartes de liste et le fil d'Ariane ;
- **le titre pour Google** (50 à 65) : celui qui décide du clic.

Le titre pour Google **doit contenir les mots réellement tapés**. Un cas mesuré
sur un site de l'auteur : une page montrée 46 fois en 28 jours sur une recherche « X clé en main »,
position 24, **zéro clic**, et le titre ne contenait pas ces mots.

Corollaire : un terme que le Keyword Planner ne mesure pas est un pari. Il se pose
avec une date de contrôle et un repli écrit d'avance.

### 3. La méta description : 120 à 158 caractères

Une phrase complète, sans guillemets. Elle vend le clic, elle ne résume pas.

### 4. Le sommaire et les sections

6 à 10 sections, **titrées en forme de question**, chacune autonome et
compréhensible hors contexte. C'est ce qui rend un passage citable isolément par
une IA, et ce qui permet à Google d'en extraire un extrait.

Chaque section porte plusieurs paragraphes. Une section d'un paragraphe est un
titre déguisé.

### 5. Ce qu'il faut retenir : 3 à 7 puces

Placé après la première section, pas à la fin. Un lecteur qui part à 20 % doit
déjà avoir l'essentiel.

### 6. Au moins un tableau

Comparaison, « situation → action », calendrier, ou barème. Un tableau est ce qui
se lit le plus vite et ce qui se cite le mieux. Même nombre de colonnes partout,
sinon la publication échoue.

### 7. La FAQ : 4 à 6 questions

Formulées **comme un lecteur les taperait**, pas comme un rédacteur les poserait.
Réponses complètes en 2 à 4 phrases, **autonomes**, sans renvoi à l'article.

Elle sert deux fois : elle produit le balisage `FAQPage`, et elle capte les
variantes de la requête principale sans créer un article par variante.

**Ne jamais ajouter une question pour atteindre un quota.** Une FAQ de remplissage
se voit, et elle dilue le balisage.

### 8. Les sources : 2 minimum, 5 pour un sujet technique

Au moins **deux documents distincts**, et **au moins une page officielle précise**.
La page d'accueil d'une institution ne prouve rien : citer la page ou le texte.

Ne jamais inventer une adresse. Ne jamais compléter une référence légale de
mémoire. Vérifier les dates d'entrée en vigueur, et distinguer ce qui est en
vigueur, ce qui le sera, et ce qui reste un projet.

### 9. L'avertissement

Obligatoire sur tout sujet réglementé ou de santé, en avant-dernière position.
Il dit ce que l'entreprise est et n'est pas, à quelle date l'article décrit l'état
du droit, et ce qu'il ne remplace pas.

Deux exemples réels : « Nous sommes un cabinet de conseil, nous ne sommes pas un
organisme de formation et nous ne sommes pas certifiés. » Ou, sur un sujet de
santé : statut réglementaire du produit, recommandation de consulter un
professionnel, distinction entre recherche animale et preuve chez l'humain.

### 10. Le relecteur

Sur un site tenu par une seule personne, le relecteur est cette personne : son
nom et son titre réels, écrits une fois dans `SEO.md`. Si la relecture a lieu
**après** la publication, le dire tel quel.

La règle : **le nom du relecteur vient de `SEO.md`, jamais d'un nom que le
rédacteur (humain ou IA) aurait produit.** Aucune date
de relecture individuelle inventée dans les données structurées.

## La règle qui prime sur toutes les autres : ne pas écrire du banal

Google, dans son guide officiel de mai 2026, oppose deux types de contenu et dit
lequel gagne. Le contenu **banal** est celui qui repose sur des connaissances
communes, qui pourrait venir de n'importe qui, et qu'une IA recomposerait sans
peine. Le contenu **non banal** apporte un avis d'expert ou une expérience vécue
qui dépasse ce que tout le monde sait déjà.

L'exemple est de Google : « 7 conseils pour un premier achat immobilier » est
banal ; « Pourquoi nous avons renoncé à l'inspection et ce que ça nous a coûté »
ne l'est pas.

**Ce que ça impose à un article écrit automatiquement.** Un texte produit par un
modèle, sans matière propre, est par construction du contenu banal. Les trois
façons d'y échapper, et il en faut au moins une par article :

1. **Une donnée qu'on est seul à avoir** : un chiffre relevé, un délai constaté,
   un cas traité, un refus essuyé, un montant réel de devis.
2. **Une lecture assumée** : « à notre lecture », « nous anticipons que », quand le
   texte tranche une ambiguïté que les autres contournent.
3. **Une mise en ordre qui n'existe pas ailleurs** : un tableau « situation →
   action », une frise de délais, un barème, qui rend utilisable ce qui est
   éparpillé dans cinq textes officiels.

Un article qui n'a aucun des trois ne devrait pas être publié. Il ajoute une page
au compteur et rien à personne, ce qui est exactement ce que la règle sur le
contenu produit en masse sanctionne.

**Et la contrepartie mesurée** : les sites publiant plus de mille articles non
relus ont perdu 40 à 90 % de leur trafic ; ceux publiant 50 à 100 articles relus
par un humain en ont gagné 30 à 80 %. Moins d'articles, mieux faits, gagne.

## Ce qui fait citer un texte : ce qui est mesuré, et ce qui ne l'est pas

La seule étude contrôlée sur le sujet est *GEO: Generative Engine Optimization*
(Aggarwal, Murahari et coauteurs, Princeton et IIT Delhi, publiée à ACM SIGKDD
2024, préprint arXiv:2311.09735). Elle a construit un banc d'essai de 10 000
requêtes et testé des transformations de contenu.

**Ce qu'elle établit solidement**, et qui a été retrouvé depuis par des mesures
indépendantes sur les moteurs réels :

| Transformation | Effet | Ce qu'il faut en faire |
|---|---|---|
| **Ajouter des statistiques** | le gain le plus fort | au moins une donnée chiffrée vérifiable tous les 100 mots |
| **Citer ses sources dans le texte** | le gain le plus fort pour une page moyennement classée | ancrer chaque affirmation sur une référence précise |
| **Citer un expert nommé** | gain net sur la perception du modèle | inclure une déclaration attribuable |
| **Bourrer des mots-clés** | **effet négatif** | proscrire, c'est lu comme un signal de mauvaise qualité |
| Style fluide **et** dense en données | dépasse chaque méthode prise isolément | les deux ensemble, pas l'un ou l'autre |

**Ce qu'elle n'établit pas, et qu'il ne faut pas répéter tel quel.** Les
pourcentages précis qui circulent (« +41 % », « +115,1 % ») sont des mesures de
laboratoire obtenues dans un cadre à somme nulle avec cinq sources en concurrence,
ce qui amplifie mécaniquement les gains relatifs. Les modèles testés datent de
2023-2024, l'évaluation portait sur l'anglais, et les optimisations étaient
appliquées par un modèle, pas par un rédacteur. Les auteurs listent eux-mêmes ces
limites.

**La bonne façon de s'en servir** : les directions sont fiables et convergentes
(les données chiffrées aident, les sources aident, les citations d'experts aident,
le bourrage nuit). Les chiffres exacts sont des ordres de grandeur, pas des
promesses. Ne jamais construire un plan sur « +115 % ».

### Les deux règles d'écriture qui en découlent

**1. La réponse avant tout le reste.** La réponse exacte à la question du titre se
place dans les cent premiers mots. Les moteurs génératifs découpent les pages et
puisent massivement au début ; une réponse enterrée au milieu d'un article est une
réponse que personne ne cite. C'est la justification de la réponse courte de 40 à
70 mots, et elle vaut pour chaque section : **chaque sous-titre doit être suivi de
sa réponse, pas d'une mise en contexte.**

**2. Une donnée vérifiable tous les cent mots.** Un chiffre, une date précise, un
montant, un délai constaté, une entité nommée. C'est la mesure la plus simple pour
savoir si un article est du contenu banal ou non : un texte qui n'a aucune donnée
à offrir sur cent mots n'apporte rien que le modèle ne sache déjà.

**Garde-fou, qui prime sur les deux règles.** Aucun chiffre inventé. Ces règles
disent d'aller chercher des données, pas d'en fabriquer. Un article sur lequel on
n'a pas de données réelles n'est pas un article à densifier : c'est un article à ne
pas écrire, ou un sujet à traiter autrement.

## Le bloc de données structurées

Deux points mesurés convergent : une page qui associe un balisage de FAQ à des
citations dans le texte pèse plus lourd dans la sélection de ChatGPT, et une page
portant trois types de schémas ou plus a une probabilité de citation sensiblement
supérieure. Les gains rapportés sont de l'ordre de quelques dizaines de pour cent,
à prendre comme des ordres de grandeur.

**Mais**, et c'est Google qui le dit, aucun balisage n'est *requis* pour les
réponses IA. Les données structurées se justifient pour les résultats enrichis de
la recherche classique ; le gain côté IA est un bonus, pas le motif.

La forme recommandée est un bloc unique en JSON-LD, regroupant les entités dans un
graphe (`@graph`) où elles se référencent mutuellement plutôt que de coexister
sans lien :

- **`Organization`** : identité de la marque, logo, et surtout `sameAs` vers ses
  profils vérifiables ailleurs sur le web. C'est ce qui raccroche le site à une
  entité connue plutôt qu'à un domaine anonyme.
- **`Article`** (ou `BlogPosting`) : auteur, `datePublished` et surtout
  **`dateModified`**, qui est le signal de fraîcheur que les modèles regardent.
  Une date de modification sincère compte ; une date avancée artificiellement
  chaque jour est un signal de mauvaise foi.
- **`FAQPage`** : les paires question-réponse, extractibles telles quelles.
- **`BreadcrumbList`** : la place de la page dans l'arborescence.

Les entités doivent porter des identifiants (`@id`) et se citer entre elles :
l'article désigne son éditeur, la FAQ appartient à la page. Un empilement de
schémas indépendants n'apporte pas la même chose qu'un graphe cohérent.

## Ce que le texte ne fait jamais

- **Pas de tiret long ni de tiret demi-cadratin dans la prose.** Beaucoup de
  lecteurs y voient désormais la signature d'un texte écrit par une IA. Une
  virgule, des parenthèses, deux points, ou deux phrases. Le trait d'union normal
  dans un mot composé reste normal.
- **Pas de chiffre inventé** : aucune statistique, aucun prix, aucun délai, aucun
  taux qui ne figure pas dans le brief ou les extraits joints. En cas de doute,
  formuler sans chiffre.
- **Pas de cas client, de résultat ou de témoignage inventé.** Un exemple fictif
  est présenté explicitement comme tel.
- **Pas de promesse de résultat**, pas de « garanti », pas de dénigrement d'un
  concurrent nommé.
- **Pas de mots de vitrine** : révolutionnaire, percée, miracle, transformateur,
  changement de donne, prouvé, sans effet secondaire, achetez maintenant.
- **Pas d'interprétation présentée comme une règle.** « À notre lecture… » quand
  c'en est une.

## Le balisage attendu

| Balise | Où | À vérifier |
|---|---|---|
| `BlogPosting` ou `Article` | chaque article | `datePublished` et `dateModified` sincères |
| `FAQPage` + `Question`/`Answer` | la FAQ | mêmes questions que celles affichées |
| `BreadcrumbList` | le fil d'Ariane | cohérent avec l'adresse de la page |
| `Organization` et `Person` (auteur) | commun au site | `sameAs` vers des profils réels |
| `hreflang` réciproques + `x-default` | chaque page traduite (site multilingue) | une balise par langue, dans les deux sens |

**À savoir avant d'en faire un levier** : Google déclare qu'**aucun balisage
particulier n'est requis** pour les réponses génératives, et qu'il n'existe pas de
schéma dédié. Les données structurées restent utiles pour les résultats enrichis
de la recherche classique : c'est à ce titre qu'on les garde, pas comme un moyen
d'être cité par une IA.

**Vérification à faire :** les `hreflang` doivent être **réciproques**. Une page
qui pointe vers ses onze alternatives sans que celles-ci pointent vers elle est
ignorée par Google.

## Les liens internes

2 à 4 liens dans le corps, **jamais dans la réponse courte**, ancre naturelle.
Ils vont vers les pages qui portent l'offre, et vers les articles voisins.

Une leçon coûteuse, relevée sur un site de l'auteur le 22 septembre 2026 : quand Google ne revisite plus
qu'une ou deux pages du site par jour, un article que rien ne lie depuis ces
pages-là n'est jamais découvert. **Lier les derniers articles depuis la page que
Google visite vraiment** (en général l'accueil) est ce qui les fait explorer.

## Longueurs

| Type | Mots | Remarque |
|---|---|---|
| Guide de fond, sujet technique | 2 000 à 3 500 | profondeur maximale |
| Article pratique, réglementaire ou d'actualité | 1 200 à 1 900 | une question, une réponse complète |
| Chinois, japonais, coréen | compter en **caractères**, ~2× le nombre de mots | sinon l'article sort deux fois trop court |
| Arabe | compter en caractères | idem |

La longueur vient du brief, jamais d'un quota général. **Ne jamais allonger un
texte pour atteindre un nombre de mots** : c'est la première cause de FAQ et de
sections de remplissage.

## Réécrire un article existant plutôt qu'en créer un

Quand le croisement avec Search Console dit « renforcer » (une page entre la 4ᵉ
et la 20ᵉ place), la bonne action est presque
toujours de **réécrire la page existante en place**, pas d'en créer une nouvelle
qui la concurrencera.

Ce que la réécriture doit préserver :

- **la même adresse** et le même slug ;
- **la date de publication d'origine** conservée ;
- une **date de mise à jour** tamponnée ;
- **toutes les traductions refaites**, sinon les autres langues disent encore
  autre chose ;
- les traductions **écrasées en place, jamais supprimées d'abord** : une langue
  dont la traduction échoue garde son ancienne page en ligne plutôt qu'un 404 sur
  une adresse indexée ;
- **le diagnostic chiffré passé tel quel au rédacteur** : « clics 16 → 9 (-44 %),
  position 8,4 → 14,1, verdict : perdu ».

Sur un site d'élève, c'est Claude Code qui réécrit le fichier existant dans le
dépôt, en passant ensuite la même porte de contrôle qu'un article neuf.

## Les langues

Deux modèles coexistent, et le choix se fait par site, pas par principe.

**Rédaction native par langue** : chaque langue est écrite de zéro. Le texte
polonais est écrit en polonais. Coût multiplié par le nombre de langues. Une
langue qui échoue est réessayée une fois et ne prive jamais les autres.

**Traduction depuis une langue source** : moins cher, et le système
ne retraduit jamais ce qui existe déjà, ce qui fait qu'ajouter une langue se
rattrape progressivement au lieu d'un lot énorme.

Dans les deux cas, trois règles :

1. **La liste des langues a une seule source.** Le cas réel : sur trois sites, la
   liste existait en trois copies, et ajouter une langue à l'une ne la faisait pas
   traduire. Personne ne l'a vu parce que les trois listes coïncidaient par hasard.
2. **Aucune commande ne doit avoir sa propre liste par défaut.** La liste est
   toujours passée explicitement.
3. **Un article qu'un site refuse de traduire doit pouvoir être déclaré.** Sans
   ça, il revient dans chaque passe de traduction sans jamais aboutir. Le cas réel : un article sur le CPF, dispositif français
   que les trois autres marchés du site ignorent.
