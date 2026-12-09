import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '../auth/useAuth'
import { temAgenda } from '../permissoes'
import { useAcessoEbd } from '../useAcessoEbd'
import { useAcessoSociedades } from '../useAcessoSociedades'
import { PERFIL } from '../rotulos'
import { Icone } from './Icone'
import { SeletorTema } from './SeletorTema'

interface Destino {
  para: string
  rotulo: string
  fim?: boolean
}

export function Layout() {
  const { usuario, logout } = useAuth()
  const navegar = useNavigate()
  const { pathname } = useLocation()
  const equipe = usuario?.perfil !== 'usuario'
  const sociedades = useAcessoSociedades()
  const ebd = useAcessoEbd()
  // A folha "Mais" guarda a rota em que abriu: navegar a fecha sem precisar de efeito.
  // O menu da conta (<details key={pathname}>) também recomeça fechado a cada rota.
  const [folhaEm, setFolhaEm] = useState<string | null>(null)
  const folhaAberta = folhaEm === pathname
  const contaRef = useRef<HTMLDetailsElement>(null)

  // Menu da conta (desktop): clique fora fecha
  useEffect(() => {
    function fora(e: MouseEvent) {
      const d = contaRef.current
      if (d?.open && e.target instanceof Node && !d.contains(e.target)) d.open = false
    }
    document.addEventListener('click', fora)
    return () => document.removeEventListener('click', fora)
  }, [])

  async function sair() {
    await logout()
    navegar('/login', { replace: true })
  }

  // Troca de senha obrigatória: sem menu, só a tela de troca
  if (usuario?.troca_obrigatoria) return <Outlet />

  const agenda = temAgenda(usuario)
  const principais: Destino[] = [
    { para: '/', rotulo: 'Início', fim: true },
    { para: '/comunicados', rotulo: 'Avisos' },
    ...(agenda ? [{ para: '/agenda', rotulo: 'Agenda' }] : []),
  ]
  const gestao: Destino[] = [
    ...(equipe ? [{ para: '/membros', rotulo: 'Rol de membros' }] : []),
    ...(sociedades.temAcesso ? [{ para: '/sociedades', rotulo: 'Sociedades' }] : []),
    ...(ebd.temAcesso ? [{ para: '/ebd', rotulo: 'EBD' }] : []),
    ...(equipe ? [{ para: '/usuarios', rotulo: 'Usuários' }] : []),
  ]
  const emMais =
    pathname === '/trocar-senha' || gestao.some((d) => pathname === d.para || pathname.startsWith(d.para + '/'))

  const conta = (
    <>
      <p className="conta-quem" title={usuario?.email}>
        <strong>{usuario?.email}</strong>
        <span>{usuario ? PERFIL[usuario.perfil] : ''}</span>
      </p>
      <Link to="/trocar-senha" className="conta-item">
        Alterar senha
      </Link>
      <div className="conta-tema">
        <span>Tema</span>
        <SeletorTema />
      </div>
      <button type="button" className="botao secundario conta-sair" onClick={sair}>
        Sair
      </button>
    </>
  )

  return (
    <div className="app">
      <a className="pular" href="#conteudo">
        Pular para o conteúdo
      </a>
      <header className="topo">
        <Link to="/" className="topo-logo" aria-label="Primeira IPB Itajaí — início">
          <img src="/brand/logo-ipb-branco.png" alt="" width="637" height="120" />
        </Link>
        <nav className="topo-nav" aria-label="Principal">
          {[...principais, ...gestao].map((d) => (
            <NavLink key={d.para} to={d.para} end={d.fim}>
              {d.rotulo}
            </NavLink>
          ))}
        </nav>
        <details className="topo-conta" ref={contaRef} key={pathname}>
          <summary>
            <span className="topo-conta-nome">{usuario?.email}</span>
          </summary>
          <div className="conta-painel">{conta}</div>
        </details>
      </header>

      <main className="conteudo" id="conteudo" tabIndex={-1}>
        <Outlet />
      </main>

      <nav className="barra-inferior" aria-label="Navegação inferior">
        {principais.map((d) => (
          <NavLink key={d.para} to={d.para} end={d.fim}>
            <Icone nome={d.para === '/' ? 'casa' : d.para === '/agenda' ? 'calendario' : 'aviso'} />
            {d.rotulo}
          </NavLink>
        ))}
        <button
          type="button"
          className={emMais ? 'ativo' : ''}
          aria-haspopup="dialog"
          aria-expanded={folhaAberta}
          onClick={() => setFolhaEm(pathname)}
        >
          <Icone nome="menu" />
          Mais
        </button>
      </nav>

      {folhaAberta && (
        <FolhaMais onFechar={() => setFolhaEm(null)}>
          {gestao.length > 0 && (
            <nav aria-label="Gestão" className="folha-links">
              {gestao.map((d) => (
                <NavLink key={d.para} to={d.para}>
                  {d.rotulo}
                </NavLink>
              ))}
            </nav>
          )}
          <div className="folha-conta">{conta}</div>
        </FolhaMais>
      )}
    </div>
  )
}

function FolhaMais({ onFechar, children }: { onFechar: () => void; children: React.ReactNode }) {
  const ref = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    const dlg = ref.current
    if (dlg && !dlg.open) dlg.showModal()
  }, [])

  return (
    <dialog
      ref={ref}
      className="folha"
      aria-label="Mais opções"
      onCancel={(e) => {
        e.preventDefault()
        onFechar()
      }}
      onClick={(e) => {
        if (e.target === ref.current) onFechar() // toque no fundo escurecido
      }}
    >
      <div className="folha-topo">
        <span className="folha-alca" aria-hidden="true" />
        <button type="button" className="folha-fechar" onClick={onFechar} aria-label="Fechar">
          <Icone nome="fechar" />
        </button>
      </div>
      {children}
    </dialog>
  )
}
