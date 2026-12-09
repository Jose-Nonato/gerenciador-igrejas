import { useState } from 'react'
import { Abas } from '../components/Abas'
import { Aviso } from '../components/Aviso'
import { CabecalhoPagina } from '../components/CabecalhoPagina'
import { Campo } from '../components/Campo'
import { CampoSenha } from '../components/CampoSenha'
import { Dialogo } from '../components/Dialogo'
import { EstadoVazio } from '../components/EstadoVazio'
import { Paginacao } from '../components/Paginacao'
import { Selo } from '../components/Selo'
import { SeletorTema } from '../components/SeletorTema'
import type { Tom } from '../tons'

const TONS: Tom[] = ['ok', 'atencao', 'erro', 'info', 'neutro']
const ABAS = [
  { id: 'a', rotulo: 'Primeira' },
  { id: 'b', rotulo: 'Segunda' },
  { id: 'c', rotulo: 'Terceira' },
] as const
const LINHAS = [
  { nome: 'Ana Souza', rol: 'Comungante', tom: 'ok' as Tom, situacao: 'Ativo' },
  { nome: 'João Martins', rol: 'Comungante', tom: 'erro' as Tom, situacao: 'Em disciplina' },
  { nome: 'Lúcia Pereira', rol: 'Não comungante', tom: 'atencao' as Tom, situacao: 'Pendente' },
]

/** Catálogo dos componentes (só em desenvolvimento): /_estilos */
export function EstilosPage() {
  const [aba, setAba] = useState<(typeof ABAS)[number]['id']>('a')
  const [pagina, setPagina] = useState(0)
  const [dialogo, setDialogo] = useState(false)

  return (
    <main className="conteudo">
      <CabecalhoPagina
        titulo="Componentes"
        subtitulo="Catálogo de desenvolvimento. Use as larguras estreita e larga e os dois temas."
        acoes={<SeletorTema />}
      />

      <section className="cartao">
        <h2>Botões</h2>
        <div className="acoes-form">
          <button type="button" className="botao">Primário</button>
          <button type="button" className="botao secundario">Secundário</button>
          <button type="button" className="botao perigo">Perigo</button>
          <button type="button" className="botao" disabled>Desativado</button>
          <button type="button" className="botao pequeno">Pequeno</button>
        </div>
      </section>

      <section className="cartao">
        <h2>Selos e avisos</h2>
        <p>
          {TONS.map((t) => (
            <Selo key={t} tom={t}>{t}</Selo>
          ))}
        </p>
        <Aviso tipo="erro">Não foi possível salvar. Tente novamente.</Aviso>
        <Aviso tipo="sucesso">Dados salvos.</Aviso>
        <Aviso tipo="atencao">Este horário já tem um pedido em aberto.</Aviso>
      </section>

      <section className="cartao">
        <h2>Campos</h2>
        <Campo rotulo="E-mail" type="email" placeholder="nome@email.com" />
        <CampoSenha rotulo="Senha" ajuda="Mínimo de 8 caracteres." />
      </section>

      <section className="cartao">
        <h2>Abas</h2>
        <Abas abas={ABAS} ativa={aba} rotulo="Exemplo" onMudar={setAba}>
          <p>Conteúdo da aba {aba}. Use as setas do teclado para trocar.</p>
        </Abas>
      </section>

      <section>
        <h2>Tabela (cartões no celular)</h2>
        <div className="tabela-wrap cartoes">
          <table>
            <thead>
              <tr><th>Nome</th><th>Rol</th><th>Situação</th></tr>
            </thead>
            <tbody>
              {LINHAS.map((l) => (
                <tr key={l.nome}>
                  <td data-rotulo="<tr><th>Nome">{l.nome}</td>
                  <td data-rotulo="Rol">{l.rol}</td>
                  <td data-rotulo="Situação"><Selo tom={l.tom}>{l.situacao}</Selo></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <Paginacao pagina={pagina} paginas={3} resumo="3 membros" onMudar={setPagina} />
      </section>

      <section className="cartao" style={{ marginTop: '1rem' }}>
        <h2>Estado vazio e diálogo</h2>
        <EstadoVazio
          titulo="Comece pelo primeiro comunicado"
          acao={<button type="button" className="botao" onClick={() => setDialogo(true)}>Abrir diálogo</button>}
        >
          Avisos e eventos aparecem aqui para quem for do público escolhido.
        </EstadoVazio>
      </section>

      {dialogo && (
        <Dialogo titulo="Exemplo de diálogo" onFechar={() => setDialogo(false)}>
          <p>No celular ele sobe como folha inferior.</p>
          <button type="button" className="botao" onClick={() => setDialogo(false)}>Fechar</button>
        </Dialogo>
      )}
    </main>
  )
}
