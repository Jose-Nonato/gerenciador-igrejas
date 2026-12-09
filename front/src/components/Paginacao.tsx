interface Props {
  /** Página atual, começando em 0 */
  pagina: number
  paginas: number
  /** Texto à esquerda, ex.: "42 membros" */
  resumo: string
  carregando?: boolean
  rotuloAnterior?: string
  rotuloProxima?: string
  onMudar: (pagina: number) => void
}

export function Paginacao({
  pagina,
  paginas,
  resumo,
  carregando = false,
  rotuloAnterior = 'Anterior',
  rotuloProxima = 'Próxima',
  onMudar,
}: Props) {
  return (
    <nav className="paginacao" aria-label="Paginação">
      <span>{resumo}</span>
      <div>
        <button type="button" className="botao secundario" disabled={pagina === 0 || carregando} onClick={() => onMudar(pagina - 1)}>
          {rotuloAnterior}
        </button>
        <span className="pagina-atual" aria-current="page">
          Página {pagina + 1} de {paginas}
        </span>
        <button
          type="button"
          className="botao secundario"
          disabled={pagina + 1 >= paginas || carregando}
          onClick={() => onMudar(pagina + 1)}
        >
          {rotuloProxima}
        </button>
      </div>
    </nav>
  )
}
