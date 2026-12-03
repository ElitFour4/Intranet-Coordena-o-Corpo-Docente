import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import Menu from '../components/Menu'
import { iconeDoc } from '../components/Icones'
import { podeCriar, listarAtas, criarAta, listarReunioes } from '../api'

// Meses por extenso para mostrar "10 de Outubro", como no Figma
const MESES = ['Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho', 'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro']

// Mostra a data da API como "10 de Outubro"
function formatarData(iso) {
  const d = new Date(iso)
  return `${d.getDate()} de ${MESES[d.getMonth()]}`
}

// Tela 4: Atas de Reuniões
function Atas() {
  // Só Coordenação e Secretaria veem o botão "+ Nova Ata"
  const pode = podeCriar()

  // Dados que vêm da API
  const [atas, setAtas] = useState([])
  const [reunioes, setReunioes] = useState([])

  // Campos do formulário "Registrar Ata"
  const [reuniaoVinculada, setReuniaoVinculada] = useState('')
  const [conteudo, setConteudo] = useState('')

  // Busca as atas e as reuniões na API
  async function carregar() {
    try {
      setAtas(await listarAtas())
      setReunioes(await listarReunioes())
    } catch (e) {
      console.error('Erro ao carregar as atas:', e.message)
    }
  }

  // Roda uma vez, quando a tela abre
  useEffect(() => {
    carregar()
  }, [])

  // Reunião de uma ata (pelo id_reuniao)
  function reuniaoDaAta(ata) {
    return reunioes.find((r) => r.id_reuniao === ata.id_reuniao)
  }

  // Roda quando clica em "Salvar Ata"
  async function salvar(evento) {
    evento.preventDefault() // não deixa a página recarregar

    // A API pede o código da reunião (id_reuniao): procura a reunião pelo título digitado
    const reuniao = reunioes.find(
      (r) => r.titulo.toLowerCase() === reuniaoVinculada.trim().toLowerCase()
    )

    try {
      await criarAta({
        id_reuniao: reuniao ? reuniao.id_reuniao : reuniaoVinculada,
        conteudo,
      })

      // Deu certo: limpa o formulário, fecha a janela e atualiza a lista
      setReuniaoVinculada('')
      setConteudo('')
      window.location.hash = ''
      carregar()
    } catch (e) {
      console.error('Erro ao salvar a ata:', e.message)
    }
  }

  return (
    <>
      <main className="tela com-menu">
        <header className="cabecalho">
          <h1>Atas de Reuniões</h1>
          <Link to="/perfil"><img src="/img/avatar.png" alt="Foto do professor" className="avatar" /></Link>
          {/* Busca no cabeçalho: só no computador */}
          <input type="search" className="busca busca-pequena so-computador" placeholder="Pesquisar atas..." />
          {/* Botão no cabeçalho: só no computador */}
          {pode && <a href="#nova-ata" className="botao botao-pequeno so-computador">+ Nova Ata</a>}
        </header>

        {/* Botão largo embaixo do título: só no celular */}
        {pode && <a href="#nova-ata" className="botao so-celular">+ Nova Ata</a>}

        {/* Busca larga embaixo do título: só no celular */}
        <input type="search" className="busca so-celular" placeholder="Pesquisar atas..." />

        <h2 className="secao">Atas Recentes</h2>

        {/* Atas que vêm da API */}
        {atas.map((ata) => {
          const reuniao = reuniaoDaAta(ata)
          return (
            <div className="card card-doc" key={ata.id_ata}>
              <div>
                <strong>Ata {reuniao?.titulo}</strong>
                Realizada a {formatarData(reuniao ? reuniao.data_inicio : ata.data_criacao)}
              </div>
              <span><a href="#" className="link-doc">{iconeDoc}Visualizar Documento</a></span>
            </div>
          )
        })}
      </main>

      <Menu />

      {/* Modal Nova Ata (tabela ata: id_reuniao, conteudo) */}
      <div id="nova-ata" className="modal">
        <div className="modal-caixa formulario">
          <div className="modal-topo">
            <a href="#" className="seta-voltar so-celular">←</a>
            <h2>Registrar Ata</h2>
            <a href="#" className="modal-fechar so-computador" aria-label="Fechar">×</a>
          </div>

          <form onSubmit={salvar}>
            <label htmlFor="ata-reuniao">Reunião Vinculada</label>
            <input
              type="text" id="ata-reuniao" name="id_reuniao" placeholder="Selecione a reunião"
              required
              value={reuniaoVinculada} onChange={(e) => setReuniaoVinculada(e.target.value)}
            />

            <label htmlFor="ata-conteudo">Conteúdo / Deliberações</label>
            <textarea
              id="ata-conteudo" name="conteudo" className="grande" placeholder="Registre os pontos discutidos e decisões tomadas..."
              required
              value={conteudo} onChange={(e) => setConteudo(e.target.value)}
            />

            <button type="submit" className="botao">Salvar Ata</button>
          </form>
        </div>
      </div>
    </>
  )
}

export default Atas
