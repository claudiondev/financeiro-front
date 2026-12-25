import Select from './Select'
import { MESES, anosDisponiveis } from '../../utils/data'

export default function FiltroPeriodo({ mes, ano, onMesChange, onAnoChange }) {
  return (
    <div className="flex gap-3">
      <div className="w-40">
        <Select id="filtro-mes" label="Mês" value={mes} onChange={(e) => onMesChange(Number(e.target.value))}>
          {MESES.map((item) => (
            <option key={item.numero} value={item.numero}>{item.nome}</option>
          ))}
        </Select>
      </div>
      <div className="w-28">
        <Select id="filtro-ano" label="Ano" value={ano} onChange={(e) => onAnoChange(Number(e.target.value))}>
          {anosDisponiveis().map((item) => (
            <option key={item} value={item}>{item}</option>
          ))}
        </Select>
      </div>
    </div>
  )
}
