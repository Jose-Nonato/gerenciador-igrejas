import type { HTMLAttributes } from 'react'
import type { Tom } from '../tons'

interface Props extends HTMLAttributes<HTMLSpanElement> {
  tom?: Tom
}

/** Etiqueta de status. O texto sempre diz o estado; a cor só reforça (nunca é a única pista). */
export function Selo({ tom = 'neutro', className, ...resto }: Props) {
  return <span className={`selo tom-${tom}${className ? ` ${className}` : ''}`} {...resto} />
}
