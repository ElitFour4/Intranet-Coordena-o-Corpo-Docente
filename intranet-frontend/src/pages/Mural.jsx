import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import Menu from '../components/Menu'
import { podeCriar, listarAvisos, criarAviso, listarCursos } from '../api'

// Ícones dos avisos: alerta (Todos os Cursos) e livro (aviso de um curso)
const iconeAlerta = (
  <svg className="icone icone-alerta" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3" /><path d="M12 9v4" /><path d="M12 17h.01" /></svg>
)
const iconeLivro = (
  <svg className="icone icone-livro" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 7v14" /><path d="M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z" /></svg>
)

// Tela 2: Mural - Home
function Mural() {
  // Só Coordenação e Secretaria veem o botão "+ Novo Aviso"
  const pode = podeCriar()

  // Dados que vêm da API
  const [avisos, setAvisos] = useState([])
  const [cursos, setCursos] = useState([])

  // Campos do formulário "+ Novo Aviso"
  const [titulo, setTitulo] = useState('')
  const [cursoDestino, setCursoDestino] = useState('') // vazio = Todos os Cursos
  const [dataExpiracao, setDataExpiracao] = useState('')
  const [conteudo, setConteudo] = useState('')

  // Busca os avisos e os cursos na API
  async function carregar() {
    try {
      setAvisos(await listarAvisos())
      setCursos(await listarCursos())
    } catch (e) {
      console.error('Erro ao carregar o Mural:', e.message)
    }
  }

  // Roda uma vez, quando a tela abre
  useEffect(() => {
    carregar()
  }, [])

  // Nome do curso de um aviso (sem curso = Todos os Cursos)
  function nomeDoCurso(aviso) {
    const curso = cursos.find((c) => c.id_curso === aviso.id_curso)
    return curso ? curso.nome : 'Todos os Cursos'
  }

  // Roda quando clica em "Publicar Aviso"
  async function publicar(evento) {
    evento.preventDefault() // não deixa a página recarregar

    // A API pede o código do curso (id_curso): procura o curso pelo nome digitado
    const curso = cursos.find(
      (c) => c.nome.toLowerCase() === cursoDestino.trim().toLowerCase()
    )

    try {
      await criarAviso({
        titulo,
        conteudo,
        data_expiracao: dataExpiracao || undefined, // vazio = não manda
        id_curso: curso ? curso.id_curso : undefined, // sem curso = Todos os Cursos
      })

      // Deu certo: limpa o formulário, fecha a janela e atualiza a lista
      setTitulo('')
      setCursoDestino('')
      setDataExpiracao('')
      setConteudo('')
      window.location.hash = ''
      carregar()
    } catch (e) {
      console.error('Erro ao publicar o aviso:', e.message)
    }
  }

  return (
    <>
      <main className="tela com-menu">
        <header className="cabecalho">
          <h1>Olá, Professor!</h1>
          <Link to="/perfil"><img src="/img/avatar.png" alt="Foto do professor" className="avatar" /></Link>
          {/* Botão que só aparece no computador: abre o modal Novo Aviso */}
          {pode && <a href="#novo-aviso" className="botao botao-pequeno so-computador">+ Novo Aviso</a>}
        </header>

        {/* Botão largo embaixo do título: só no celular */}
        {pode && <a href="#novo-aviso" className="botao so-celular">+ Novo Aviso</a>}

        <div className="mural-grade">
          {/* Calendário: em cima no celular, à direita no computador */}
          <section className="calendario">
            <h2 className="secao so-computador">Calendário Letivo</h2>
            <div className="card">
              <strong>Hoje, 07 de Nov</strong>
              Nenhuma substituição pendente
            </div>
          </section>

          {/* Avisos: embaixo no celular, à esquerda no computador (vêm da API) */}
          <section className="avisos">
            <h2 className="secao">Avisos Recentes</h2>

            {avisos.map((aviso, i) => (
              <div className="card card-aviso" key={aviso.id_aviso ?? aviso.id ?? i}>
                <span className="badge">{nomeDoCurso(aviso)}</span>
                <p className="aviso-texto">{aviso.id_curso ? iconeLivro : iconeAlerta}{aviso.titulo}</p>
              </div>
            ))}
          </section>
        </div>
      </main>

      <Menu />

      {/* Modal Novo Aviso (tabela aviso: titulo, id_curso, data_expiracao, conteudo) */}
      <div id="novo-aviso" className="modal">
        <div className="modal-caixa formulario">
          <div className="modal-topo">
            <a href="#" className="seta-voltar so-celular">←</a>
            <h2>Novo Aviso</h2>
            <a href="#" className="modal-fechar so-computador" aria-label="Fechar">×</a>
          </div>

          <form onSubmit={publicar}>
            <label htmlFor="aviso-titulo">Título do Aviso</label>
            <input
              type="text" id="aviso-titulo" name="titulo" placeholder="Manutenção nos laboratórios"
              maxLength={200} required
              value={titulo} onChange={(e) => setTitulo(e.target.value)}
            />

            <label htmlFor="aviso-curso">Curso Destino</label>
            <input
              type="text" id="aviso-curso" name="id_curso" placeholder="Todos os Cursos"
              value={cursoDestino} onChange={(e) => setCursoDestino(e.target.value)}
            />

            <label htmlFor="aviso-data">Data de Expiração</label>
            <input
              type="text" id="aviso-data" name="data_expiracao" placeholder="15/11/2026"
              value={dataExpiracao} onChange={(e) => setDataExpiracao(e.target.value)}
            />

            <label htmlFor="aviso-conteudo">Conteúdo do Aviso</label>
            <textarea
              id="aviso-conteudo" name="conteudo" placeholder="Escreva os detalhes do comunicado..."
              required
              value={conteudo} onChange={(e) => setConteudo(e.target.value)}
            />

            <button type="submit" className="botao">Publicar Aviso</button>
          </form>
        </div>
      </div>
    </>
  )
}

export default Mural
