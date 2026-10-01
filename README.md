# seo-strategie, édition élève

*Un skill Claude Code de La méthode Skilzy.*

## Ton site est en ligne. Maintenant, il faut qu'on le trouve.

Un site que personne ne trouve, c'est une boutique sans vitrine. Tu peux écrire
des dizaines d'articles et ne jamais voir un visiteur arriver de Google, parce
qu'ils répondent à des questions que personne ne pose.

**Avec ce skill, tu sais avant d'écrire une seule ligne où sont tes clients, ce
qu'ils tapent, et où la place est libre.**

Tu lances une commande dans Claude Code. Il te pose quatre questions. Puis il
mesure la demande réelle sur ton marché, pays par pays, regarde ce que tes
concurrents occupent, repère les recherches d'achat qui n'ont aucune page chez
toi, et te rend un plan daté : quoi écrire, dans quel ordre, et quand vérifier
que ça a marché.

Une preuve, relevée sur l'un des sites de l'auteur le 22 septembre 2026 :
2 340 recherches mensuelles de gens prêts à acheter, une concurrence quasi
nulle, et **aucune page pour les accueillir**. Personne ne l'avait vu. C'est
exactement ce que ce skill est fait pour trouver chez toi.

## Puis ton site se met au travail

Une fois le plan validé par toi, Claude Code passe à l'action, dans ton projet :

- il écrit les **règles de contenu de ton site**, que toutes tes futures sessions
  respecteront, même dans trois mois ;
- il rédige tes **pages commerciales** (offre, prix, comparatif), et elles
  attendent ton feu vert avant de partir ;
- il rédige tes **articles**, nourris de ce que toi seul sais sur ton métier ;
- chaque texte passe une **porte de contrôle** avant que tu le lises : longueur,
  réponse claire dès les premières lignes, date. Un texte qui ne passe pas est
  corrigé, pas montré ;
- il **publie** quand tu dis oui : GitHub, puis Vercel, et ta page est en ligne ;
- et chaque matin, **ton mail te dit quelles nouvelles pages faire découvrir à
  Google**. Les jours où il n'y a rien à faire indexer, cette ligne disparaît, et ton mail du matin arrive quand même.

Ce que des agences facturent, à ton nom, dans ton projet.

## Ce qu'il te faut

Tu as déjà presque tout si tu as suivi La méthode Skilzy :

- ton projet ouvert dans **VS Code**, avec **Claude Code** ;
- ton site **mis en ligne par Vercel** depuis **GitHub** ;
- ta **tâche quotidienne** qui t'envoie un mail chaque matin (Resend) ;
- **Google Search Console** vérifiée sur ton site ;
- **Node 20.6 ou plus récent** (Claude Code te le vérifie à l'installation).

La seule nouveauté : **un compte DataForSEO**, l'outil qui mesure la demande.

## Ce que ça coûte

DataForSEO se paie à l'usage, sans abonnement : tu recharges ton compte, et
chaque relevé coûte de quelques centimes à quelques euros, selon sa taille. Le skill fait toujours un **essai à blanc
gratuit** avant de dépenser, te demande ton accord avant chaque relevé payant, et
refuse de payer deux fois le même relevé dans la journée. Un relevé par trimestre
suffit.

Le montant minimum de recharge est indiqué sur la page des tarifs de DataForSEO :
regarde-le avant de créer ton compte.

## Installer en trois gestes

**1. Crée ton compte DataForSEO** sur dataforseo.com, et recharge-le.

**2. Range tes identifiants dans ton projet.** Dans ton espace DataForSEO, ouvre
l'onglet « API Access » : tu y trouves ton login et ton mot de passe API (ce
n'est pas forcément celui qui te sert à te connecter au site). Dans VS Code,
ouvre le fichier `.env.local` à la racine de ton projet (crée-le s'il n'existe
pas) et ajoute ces deux lignes, avec tes valeurs :

```
DATAFORSEO_LOGIN=ton-login
DATAFORSEO_PASSWORD=ton-mot-de-passe-api
```

Ne les colle jamais dans la conversation avec Claude Code : elles restent dans ce
fichier, sur ton ordinateur. Ce fichier ne part jamais sur GitHub, et le skill le
vérifie avant le premier relevé.

**3. Demande à Claude Code d'installer le skill.** Copie cette phrase dans
Claude Code, en remplaçant le chemin par celui du dossier que tu as téléchargé :

> Installe le skill qui se trouve dans le dossier CHEMIN-DU-DOSSIER : copie son
> contenu dans ~/.claude/skills/seo-strategie (sans le README ni le dossier .git),
> rends les scripts exécutables, vérifie que ma version de Node est au moins la
> 20.6, puis confirme-moi que le skill est bien en place.

Si la commande `/seo-strategie` n'apparaît pas tout de suite, ferme la
conversation Claude Code et ouvres-en une nouvelle.

## Lancer

Ouvre ton projet dans VS Code, ouvre Claude Code, et tape :

```
/seo-strategie
```

Réponds aux quatre questions. Le reste vient de lui-même, et rien n'est publié
sans ton accord.

## Ce qui se passe, en deux temps

**Temps 1, l'enquête.** Claude Code regarde ton site comme le voient Google et
les assistants d'IA, mesure la demande, et te rend un plan lisible sans aucune
connaissance technique. Rien n'est mis en ligne.

**Puis tu valides cinq choses** : les sujets, le rythme de publication, qui
relit, les pages commerciales, et ton mail du matin. Sans ta validation, le skill
s'arrête au plan. Et c'est très bien : un plan, c'est déjà savoir où aller.

**Temps 2, la mise en service.** Ton site se prépare à recevoir des articles, les
textes s'écrivent, passent la porte de contrôle, tu relis, et ils partent en
ligne.

## Ce que le skill ne fera jamais sans toi

- publier une page qui parle de tes prix, délais ou garanties ;
- publier un article que tu n'as pas relu (sauf si tu choisis un jour un autre
  rythme, en connaissant le risque) ;
- supprimer ou fusionner une page déjà en ligne ;
- toucher à tes réglages Vercel, à ta base Supabase ou à Search Console ;
- afficher ou envoyer tes identifiants DataForSEO.

Tu restes le patron. Lui fait le travail de fond.

## Ce que contient le dossier

- `SKILL.md` : la méthode que suit Claude Code, phase par phase.
- `references/` : les règles détaillées (Google en 2026, format d'article,
  mesure de la demande, modèle des règles de contenu, mise en service).
- `scripts/` : l'inventaire de ton site, la mesure des mots-clés, l'étude des
  concurrents (optionnelle), et la porte de contrôle des textes.

Le jour où ta première visite venue de Google apparaît, tu ne l'oublies pas.
Lance `/seo-strategie`, et va la chercher.
