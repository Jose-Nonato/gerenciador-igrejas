import { useId, useState, type InputHTMLAttributes } from 'react'
import { Icone } from './Icone'

interface Props extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type'> {
  rotulo: string
  ajuda?: string
}

/** Campo de senha com botão para mostrar/ocultar o que foi digitado. */
export function CampoSenha({ rotulo, ajuda, id, ...resto }: Props) {
  const gerado = useId()
  const campoId = id ?? gerado
  const [visivel, setVisivel] = useState(false)

  return (
    <div className="campo">
      <label htmlFor={campoId}>{rotulo}</label>
      <div className="campo-senha">
        <input
          id={campoId}
          type={visivel ? 'text' : 'password'}
          aria-describedby={ajuda ? `${campoId}-ajuda` : undefined}
          {...resto}
        />
        <button
          type="button"
          className="campo-senha-olho"
          onClick={() => setVisivel((v) => !v)}
          aria-pressed={visivel}
          aria-label={visivel ? 'Ocultar senha' : 'Mostrar senha'}
        >
          <Icone nome={visivel ? 'olhoFechado' : 'olho'} />
        </button>
      </div>
      {ajuda && (
        <small id={`${campoId}-ajuda`} className="ajuda">
          {ajuda}
        </small>
      )}
    </div>
  )
}
