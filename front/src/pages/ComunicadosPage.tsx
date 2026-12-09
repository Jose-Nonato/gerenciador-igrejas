import { useState } from 'react'
import { Link } from 'react-router-dom'
import { comunicadosApi } from '../api/endpoints'
import type { CategoriaPost } from '../api/types'
import { Carregando } from '../components/Carregando'
import { ImagemComunicado } from '../components/ImagemComunicado'
import { formatarDataHora } from '../formatar'
import { CATEGORIA, rotuloPublico } from '../rotulos'
import { useAcessoSociedades } from '../useAcessoSociedades'
import { useCarga } from '../useCarga'
import { Selo } from '../components/Selo'
import { tomCategoria } from '../tons'
import { Paginacao } from '../components/Paginacao'
import { Aviso } from '../components/Aviso'
import { EstadoVazio } from '../components/EstadoVazio'
import { CabecalhoPagina } from '../components/CabecalhoPagina'

const POR_PAGINA = 10

export function ComunicadosPage() {
  const { gestor, temAcesso } = useAcessoSociedades()
  const [categoria, setCategoria] = useState<CategoriaPost | ''>('')
  const [pagina, setPagina] = useState(0)
  const { dados, erro, carregando } = useCarga(
    () => comunicadosApi.mural({ categoria: categoria || undefined, limit: POR_PAGINA, offset: pagina * POR_PAGINA }),
    [categoria, pagina],
  )

  const total = dados?.total ?? 0
  const paginas = Math.max(1, Math.ceil(total / POR_PAGINA))

  return (
    <section className="pagina estreita-media">
      <CabecalhoPagina
        titulo="Comunicados"
        acoes={
          (gestor || temAcesso) && (
            <Link to="/comunicados/gerenciar" className="botao secundario">Gerenciar comunicados</Link>
          )
        }
      />

      <div className="campo filtro-unico">
        <label htmlFor="f-categoria">Categoria</label>
        <select
          id="f-categoria"
          value={categoria}
          onChange={(e) => {
            setCategoria(e.target.value as CategoriaPost | '')
            setPagina(0)
          }}
        >
          <option value="">Todas</option>
          {Object.entries(CATEGORIA).map(([v, r]) => (
            <option key={v} value={v}>{r}</option>
          ))}
        </select>
      </div>

      {erro && !dados && <Aviso tipo="erro">{erro}</Aviso>}
      {!dados && !erro && <Carregando />}

      {dados && (
        <div aria-busy={carregando}>
          {dados.items.length === 0 ? (
            <EstadoVazio titulo="Nenhum comunicado por enquanto." />
          ) : (
            <div className="mural">
              {dados.items.map((c) => (
                <article key={c.id} className="comunicado">
                  <div className="comunicado-topo">
                    <Selo tom={tomCategoria(c.categoria)}>{CATEGORIA[c.categoria]}</Selo>
                    <span className="ajuda">{rotuloPublico(c)}</span>
                  </div>
                  <h2>{c.titulo}</h2>
                  <p className="comunicado-meta">
                    {formatarDataHora(c.data_publicacao)}
                    {c.autor ? ` · ${c.autor}` : ''}
                  </p>
                  {c.tem_imagem && <ImagemComunicado id={c.id} titulo={c.titulo} versao={c.atualizado_em} />}
                  <p className="comunicado-corpo">{c.corpo}</p>
                </article>
              ))}
            </div>
          )}

          {total > POR_PAGINA && (
            <Paginacao
              pagina={pagina}
              paginas={paginas}
              resumo={`${total} comunicados`}
              carregando={carregando}
              rotuloAnterior="Mais recentes"
              rotuloProxima="Mais antigos"
              onMudar={setPagina}
            />
          )}
        </div>
      )}
    </section>
  )
}
