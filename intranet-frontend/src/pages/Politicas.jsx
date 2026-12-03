import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import Menu from '../components/Menu'
import { iconeDoc } from '../components/Icones'
import { podeCriar, listarDocumentos, criarDocumento } from '../api'

// Meses por extenso para mostrar "Agosto/2026", como no Figma
const MESES = ['Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho', 'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro']

// Mostra a data da API como "Agosto/2026"
function formatarMesAno(iso) {
  const d = new Date(iso)
  return `${MESES[d.getMonth()]}/${d.getFullYear()}`
}

// Tela 5: Políticas Internas
function Politicas() {
  // Só Coordenação e Secretaria veem o botão "+ Novo Documento"
  const pode = podeCriar()

  // Documentos que vêm da API
  const [documentos, setDocumentos] = useState([])

  // Campos do formulário "Novo Documento"
  const [titulo, setTitulo] = useState('')
  const [categoria, setCategoria] = useState('')
  const [descricao, setDescricao] = useState('')
  const [arquivoUrl, setArquivoUrl] = useState('')

  // Busca os documentos na API
  async function carregar() {
    try {
      setDocumentos(await listarDocumentos())
    } catch (e) {
      console.error('Erro ao carregar os documentos:', e.message)
    }
  }

  // Roda uma vez, quando a tela abre
  useEffect(() => {
    carregar()
  }, [])

  // Roda quando clica em "Publicar Documento"
  async function publicar(evento) {
    evento.preventDefault() // não deixa a página recarregar

    try {
      await criarDocumento({
        titulo,
        arquivo_url: arquivoUrl,
        categoria: categoria || undefined, // vazio = não manda
        descricao: descricao || undefined, // vazio = não manda
      })

      // Deu certo: limpa o formulário, fecha a janela e atualiza a lista
      setTitulo('')
      setCategoria('')
      setDescricao('')
      setArquivoUrl('')
      window.location.hash = ''
      carregar()
    } catch (e) {
      console.error('Erro ao publicar o documento:', e.message)
    }
  }

  return (
    <>
      <main className="tela com-menu">
        <header className="cabecalho">
          <h1>Políticas Internas</h1>
          <Link to="/perfil"><img src="/img/avatar.png" alt="Foto do professor" className="avatar" /></Link>
          {/* Busca no cabeçalho: só no computador */}
          <input type="search" className="busca busca-pequena so-computador" placeholder="Pesquisar procedimentos..." />
          {/* Botão no cabeçalho: só no computador */}
          {pode && <a href="#novo-documento" className="botao botao-pequeno so-computador">+ Novo Documento</a>}
        </header>

        {/* Botão largo embaixo do título: só no celular */}
        {pode && <a href="#novo-documento" className="botao so-celular">+ Novo Documento</a>}

        {/* Busca larga embaixo do título: só no celular */}
        <input type="search" className="busca so-celular" placeholder="Pesquisar procedimentos..." />

        <h2 className="secao">Documentos Institucionais</h2>

        {/* Lista: um embaixo do outro no celular, 3 lado a lado no computador (vem da API) */}
        <div className="lista-cards tres-colunas">
          {documentos.map((documento) => (
            <div className="card" key={documento.id_documento}>
              <strong>{documento.titulo}</strong>
              Atualizado em {formatarMesAno(documento.data_publicacao)}<br />
              <a href={documento.arquivo_url} target="_blank" rel="noreferrer" className="link-doc">{iconeDoc}Visualizar Documento</a>
            </div>
          ))}
        </div>
      </main>

      <Menu />

      {/* Modal Novo Documento (tabela documento: titulo, categoria, descricao, arquivo_url) */}
      <div id="novo-documento" className="modal">
        <div className="modal-caixa formulario">
          <div className="modal-topo">
            <a href="#" className="seta-voltar so-celular">←</a>
            <h2>Novo Documento</h2>
            <a href="#" className="modal-fechar so-computador" aria-label="Fechar">×</a>
          </div>

          <form onSubmit={publicar}>
            <label htmlFor="doc-titulo">Título do Documento</label>
            <input
              type="text" id="doc-titulo" name="titulo" placeholder="Manual de Avaliação Docente"
              maxLength={200} required
              value={titulo} onChange={(e) => setTitulo(e.target.value)}
            />

            <label htmlFor="doc-categoria">Categoria</label>
            <input
              type="text" id="doc-categoria" name="categoria" placeholder="Acadêmico / Avaliação"
              maxLength={100}
              value={categoria} onChange={(e) => setCategoria(e.target.value)}
            />

            <label htmlFor="doc-descricao">Descrição</label>
            <textarea
              id="doc-descricao" name="descricao" placeholder="Resumo das diretrizes e normas do documento..."
              value={descricao} onChange={(e) => setDescricao(e.target.value)}
            />

            <label htmlFor="doc-arquivo">Arquivo PDF ou Link</label>
            <input
              type="text" id="doc-arquivo" name="arquivo_url" placeholder="📎 Selecionar arquivo ou colar URL..."
              required
              value={arquivoUrl} onChange={(e) => setArquivoUrl(e.target.value)}
            />

            <button type="submit" className="botao">Publicar Documento</button>
          </form>
        </div>
      </div>
    </>
  )
}

export default Politicas
