import api from './api'

export async function listarContasAtrasadas() {
  const response = await api.get('/gastos-fixos/atrasadas')
  return response.data
}
