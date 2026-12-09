import type { ReactNode } from 'react'

interface Props {
  titulo: string
  subtitulo?: string
  children: ReactNode
}

/** Moldura das telas públicas (login, recuperação, redefinição e troca obrigatória de senha). */
export function CartaoAuth({ titulo, subtitulo, children }: Props) {
  return (
    <main className="auth-pagina">
      <section className="auth-cartao">
        <div className="auth-marca">
          <img
            src="/brand/logo-ipb-branco.png"
            alt="Primeira Igreja Presbiteriana de Itajaí"
            width="637"
            height="120"
          />
        </div>
        <div className="auth-corpo">
          <h1>{titulo}</h1>
          {subtitulo && <p className="subtitulo">{subtitulo}</p>}
          {children}
        </div>
      </section>
    </main>
  )
}
