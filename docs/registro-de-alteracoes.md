# Registro de alterações

A mais nova em cima.

| Data | O que mudou | Branch / PR | Situação |
|---|---|---|---|
| 28/12/2026 | Login e cadastro mostram a mensagem de erro (#5) | `fix/erro-no-login` | PR aberto, aguardando merge |
| 26/12/2026 | Data sugerida no aporte usa o dia local, não o UTC (financeiro#7) | `fix/data-local` | Em produção |
| 26/12/2026 | Pago e pendente em Gastos, com totais e pagamento (#4) | `fix/pago-pendente-gastos` | Em produção |
| 25/12/2026 | Contas atrasadas de meses anteriores em Contas Fixas e no alerta do Resumo (financeiro#5, etapa 1) | `fix/contas-atrasadas` | Em produção |
| 25/12/2026 | Seleção de ano em Gastos, Salários e Relatórios (#3) | `fix/filtro-por-ano` | Em produção |

## Verificação

**28/12/2026, #5**
- Verificado: `npm run build`; senha errada, bloqueio e e-mail repetido em navegador, contra um backend local.
- Não verificado: celular real e produção.
- Publicação: só front.

**26/12/2026, data local**
- Verificado: `npm run build`; abrir o aporte em navegador, contra um backend local.
- Não verificado: produção.
- Publicação: só front.

**26/12/2026, #4**
- Verificado: `npm run build`; selo, totais e pagamento em navegador, contra um backend local.
- Não verificado: celular real e produção.
- Publicação: só front.

**25/12/2026, contas atrasadas**
- Verificado: `npm run build`; listar e pagar em navegador, contra um backend local.
- Não verificado: celular real e produção.
- Publicação: depois do backend.

**25/12/2026, #3**
- Verificado: `npm run build`; troca de ano nas três telas em navegador, contra um backend local.
- Não verificado: celular real e produção.
- Publicação: só front; a API já aceitava `ano`.
