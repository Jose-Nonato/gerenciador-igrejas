import { useRef, type KeyboardEvent, type ReactNode } from 'react'

interface Aba<T extends string> {
  id: T
  rotulo: string
}

interface Props<T extends string> {
  abas: readonly Aba<T>[]
  ativa: T
  rotulo: string
  onMudar: (id: T) => void
  children: ReactNode
}

/**
 * Abas acessíveis: setas/Home/End trocam de aba; no celular a barra rola na horizontal.
 * O conteúdo (children) é o painel da aba ativa.
 */
export function Abas<T extends string>({ abas, ativa, rotulo, onMudar, children }: Props<T>) {
  const lista = useRef<HTMLDivElement>(null)

  function teclado(e: KeyboardEvent) {
    const i = abas.findIndex((a) => a.id === ativa)
    let alvo = -1
    if (e.key === 'ArrowRight') alvo = (i + 1) % abas.length
    else if (e.key === 'ArrowLeft') alvo = (i - 1 + abas.length) % abas.length
    else if (e.key === 'Home') alvo = 0
    else if (e.key === 'End') alvo = abas.length - 1
    if (alvo < 0) return
    e.preventDefault()
    onMudar(abas[alvo].id)
    lista.current?.querySelectorAll<HTMLElement>('[role=tab]')[alvo]?.focus()
  }

  return (
    <>
      <div className="abas" role="tablist" aria-label={rotulo} ref={lista} onKeyDown={teclado}>
        {abas.map((a) => (
          <button
            key={a.id}
            type="button"
            role="tab"
            id={`aba-${a.id}`}
            aria-selected={ativa === a.id}
            aria-controls={`painel-${a.id}`}
            tabIndex={ativa === a.id ? 0 : -1}
            className={ativa === a.id ? 'aba ativa' : 'aba'}
            onClick={() => onMudar(a.id)}
          >
            {a.rotulo}
          </button>
        ))}
      </div>
      <div role="tabpanel" id={`painel-${ativa}`} aria-labelledby={`aba-${ativa}`} className="painel">
        {children}
      </div>
    </>
  )
}
