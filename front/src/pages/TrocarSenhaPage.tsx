import { useState, type FormEvent } from 'react'
import { useNavigate } from 'react-router-dom'
import { ApiError } from '../api/client'
import { authApi } from '../api/endpoints'
import { useAuth } from '../auth/useAuth'
import { CampoSenha } from '../components/CampoSenha'
import { CartaoAuth } from '../components/CartaoAuth'
import { Aviso } from '../components/Aviso'

const MIN_SENHA = 8

export function TrocarSenhaPage() {
  const { usuario, logout, descartarSessao } = useAuth()
  const navegar = useNavigate()
  const [atual, setAtual] = useState('')
  const [nova, setNova] = useState('')
  const [confirma, setConfirma] = useState('')
  const [erro, setErro] = useState<string | null>(null)
  const [enviando, setEnviando] = useState(false)
  const obrigatoria = usuario?.troca_obrigatoria ?? false

  async function enviar(e: FormEvent) {
    e.preventDefault()
    if (nova.length < MIN_SENHA) return setErro(`A nova senha precisa ter ao menos ${MIN_SENHA} caracteres.`)
    if (nova !== confirma) return setErro('As senhas não conferem.')
    setErro(null)
    setEnviando(true)
    try {
      await authApi.trocarSenha(atual, nova)
      // O backend encerra todas as sessões ao trocar a senha: é preciso entrar de novo.
      // O aviso vai pelo contexto: o RequireAuth redireciona para /login assim que a sessão cai.
      descartarSessao('Senha alterada. Entre com a nova senha.')
    } catch (err) {
      setErro(err instanceof ApiError ? err.message : 'Não foi possível alterar a senha.')
      setEnviando(false)
    }
  }

  async function sair() {
    await logout()
    navegar('/login', { replace: true })
  }

  const formulario = (
    <form onSubmit={enviar} noValidate className="formulario">
      <CampoSenha
        rotulo="Senha atual"
        autoComplete="current-password"
        value={atual}
        onChange={(e) => setAtual(e.target.value)}
        required
        autoFocus
      />
      <CampoSenha
        rotulo="Nova senha"
        autoComplete="new-password"
        value={nova}
        onChange={(e) => setNova(e.target.value)}
        ajuda={`Mínimo de ${MIN_SENHA} caracteres, diferente da atual.`}
        required
      />
      <CampoSenha
        rotulo="Confirmar nova senha"
        autoComplete="new-password"
        value={confirma}
        onChange={(e) => setConfirma(e.target.value)}
        required
      />
      {erro && <Aviso tipo="erro">{erro}</Aviso>}
      <button type="submit" className="botao" disabled={enviando || !atual || !nova || !confirma}>
        {enviando ? 'Salvando…' : 'Alterar senha'}
      </button>
    </form>
  )

  // Troca obrigatória: tela cheia, sem menu (o backend recusa qualquer outra rota até a troca)
  if (obrigatoria) {
    return (
      <CartaoAuth
        titulo="Defina uma nova senha"
        subtitulo="Por segurança, você precisa trocar a senha provisória antes de continuar."
      >
        {formulario}
        <p className="rodape-cartao">
          <button type="button" className="link" onClick={sair}>
            Sair
          </button>
        </p>
      </CartaoAuth>
    )
  }

  return (
    <section className="pagina estreita">
      <h1>Alterar senha</h1>
      {formulario}
    </section>
  )
}
