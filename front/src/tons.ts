import type { CategoriaPost, SituacaoMembro, StatusAtendimento, StatusPost, StatusUsuario } from './api/types'

/** Tom visual de um selo: o significado (ok, atenção, erro, info) e não a cor de cada tela. */
export type Tom = 'ok' | 'atencao' | 'erro' | 'info' | 'neutro'

export function tomSituacao(s: SituacaoMembro): Tom {
  if (s === 'ativo') return 'ok'
  if (s === 'em_disciplina' || s === 'excluido') return 'erro'
  return 'neutro'
}

export function tomStatusUsuario(s: StatusUsuario): Tom {
  if (s === 'ativo') return 'ok'
  if (s === 'bloqueado' || s === 'desativado') return 'erro'
  return 'info' // convite pendente
}

export function tomStatusPost(s: StatusPost): Tom {
  if (s === 'publicado') return 'ok'
  if (s === 'agendado') return 'info'
  return 'neutro'
}

export function tomCategoria(c: CategoriaPost): Tom {
  if (c === 'oracao') return 'ok'
  if (c === 'evento') return 'info'
  return 'neutro'
}

export function tomAtendimento(s: StatusAtendimento): Tom {
  if (s === 'confirmado' || s === 'realizado') return 'ok'
  if (s === 'recusado' || s === 'cancelado' || s === 'faltou') return 'erro'
  return 'atencao' // solicitado, remarcação
}
