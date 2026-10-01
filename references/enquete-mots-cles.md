# Mesurer la demande avant d'écrire

Document de référence du skill `seo-strategie`, phase 2.

## Pourquoi cette phase existe

Search Console ne connaît que les recherches sur lesquelles le site **apparaît
déjà**. Il est donc structurellement aveugle à ce que le site ne couvre pas, et
sur un site neuf il ne dit rien du tout. Cette phase est le seul endroit de la
chaîne où l'on regarde la demande **en dehors** de ce qu'on possède.

Le cas qui a établi la règle, relevé le 22 septembre 2026 sur l'un des sites de
l'auteur du skill :

| Gisement | Volume/mois | Difficulté organique | Ce que le site en faisait |
|---|---|---|---|
| Un document annuel obligatoire du métier | 2 730 (3 600 au printemps) | 10 à 13 | rien |
| Intentions d'achat (« accompagnement », « tarif », « prix ») | 2 340 | 0 à 18 | **aucune page** |
| Une démarche administrative de base | 3 250 | 0 à 12 | 3 articles |
| Une série de 33 articles très ciblés | ~850 au total, 10 à 40 chacun | non mesurée | **toutes les publications** |

La série visait le bon public, mais elle occupait 100 % des créneaux de
publication pendant que les trois premiers gisements restaient vides. Il a fallu
une mesure ponctuelle pour s'en apercevoir.

## L'accès : ton compte, ton ordinateur

Les identifiants DataForSEO de l'élève vivent dans le fichier `.env.local` à la
racine du projet :

```
DATAFORSEO_LOGIN=...
DATAFORSEO_PASSWORD=...
```

Ce sont le login et le **mot de passe API** affichés dans l'onglet « API Access »
du tableau de bord DataForSEO.

Trois vérifications avant le premier appel, sans jamais afficher les valeurs :

```bash
test -f .env.local && echo "fichier présent"
grep -cE '^DATAFORSEO_LOGIN=.+' .env.local ; grep -cE '^DATAFORSEO_PASSWORD=.+' .env.local
git check-ignore -q .env.local && echo "ignoré par git : bien" || echo "ALERTE : .env.local n'est pas ignoré par git"
```

**Ne jamais lire `.env.local` en entier, ne jamais en afficher le contenu, ne
jamais copier un identifiant dans un fichier suivi par git.** Si `.env.local`
n'est pas ignoré, l'ajouter au `.gitignore` avant toute autre chose, et vérifier
avec `git log --all -- .env.local` qu'il n'a jamais été envoyé. S'il l'a été :
le dire à l'élève, qui régénère son mot de passe API dans « API Access ».

La commande demande Node 20.6 ou plus récent (`node --version`), pour l'option
`--env-file`.

```bash
# 1. Essai à blanc : gratuit, n'appelle rien
node --env-file=.env.local ~/.claude/skills/seo-strategie/scripts/mots-cles.cjs \
  --config docs/seo/graines.json --dry-run

# 2. Le vrai relevé, après accord de l'élève
node --env-file=.env.local ~/.claude/skills/seo-strategie/scripts/mots-cles.cjs \
  --config docs/seo/graines.json --sortie docs/seo/snapshots/$(date +%F)-mots-cles.json
```

Le script porte trois protections dont il ne faut pas se passer :

- l'**essai à blanc** affiche les graines, le marché, le nombre d'appels prévus et
  si les identifiants sont détectés, sans rien dépenser ;
- un **nombre d'appels borné** : dix graines au plus, donc quatre appels
  d'expansion au plus, plus un appel de difficulté par paquet de mille mots ;
- un **refus de payer deux fois** : avec `--sortie`, il refuse d'écraser un relevé
  existant (même jour, déjà payé) sauf si `--force` est passé, et n'écrit le
  fichier qu'en cas de succès.

DataForSEO facture à la requête, sans abonnement : c'est ce qui rend la mesure
accessible à un site seul. Le prix à payer est de devoir poser soi-même les
garde-fous, ce que fait le script.

## Les trois mesures, et la confusion qui coûte cher

| Champ | Ce que ça mesure | Ce que ça ne mesure pas |
|---|---|---|
| `volume_mensuel` | recherches Google par mois, sur le marché demandé | la valeur commerciale |
| `concurrence_pub` | 0-100, la pression des **annonceurs** | **la difficulté en référencement naturel** |
| `cpc` | ce que les annonceurs paient le clic | rien sur le naturel, mais un bon indice d'intention d'achat |
| `difficulte_organique` | 0-100, plus bas = plus facile | `null` signifie **non mesuré**, jamais « facile » |
| `historique` | 12 mois de volumes | |

**La confusion à ne jamais commettre** : `concurrence_pub` élevé ne veut pas dire
difficile à référencer. Un mot cher en publicité est souvent facile en naturel,
parce que les annonceurs se battent là où il y a de l'argent, pas là où il y a des
sites bien construits. Sur le site de l'auteur, une recherche « accompagnement »
à 590 recherches par mois et plus de 10 € le clic avait une difficulté organique
quasi nulle.

**L'historique 12 mois n'est pas décoratif.** Il révèle deux choses invisibles
dans la moyenne : la saisonnalité (un sujet qui passe de 2 730 à 3 600 au
printemps) et les sujets qui montent (une recherche passée de 320 à 720 en un an).
Un sujet saisonnier se publie **avant** sa saison.

## Les graines, pas les mots-clés

Partir de 5 à 8 graines qui sont les **portes d'entrée du métier**, puis demander
les dérivés à Google plutôt que de les deviner. Deviner enferme la mesure dans ce
qu'on croit déjà savoir, ce qui est précisément le biais qu'on essaie de corriger.

