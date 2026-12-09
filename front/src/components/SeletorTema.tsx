import { useState } from 'react'
import { definirTema, obterTema, type Tema } from '../tema'

const OPCOES: { valor: Tema; rotulo: string }[] = [
  { valor: 'sistema', rotulo: 'Sistema' },
  { valor: 'claro', rotulo: 'Claro' },
  { valor: 'escuro', rotulo: 'Escuro' },
]

export function SeletorTema() {
  const [tema, setTema] = useState<Tema>(obterTema)

  function escolher(novo: Tema) {
    definirTema(novo)
    setTema(novo)
  }

  return (
    <div role="group" aria-label="Tema" className="seletor-tema">
      {OPCOES.map((o) => (
        <button
          key={o.valor}
          type="button"
          className={tema === o.valor ? 'ativo' : ''}
          aria-pressed={tema === o.valor}
          onClick={() => escolher(o.valor)}
        >
          {o.rotulo}
        </button>
      ))}
    </div>
  )
}
