import { Link, useParams, useSearchParams } from 'react-router-dom'
import { sociedadesApi } from '../api/endpoints'
import { Carregando } from '../components/Carregando'
import { FrequenciaTab } from '../components/FrequenciaTab'
import { LiderancaTab } from '../components/LiderancaTab'
import { ReunioesTab } from '../components/ReunioesTab'
import { SociosTab } from '../components/SociosTab'
import { SIGLA } from '../rotulos'
import { useCarga } from '../useCarga'
import { Abas } from '../components/Abas'
import { Aviso } from '../components/Aviso'

const ABAS = [
  { id: 'socios', rotulo: 'Sócios' },
  { id: 'lideranca', rotulo: 'Liderança' },
  { id: 'reunioes', rotulo: 'Reuniões' },
  { id: 'frequencia', rotulo: 'Frequência' },
] as const

type AbaId = (typeof ABAS)[number]['id']

export function SociedadePage() {
  const { id = '' } = useParams<{ id: string }>()
  const [params, setParams] = useSearchParams()
  // A aba vai na URL: voltar de uma reunião cai de novo em "Reuniões"
  const aba: AbaId = ABAS.find((a) => a.id === params.get('aba'))?.id ?? 'socios'
  const { dados: sociedade, erro, recarregar } = useCarga(() => sociedadesApi.obter(id), [id])

  if (erro && !sociedade) {
    return (
      <section className="pagina">
        <Aviso tipo="erro">{erro}</Aviso>
        <Link to="/sociedades">← Sociedades</Link>
      </section>
    )
  }
  if (!sociedade) return <Carregando />

  return (
    <section className="pagina">
      <p className="migalha">
        <Link to="/sociedades">← Sociedades</Link>
      </p>
      <h1>{sociedade.sigla}{sociedade.nome ? ` — ${sociedade.nome}` : ''}</h1>
      <p className="subtitulo">
        {SIGLA[sociedade.sigla]} · {sociedade.total_socios} {sociedade.total_socios === 1 ? 'sócio' : 'sócios'}
      </p>

      <Abas abas={ABAS} ativa={aba} rotulo="Seções da sociedade" onMudar={(id) => setParams({ aba: id }, { replace: true })}>
          {aba === 'socios' && <SociosTab sociedadeId={id} onMudou={recarregar} />}
          {aba === 'lideranca' && <LiderancaTab sociedadeId={id} />}
          {aba === 'reunioes' && <ReunioesTab sociedadeId={id} />}
          {aba === 'frequencia' && <FrequenciaTab sociedadeId={id} />}
      </Abas>
    </section>
  )
}
