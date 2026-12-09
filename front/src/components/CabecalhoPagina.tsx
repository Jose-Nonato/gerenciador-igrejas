import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'

interface Props {
  titulo: string
  subtitulo?: string
  voltarPara?: { para: string; rotulo: string }
  acoes?: ReactNode
}

/** Topo de página: migalha de volta, título e ações (as ações vão para baixo no celular). */
export function CabecalhoPagina({ titulo, subtitulo, voltarPara, acoes }: Props) {
  return (
    <header className="cabecalho-pagina">
      {voltarPara && (
        <p className="migalha">
          <Link to={voltarPara.para}>← {voltarPara.rotulo}</Link>
        </p>
      )}
      <div className="titulo-linha">
        <h1>{titulo}</h1>
        {acoes && <div className="cabecalho-acoes">{acoes}</div>}
      </div>
      {subtitulo && <p className="subtitulo">{subtitulo}</p>}
    </header>
  )
}
