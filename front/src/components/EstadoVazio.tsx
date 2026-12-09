import type { ReactNode } from 'react'

interface Props {
  titulo: string
  children?: ReactNode
  acao?: ReactNode
}

/** Lista sem itens: convida a agir em vez de pedir desculpas. */
export function EstadoVazio({ titulo, children, acao }: Props) {
  return (
    <div className="estado-vazio">
      <p className="estado-vazio-titulo">{titulo}</p>
      {children && <p className="estado-vazio-texto">{children}</p>}
      {acao}
    </div>
  )
}
