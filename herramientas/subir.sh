#!/bin/sh
# Sube el servidor a Vercel solo si pasan todas las pruebas: herramientas/subir.sh "qué cambió"
cd "$(dirname "$0")/.." || exit 1
node --test pruebas/ > /tmp/cerebro-pruebas.txt 2>&1 || { grep -E "^✖|Error" /tmp/cerebro-pruebas.txt | head; echo "No se subió: fallan pruebas"; exit 1; }
[ -n "$(git status --porcelain)" ] && { git add -A && git commit -qm "$1" || exit 1; }
git push -q && vercel deploy --prod --yes 2>&1 | grep -E '"readyState"|"reason"' && curl -s https://cerebro-publico-cyan.vercel.app/api/estado && echo
