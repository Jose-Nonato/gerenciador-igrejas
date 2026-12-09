import { Link } from 'react-router-dom'
import { comunicadosApi } from '../api/endpoints'
import { useAuth } from '../auth/useAuth'
import { Icone, type NomeIcone } from '../components/Icone'
import { Selo } from '../components/Selo'
import { formatarDataHora } from '../formatar'
import { temAgenda } from '../permissoes'
import { CATEGORIA, PERFIL } from '../rotulos'
import { tomCategoria } from '../tons'
import { useAcessoEbd } from '../useAcessoEbd'
import { useAcessoSociedades } from '../useAcessoSociedades'
import { useCarga } from '../useCarga'

interface Atalho {
  para: string
  titulo: string
  texto: string
  icone: NomeIcone
}

export function InicioPage() {
  const { usuario } = useAuth()
  const sociedades = useAcessoSociedades()
  const ebd = useAcessoEbd()
  const { dados: mural } = useCarga(() => comunicadosApi.mural({ limit: 3, offset: 0 }), [usuario?.id])
  if (!usuario) return null
  const equipe = usuario.perfil !== 'usuario'

  const atalhos: Atalho[] = [
    { para: '/comunicados', titulo: 'Comunicados', texto: 'Avisos, eventos e mensagens da igreja.', icone: 'aviso' },
    ...(temAgenda(usuario)
      ? [{ para: '/agenda', titulo: 'Agenda de conversas', texto: 'Peça ou responda uma conversa com o pastor.', icone: 'calendario' as const }]
      : []),
    ...(equipe
      ? [{ para: '/membros', titulo: 'Rol de membros', texto: 'Consulte e exporte os membros da igreja.', icone: 'livro' as const }]
      : []),
    ...(sociedades.temAcesso
      ? [{
          para: '/sociedades',
          titulo: sociedades.gestor ? 'Sociedades internas' : 'Minha sociedade',
          texto: 'Sócios, reuniões, presença e frequência.',
          icone: 'grupo' as const,
        }]
      : []),
    ...(ebd.temAcesso
      ? [{
          para: '/ebd',
          titulo: ebd.gestor ? 'Escola Bíblica Dominical' : 'Minha classe da EBD',
          texto: 'Classes, alunos, aulas e frequência.',
          icone: 'estudo' as const,
        }]
      : []),
  ]

  return (
    <section className="pagina">
      <h1>Bem-vindo</h1>
      <p className="subtitulo">
        Você está conectado como <strong>{usuario.email}</strong> ({PERFIL[usuario.perfil]}).
      </p>

      <div className="atalhos">
        {atalhos.map((a) => (
          <Link key={a.para} to={a.para} className="atalho">
            <span className="atalho-icone"><Icone nome={a.icone} /></span>
            <span className="atalho-texto">
              <strong>{a.titulo}</strong>
              <span>{a.texto}</span>
            </span>
          </Link>
        ))}
      </div>

      {mural && mural.items.length > 0 && (
        <>
          <div className="titulo-linha secao-inicio">
            <h2 className="subtitulo-h2">Últimos comunicados</h2>
            <Link to="/comunicados">Ver todos</Link>
          </div>
          <div className="mural">
            {mural.items.map((c) => (
              <Link key={c.id} to="/comunicados" className="comunicado comunicado-resumo">
                <div className="comunicado-topo">
                  <Selo tom={tomCategoria(c.categoria)}>{CATEGORIA[c.categoria]}</Selo>
                  <span className="ajuda">{formatarDataHora(c.data_publicacao)}</span>
                </div>
                <strong>{c.titulo}</strong>
              </Link>
            ))}
          </div>
        </>
      )}
    </section>
  )
}
