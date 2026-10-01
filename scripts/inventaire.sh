#!/bin/bash
# Inventaire d'un site : phase 1 du skill seo-strategie (édition élève).
#   bash ~/.claude/skills/seo-strategie/scripts/inventaire.sh mon-site.fr
#
# Lecture seule, aucune authentification, rien n'est écrit sur le site.
# Fait ce qu'un comptage naïf rate : il déplie les index de sitemaps, et il
# trouve les pages de contenu SANS présumer du chemin choisi par le site
# (/blog/, /articles/, /guides/, /reviews/... peu importe).
# Compatible macOS, Linux et Git Bash sous Windows : n'utilise ni `timeout`
# (absent de macOS) ni d'option propre à GNU awk.
set -uo pipefail
S="${1:?usage: inventaire.sh <domaine sans https>}"
T=$(mktemp -d); trap 'rm -rf "$T"' EXIT
get() { curl -sL --max-time 25 -A "Mozilla/5.0 (compatible; audit)" "$1" 2>/dev/null; }

echo "======== $S ========"

# 1. Sitemaps : déplier l'index, compter les vraies pages
IDX=$(get "https://$S/sitemap.xml")
if [ -z "$IDX" ]; then echo "✗ sitemap.xml introuvable"; SMS=""; else
  if echo "$IDX" | grep -q sitemapindex; then
    SMS=$(echo "$IDX" | grep -o '<loc>[^<]*' | sed 's/<loc>//')
    echo "sitemap : index de $(echo "$SMS" | grep -c .) sitemaps"
  else
    SMS="https://$S/sitemap.xml"; echo "sitemap : liste simple"
  fi
fi
: > "$T/urls"
for sm in $SMS; do get "$sm" | grep -o '<loc>[^<]*' | sed 's/<loc>//' >> "$T/urls"; done
sort -u "$T/urls" -o "$T/urls"
echo "pages déclarées : $(grep -c . "$T/urls")"

# Pages de contenu : au moins deux segments, hors pagination et catégories.
sed "s|https://www.$S||;s|https://$S||" "$T/urls" \
  | grep -E '^/([a-z]{2}(-[a-z]{2})?/)?[a-z0-9-]+/[a-z0-9-]{6,}/?$' \
  | grep -viE '/page/|/categor|/tag/|/author' | sed 's|/$||' | sort -u > "$T/contenu"
echo "dont pages de contenu : $(grep -c . "$T/contenu")"

# 2. Le HTML de l'accueil est-il servi, et que lie-t-il ?
HOME=$(get "https://$S/")
MOTS=$(echo "$HOME" | sed 's/<script[^>]*>.*<\/script>//g;s/<[^>]*>/ /g' | tr -s ' \n' ' ' | wc -w | tr -d ' ')
echo "texte servi sans JavaScript : $MOTS mots  $( [ "$MOTS" -lt 150 ] && echo '← ALERTE : le contenu dépend du JS' )"

echo "$HOME" | grep -o 'href="[^"]*"' | sed 's/href="//;s/"//' \
  | sed "s|https://www.$S||;s|https://$S||" | sed 's|/$||' | sort -u > "$T/home"
LIES=$(comm -12 "$T/contenu" "$T/home" | grep -c .)
echo "pages de contenu liées depuis l'accueil : $LIES"
[ "$LIES" -eq 0 ] && echo "  ← ALERTE : aucune. Google n'a aucun chemin frais vers le contenu."

# 3. Robots : distinguer recherche et entraînement
R=$(get "https://$S/robots.txt")
DEF=$(echo "$R" | tr -d '\r' | awk '{l=tolower($0)} l~/^user-agent: *\*/{f=1;next} l~/^user-agent:/{f=0} f&&l~/^disallow: *\/ *$/{print "bloque-tout"}' | head -1)
echo "règle par défaut (*) : ${DEF:-permissive}"
for a in OAI-SearchBot ChatGPT-User Claude-SearchBot Claude-User PerplexityBot Perplexity-User; do
  echo "$R" | grep -qiA3 "User-agent: *$a" && \
    { echo "$R" | grep -iA3 "User-agent: *$a" | grep -qi "^Disallow: */ *$" && echo "  ✗ RECHERCHE BLOQUÉ : $a"; }
done
for a in GPTBot ClaudeBot Google-Extended; do
  echo "$R" | grep -qiA3 "User-agent: *$a" && \
    { echo "$R" | grep -iA3 "User-agent: *$a" | grep -qi "^Disallow: */ *$" && echo "  · entraînement refusé : $a (arbitrage, pas un défaut)"; }
done
echo "  (un agent non nommé suit la règle par défaut ci-dessus)"

# 4. Balisage et multilingue sur une page de contenu
P=$(head -1 "$T/contenu")
if [ -n "$P" ]; then
  A=$(get "https://$S$P/")
  echo "page témoin : $P"
  echo "  schémas : $(echo "$A" | grep -o '"@type": *"[A-Za-z]*"' | sed 's/.*"\([A-Za-z]*\)"$/\1/' | sort -u | tr '\n' ' ')"
  echo "  hreflang : $(echo "$A" | grep -c 'hreflang=') · x-default : $(echo "$A" | grep -c 'hreflang="x-default"')"
  echo "  canonical : $(echo "$A" | grep -o '<link[^>]*rel="canonical"[^>]*>' | grep -o 'href="[^"]*"' | head -1)"
fi

# 5. Forme canonique du domaine
A_=$(curl -sI --max-time 15 "https://$S/" 2>/dev/null | head -1 | tr -d '\r')
W_=$(curl -sI --max-time 15 "https://www.$S/" 2>/dev/null | head -1 | tr -d '\r')
echo "apex : ${A_:-pas de réponse} · www : ${W_:-pas de réponse}"
if echo "$A_" | grep -q " 200" && echo "$W_" | grep -q " 200"; then
  echo "  ← ALERTE : apex et www répondent 200 tous les deux. Une seule forme doit servir le contenu."
fi

# 6. Multilingue : cohérence entre sitemaps et hreflang
NB_SM=$(echo "$SMS" | grep -c .)
if [ "$NB_SM" -gt 1 ] && [ -n "${P:-}" ]; then
  HL=$(echo "$A" | grep -c 'hreflang=')
  [ "$HL" -eq 0 ] && echo "← ALERTE : $NB_SM sitemaps (site multilingue) mais AUCUN hreflang sur la page témoin."
fi

# 7. Search Console et Bing : les balises de vérification sont-elles servies ?
GSC=$(echo "$HOME" | grep -c 'google-site-verification')
echo "balise Search Console sur l'accueil : $GSC"
[ "$GSC" -eq 0 ] && echo "  (si ta propriété Search Console est vérifiée par balise HTML, cette balise doit rester en place : la retirer fait perdre la vérification)"
echo "balise Bing sur l'accueil : $(echo "$HOME" | grep -c 'msvalidate.01')  (0 n'est pas un défaut si Bing a été relié par import depuis Search Console)"
echo "sitemap déclaré dans robots.txt : $(echo "$R" | grep -ci '^sitemap:')"
