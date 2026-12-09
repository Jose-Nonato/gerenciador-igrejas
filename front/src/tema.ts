export type Tema = 'sistema' | 'claro' | 'escuro'

// O script em index.html aplica o tema salvo antes da primeira pintura; aqui só lemos e trocamos.
export function obterTema(): Tema {
  const t = document.documentElement.dataset.tema
  return t === 'claro' || t === 'escuro' ? t : 'sistema'
}

export function definirTema(tema: Tema): void {
  const raiz = document.documentElement
  try {
    if (tema === 'sistema') {
      delete raiz.dataset.tema
      localStorage.removeItem('tema')
    } else {
      raiz.dataset.tema = tema
      localStorage.setItem('tema', tema)
    }
  } catch {
    // armazenamento bloqueado (janela privada): o tema vale só até recarregar
  }
}
