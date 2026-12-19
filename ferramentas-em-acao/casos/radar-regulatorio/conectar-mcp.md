# Ligar o Senado BR MCP

**Servidor:** `https://senado.sidneybissoli.com/mcp`. Público, sem cadastro e sem chave, com 69 ferramentas sobre o Senado Federal (projetos e tramitação, votações, comissões, legislação federal, contratos). Código aberto: [SidneyBissoli/senado-br-mcp-cloudflare](https://github.com/SidneyBissoli/senado-br-mcp-cloudflare), licença MIT.

O servidor é remoto. É por isso que ele funciona nas duas ferramentas: o Cowork só aceita MCP remoto.

## Codex

A pasta `agente/` já traz `.codex/config.toml`:

```toml
[mcp_servers.senado]
url = "https://senado.sidneybissoli.com/mcp"
```

O Codex só lê a configuração de projeto em pastas marcadas como confiáveis. Se ele não enxergar o servidor, adicione o mesmo trecho ao `~/.codex/config.toml` ou rode:

```sh
codex exec -c 'mcp_servers.senado.url="https://senado.sidneybissoli.com/mcp"' "Faça o boletim pedido em entrada/pedido.md, seguindo o AGENTS.md."
```

## Cowork

1. Em **Configurações → Conectores**, adicione um **conector personalizado** com o nome `senado` e a URL `https://senado.sidneybissoli.com/mcp`. Não há autenticação.
2. Abra a pasta `agente/` no Cowork e ative o conector na conversa.
3. Peça: "Leia o AGENTS.md e faça o boletim pedido em entrada/pedido.md."

O conector é chamado a partir da nuvem da Anthropic, não do computador do participante, e por isso a rede da sala não interfere. No plano gratuito, só cabe um conector personalizado.

## Se o servidor cair

O endpoint é mantido pelo autor do projeto, e não pelo Senado. Combine com o monitor um plano B antes da aula: o código é MIT e pode ser publicado numa conta nossa (ele roda em Cloudflare Workers).
