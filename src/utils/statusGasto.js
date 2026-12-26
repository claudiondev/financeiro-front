import { hojeLocal } from './data'

// Gasto comum não ganha selo: parcela futura do cartão já nasce como paga na API
export function statusDoGasto(gasto, hoje = hojeLocal()) {
  if (!gasto.pago) {
    return gasto.data < hoje
      ? { rotulo: 'Atrasado', variante: 'danger' }
      : { rotulo: 'Pendente', variante: 'warning' }
  }
  return gasto.gastoFixoId ? { rotulo: 'Pago', variante: 'accent' } : null
}

export function somarPorPagamento(gastos) {
  return gastos.reduce(
    (totais, gasto) => {
      const chave = gasto.pago ? 'pago' : 'pendente'
      return { ...totais, [chave]: totais[chave] + Number(gasto.valor) }
    },
    { pago: 0, pendente: 0 }
  )
}
