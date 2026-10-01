# Modèle du fichier `SEO.md` à la racine du site

Document de référence du skill `seo-strategie`. Le skill recopie le bloc
ci-dessous à la racine du dépôt du site, sous le nom `SEO.md`, en remplaçant
chaque `<…>` par une valeur **chiffrée**. Aucune fourchette laissée ouverte,
aucun « selon le brief », aucun `<…>` restant.

Pourquoi ce fichier existe : les règles du skill ne sont lues que pendant la
session qui lance le skill. Une session ouverte le lendemain pour écrire un
article ne les voit pas, et rédige à sa façon (le cas réel : des articles
livrés à la moitié de la longueur demandée). `SEO.md` est importé par le
`CLAUDE.md` du site, donc chargé dans **toutes** les sessions Claude Code, sans
dépendre de la mémoire de personne.

---

```markdown
# SEO.md : règles de contenu de <domaine>

Écrit par le skill seo-strategie le <AAAA-MM-JJ>. Ces règles sont OBLIGATOIRES
pour tout texte publié sur ce site : article, page commerciale, réécriture.
Elles priment sur toute consigne générale. Un texte qui en viole une n'est pas
livré : il est corrigé d'abord. En cas de doute, demander, ne pas interpréter.

## Marché
- Pays et langue : <France, français>
- Objectif commercial : <la phrase de la phase 0>
- Qui publie, qui relit : <réponse de la phase 0>
- Régime de rédaction : <rédigé par Claude Code à la demande, relu avant publication>
- Plan en vigueur : docs/seo/plan-<AAAA-MM-JJ>.md

## Où vivent les textes
- Articles : <dossier et format, ex. content/blog/SLUG.md>
- Pages commerciales : <dossier et format>
- Plan du site : <adresse du sitemap, ex. https://<domaine>/sitemap.xml>
- Liste des adresses à faire indexer : docs/seo/a-indexer.json

## Longueurs (corps du texte, hors titres, FAQ et sources)
| Type de texte | Minimum | Maximum |
|---|---|---|
| <Guide de fond> | <2 000> mots | <3 500> mots |
| <Article pratique ou d'actualité> | <1 200> mots | <1 900> mots |
| Page commerciale | <600> mots | <1 200> mots |

- Compter AVANT de livrer, avec la porte de contrôle, jamais à l'estime, en
  reprenant les bornes de la ligne du tableau qui correspond au texte :
  `node ~/.claude/skills/seo-strategie/scripts/porte-article.mjs CHEMIN_DU_TEXTE --min MINIMUM --max MAXIMUM`
  (ajouter `--sans-reponse` pour une page commerciale sans réponse courte).
- Sous le minimum : compléter avec de la matière réelle (donnée, cas, tableau),
  jamais avec du remplissage. Si la matière manque, le dire et ne pas publier.
- Au-dessus du maximum : couper.

## Structure imposée de chaque article
1. Réponse courte de 40 à 70 mots en tête, sans lien.
2. Trois titres : complet 60-90 car., court 25-45 car., Google 50-65 car.
   (le titre Google contient les mots réellement tapés).
3. Méta description 120-158 caractères.
4. 6 à 10 sections titrées en question, plusieurs paragraphes chacune.
5. « Ce qu'il faut retenir » : 3 à 7 puces, après la première section.
6. Au moins un tableau.
7. FAQ de 4 à 6 questions, réponses autonomes de 2 à 4 phrases.
8. Sources : au moins 2 documents distincts, dont 1 page officielle précise.
9. Avertissement : <texte exact propre au site, ou « sans objet »>.
10. Date de publication, et date de mise à jour quand le texte est revu.
11. Relecteur : <nom et titre réels, jamais inventés>.
- 2 à 4 liens internes dans le corps, vers des pages qui existent vraiment.

## Interdits
- Aucun tiret long ni demi-cadratin dans la prose.
- Aucun chiffre, prix, délai, cas client ou témoignage inventé.
- Aucune promesse de résultat, aucun « garanti », aucun concurrent dénigré.
- Mots de vitrine proscrits : révolutionnaire, percée, miracle,
  transformateur, changement de donne, prouvé, achetez maintenant.
- Aucune page commerciale publiée sans feu vert écrit du propriétaire du site.
- <interdits propres au métier du site>

## Avant de déclarer un texte terminé
Passer la porte de contrôle, puis vérifier un par un et l'écrire dans le compte
rendu : nombre de mots mesuré, réponse courte (mots), date, nombre de sections,
tableau présent, FAQ (nombre), sources (nombre, dont officielle), liens internes
(nombre), aucun tiret long.
```

---

## Le bloc à ajouter au `CLAUDE.md` du site

À placer en tête du `CLAUDE.md` (le créer s'il n'existe pas), et à l'identique
dans `AGENTS.md` s'il existe :

```markdown
## Contenu SEO : règles obligatoires
Tout texte destiné au site (article, page commerciale, réécriture) respecte
INTÉGRALEMENT @SEO.md, longueurs comprises, mesurées par la porte de contrôle
avant livraison. Aucune exception sans accord écrit du propriétaire du site.
```

Le `@SEO.md` est une importation : Claude Code charge le fichier entier à chaque
session. Si le `CLAUDE.md` du site se contente d'importer `@AGENTS.md`, placer le
bloc dans `AGENTS.md` suffit : Claude Code suit les importations en cascade.
Un agent qui ne connaît pas cette syntaxe lit la phrase, qui lui dit d'ouvrir le
fichier.
