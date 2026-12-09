#!/usr/bin/env bash
# Prepara a pasta da demonstração em ~/demo-masterclass, fora deste repositório.
# Fora do repositório, o Claude Code não carrega o AGENTS.md, as skills nem a memória do projeto,
# e a tela da demo mostra só o que a turma precisa ver. Rodar de novo zera a pasta.
set -euo pipefail
ORIGEM="$(cd "$(dirname "$0")" && pwd)"
DESTINO="${1:-$HOME/demo-masterclass}"
rm -rf "$DESTINO"
mkdir -p "$DESTINO"
cp -r "$ORIGEM/1-so-a-planilha" "$ORIGEM/2-com-o-erp" "$ORIGEM/3-com-a-skill" "$DESTINO/"
echo "Pronto: $DESTINO"
echo "Ensaio: abra o claude uma vez em cada subpasta e aceite a confiança na pasta."
