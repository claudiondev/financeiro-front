import api from './api'

export async function listarContasAtrasadas() {
  const response = await api.get('/gastos-fixos/atrasadas')
  return response.data
}

export async function marcarGastoComoPago(gastoId) {
  await api.patch(`/gastos/${gastoId}/pagar`)
}