Le fichier `docs/seo/graines.json`, rangé dans le dépôt pour que la mesure soit
refaite à l'identique au trimestre suivant :

```json
{
  "graines": ["yoga en ligne", "cours de yoga débutant", "yoga prénatal",
              "yoga pour le mal de dos", "professeur de yoga à domicile"],
  "pays": 2250,
  "langue": "fr"
}
```

Codes de marché : France 2250, Belgique 2056, Suisse 2756, Canada 2124,
Luxembourg 2442, Maroc 2504, Tunisie 2788, Sénégal 2686, États-Unis 2840,
Royaume-Uni 2826, Allemagne 2276, Espagne 2724, Italie 2380. Un marché par
fichier de graines et par relevé : `graines-be.json`, `graines-ch.json`...

Deux détails de méthode qui changent le résultat, déjà dans le script :

- **un appel par paquet de 3 graines** : l'API mélange les dérivés d'un même appel,
  et un gros paquet rend impossible de savoir d'où vient une idée ;
- **la difficulté se demande par paquets de 1 000 mots au maximum**, dans un second
  appel, sur les mots retenus seulement.

## Les quatre portes de filtrage

Une expansion brute est majoritairement du bruit. Sans ces filtres, le relevé est
inexploitable.

1. **Vocabulaire** : le mot appartient-il au métier du site ? Écrire la liste des
   mots du métier une fois, et filtrer avec elle plutôt que de juger au cas par cas.
2. **Public** : un gros volume peut viser un autre métier. Un « calculateur de
   peptides » pour chimistes de synthèse porte de gros volumes et n'achètera
   jamais une application de dosage destinée au grand public. Ces mots domineraient
   le classement et fausseraient tout le plan.
3. **Marque** : le nom d'un concurrent n'est pas une opportunité.
4. **Recoupement Search Console** : les mots sur lesquels le site se positionne
   déjà sortent du gap et sont rapportés à part, **avec leur position**, pour ne
   jamais proposer de construire ce qu'on possède.

## Concurrents et gap (optionnel)

`scripts/concurrents.cjs` répond, pour un marché :

- qui sont les vrais concurrents dans Google sur les mots-clés du relevé, découverts
  automatiquement (ou imposés par l'élève) ;
- sur quoi ils se classent et le site non, avec leur position et leur page.

Il relit le relevé de la phase 2a pour reprendre **le même pays et la même
langue** : les deux mesures portent toujours sur le même marché.

```bash
# docs/seo/concurrents.json
# {"site":"mon-site.fr","releve":"docs/seo/snapshots/AAAA-MM-JJ-mots-cles.json",
#  "mots_cles_max":50,"concurrents_max":3,"exclure":[]}

node --env-file=.env.local ~/.claude/skills/seo-strategie/scripts/concurrents.cjs \
  --config docs/seo/concurrents.json --dry-run
node --env-file=.env.local ~/.claude/skills/seo-strategie/scripts/concurrents.cjs \
  --config docs/seo/concurrents.json --sortie docs/seo/snapshots/$(date +%F)-concurrents.json
```

Nombre d'appels borné : un pour les concurrents, un par concurrent retenu, six au
plus. **Toujours l'essai à blanc d'abord.** Les géants généralistes (Wikipédia,
YouTube, Amazon, réseaux sociaux) sont exclus d'office : ils sortent partout et ne
sont pas des concurrents. Ajouter à `exclure` les annuaires et comparateurs qui ne
vendent pas la même chose.

Sur un site neuf, l'écart est simplement « tout ce sur quoi le concurrent sort ».
Il reste utile : il montre ce qui marche déjà chez un voisin du même métier.

**Sans ce script**, la démarche se fait à la main : taper les 5 recherches
principales dans Google en navigation privée, noter les 3 domaines qui reviennent
le plus, et les comparer au site page par page. Moins complet, mais gratuit.

## Visibilité dans les réponses d'IA (optionnel, relevé manuel)

Deux états à ne jamais confondre :

- **lu** : l'IA a tiré la page dans ses résultats ;
- **cité** : l'IA a **nommé le site comme source** dans sa réponse.

*Lu mais jamais cité* est réparable : le contenu est trouvé, il ne convainc pas.
*Jamais lu* est un problème plus précoce et plus grave (robots bloqués, contenu
servi en JavaScript, site absent de Bing).

Le relevé se fait à la main, et c'est suffisant pour un site seul : fixer **10
questions** qu'un client poserait vraiment, les poser une fois par mois à ChatGPT,
Perplexity, Gemini et Claude avec la recherche web activée, et noter pour chacune
si le site est cité et qui l'est à sa place. Ranger le tableau daté dans
`docs/seo/snapshots/AAAA-MM-JJ-citations-ia.md`. Toujours les mêmes questions,
sinon deux relevés ne se comparent pas.

## Ce qu'il faut ranger, et où

Un relevé n'a de valeur que s'il est comparable au suivant.

```
docs/seo/graines.json                               les graines, versionnées
docs/seo/snapshots/AAAA-MM-JJ-mots-cles.json        volumes + difficulté
docs/seo/snapshots/AAAA-MM-JJ-concurrents.json      gap (optionnel)
docs/seo/snapshots/AAAA-MM-JJ-citations-ia.md       cité ou non (optionnel)
docs/seo/snapshots/AAAA-MM-JJ-search-console/       export Search Console
```

Chaque fichier porte sa date de relevé, son marché, sa langue et ses graines. Un
relevé sans son marché n'est pas interprétable six semaines plus tard.

**Rythme** : à l'ouverture du site, puis une fois par trimestre. Plus souvent
n'apporte rien (les volumes bougent à l'échelle du mois) et coûte des appels.
