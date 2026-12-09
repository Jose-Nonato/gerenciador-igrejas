import type { ReactNode } from 'react'

interface Props {
  tipo: 'erro' | 'sucesso' | 'atencao'
  children: ReactNode
}

/** Mensagem em bloco. Erro é anunciado na hora (alert); sucesso e atenção, sem interromper (status). */
export function Aviso({ tipo, children }: Props) {
  return (
    <p className={`aviso ${tipo}`} role={tipo === 'erro' ? 'alert' : 'status'}>
      {children}
    </p>
  )
}
