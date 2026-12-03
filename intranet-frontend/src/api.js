// Conexão com a API do back-end (Intranet API)
const API_URL = 'https://apiintranet-production.up.railway.app'

// Faz um pedido para a API já mostrando o token (crachá) de quem está logado
async function pedir(caminho, opcoes = {}) {
  const resposta = await fetch(`${API_URL}${caminho}`, {
    ...opcoes,
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${localStorage.getItem('token')}`,
      ...opcoes.headers,
    },
  })

  const dados = await resposta.json()

  // Se a API recusar, devolve a mensagem de erro dela
  if (!resposta.ok) {
    throw new Error(dados.message || 'Erro ao falar com a API.')
  }

  return dados
}

// Login: envia e-mail e senha, guarda o token e busca os dados completos do usuário
export async function login(email, senha) {
  const resposta = await fetch(`${API_URL}/usuarios/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, senha }),
  })

  const dados = await resposta.json()

  if (!resposta.ok) {
    throw new Error(dados.message || 'Não foi possível entrar.')
  }

  // Guarda o token (crachá)
  localStorage.setItem('token', dados.access_token)

  // Pergunta "quem sou eu?" para pegar também os perfis (Coordenação, Docente...)
  const eu = await pedir('/usuarios/me')
  localStorage.setItem('usuario', JSON.stringify(eu))

  return eu
}

// Sair: apaga o token e os dados do usuário do navegador
export function sair() {
  localStorage.removeItem('token')
  localStorage.removeItem('usuario')
}

// Usuário logado: lê o nome, o e-mail e os perfis guardados no login
export function usuarioLogado() {
  const guardado = localStorage.getItem('usuario')
  return guardado ? JSON.parse(guardado) : null
}

// Permissão: só Coordenação e Secretaria podem criar avisos, reuniões, atas e documentos
export function podeCriar() {
  const perfis = usuarioLogado()?.perfis ?? []
  return perfis.some((perfil) => ['Coordenação', 'Secretaria'].includes(perfil.nome))
}

// ---------- Avisos ----------

// Lista todos os avisos (Mural)
export function listarAvisos() {
  return pedir('/avisos')
}

// Cria um aviso novo (formulário "+ Novo Aviso")
export function criarAviso(aviso) {
  return pedir('/avisos', {
    method: 'POST',
    body: JSON.stringify(aviso),
  })
}

// ---------- Cursos ----------

// Lista os cursos (para escolher o "Curso Destino")
export function listarCursos() {
  return pedir('/cursos')
}

// ---------- Reuniões ----------

// Lista as reuniões (GET /reunioes)
export function listarReunioes() {
  return pedir('/reunioes')
}

// Cria uma reunião (POST /reunioes)
export function criarReuniao(reuniao) {
  return pedir('/reunioes', {
    method: 'POST',
    body: JSON.stringify(reuniao),
  })
}

// Adiciona um participante na reunião (POST /reunioes/{id}/participantes)
export function adicionarParticipante(idReuniao, idUsuario) {
  return pedir(`/reunioes/${idReuniao}/participantes`, {
    method: 'POST',
    body: JSON.stringify({ id_usuario: idUsuario }),
  })
}

// ---------- Usuários ----------

// Lista os usuários (GET /usuarios), para achar os participantes pelo nome ou e-mail
export function listarUsuarios() {
  return pedir('/usuarios')
}

// ---------- Atas ----------

// Lista as atas (GET /atas)
export function listarAtas() {
  return pedir('/atas')
}

// Registra uma ata (POST /atas)
export function criarAta(ata) {
  return pedir('/atas', {
    method: 'POST',
    body: JSON.stringify(ata),
  })
}

// ---------- Documentos ----------

// Lista os documentos (GET /documentos)
export function listarDocumentos() {
  return pedir('/documentos')
}

// Publica um documento (POST /documentos/Coordenação, caminho do Swagger)
export function criarDocumento(documento) {
  return pedir('/documentos/Coordenação', {
    method: 'POST',
    body: JSON.stringify(documento),
  })
}