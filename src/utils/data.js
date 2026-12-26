// Nome legível para o usuário e número para a query string da API
export const MESES = [
  { nome: 'Janeiro', numero: 1 },
  { nome: 'Fevereiro', numero: 2 },
  { nome: 'Março', numero: 3 },
  { nome: 'Abril', numero: 4 },
  { nome: 'Maio', numero: 5 },
  { nome: 'Junho', numero: 6 },
  { nome: 'Julho', numero: 7 },
  { nome: 'Agosto', numero: 8 },
  { nome: 'Setembro', numero: 9 },
  { nome: 'Outubro', numero: 10 },
  { nome: 'Novembro', numero: 11 },
  { nome: 'Dezembro', numero: 12 },
]

const ANOS_ANTERIORES = 3
const ANOS_SEGUINTES = 1

// O ano seguinte entra para consultar parcelas futuras do cartão
export function anosDisponiveis(anoAtual = new Date().getFullYear()) {
  const total = ANOS_ANTERIORES + ANOS_SEGUINTES + 1
  return Array.from({ length: total }, (_, i) => anoAtual - ANOS_ANTERIORES + i)
}

// toISOString() usaria UTC e, à noite, devolveria o dia seguinte
export function hojeLocal() {
  return new Date().toLocaleDateString('en-CA')
}

export function formatarDataCurta(data) {
  const parsed = new Date(`${data}T00:00:00`)
  if (Number.isNaN(parsed.getTime())) return data
  return parsed.toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit' })
}

export function formatarDataCompleta(data) {
  const parsed = new Date(`${data}T00:00:00`)
  if (Number.isNaN(parsed.getTime())) return data
  return parsed.toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit', year: 'numeric' })
}
