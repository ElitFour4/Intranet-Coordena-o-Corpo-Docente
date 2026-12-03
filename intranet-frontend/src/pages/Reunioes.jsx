import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import Menu from '../components/Menu'
import { podeCriar, listarReunioes, criarReuniao, listarUsuarios, adicionarParticipante } from '../api'

// Ícones do card de reunião: relógio (horário) e câmera (local)
const iconeRelogio = (
  <svg className="icone" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" /></svg>
)
const iconeCamera = (
  <svg className="icone" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m16 13 5.223 3.482a.5.5 0 0 0 .777-.416V7.87a.5.5 0 0 0-.752-.432L16 10.5" /><rect x="2" y="6" width="14" height="12" rx="2" /></svg>
)

// Meses abreviados para mostrar "12 de Nov", como no Figma
const MESES = ['Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun', 'Jul', 'Ago', 'Set', 'Out', 'Nov', 'Dez']

// Converte o que a pessoa digita ("18/11/2026 14:00") para o formato da API (data e hora ISO)
function paraISO(texto) {
  const partes = texto.trim().match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})\s+(\d{1,2}):(\d{2})$/)
  if (!partes) return texto // fora do formato: manda como está e a API responde
  const [, dia, mes, ano, hora, minuto] = partes
  return new Date(ano, mes - 1, dia, hora, minuto).toISOString()
}

// Mostra a data da API como "12 de Nov"
function formatarDia(iso) {
  const d = new Date(iso)
  return `${d.getDate()} de ${MESES[d.getMonth()]}`
}

// Mostra a hora da API como "14:00"
function formatarHora(iso) {
  const d = new Date(iso)
  return `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`
}

// Tela 3: Reuniões
function Reunioes() {
  // Só Coordenação e Secretaria veem o botão "+ Agendar Reunião"
  const pode = podeCriar()

  // Reuniões que vêm da API
  const [reunioes, setReunioes] = useState([])

  // Campos do formulário "Nova Reunião"
  const [titulo, setTitulo] = useState('')
  const [inicio, setInicio] = useState('')
  const [termino, setTermino] = useState('')
  const [sala, setSala] = useState('')
  const [participantes, setParticipantes] = useState('')
  const [pauta, setPauta] = useState('')

  // Busca as reuniões na API
  async function carregar() {
    try {
      setReunioes(await listarReunioes())
    } catch (e) {
      console.error('Erro ao carregar as reuniões:', e.message)
    }
  }

  // Roda uma vez, quando a tela abre
  useEffect(() => {
    carregar()
  }, [])

  // Roda quando clica em "Confirmar Agendamento"
  async function agendar(evento) {
    evento.preventDefault() // não deixa a página recarregar

    try {
      // 1) Cria a reunião (POST /reunioes)
      const reuniao = await criarReuniao({
        titulo,
        data_inicio: paraISO(inicio),
        data_fim: paraISO(termino),
        local: sala || undefined,   // vazio = não manda
        pauta: pauta || undefined,  // vazio = não manda
      })

      // 2) Participantes: nomes ou e-mails separados por vírgula
      const nomes = participantes.split(',').map((n) => n.trim().toLowerCase()).filter(Boolean)

      if (nomes.length > 0) {
        const usuarios = await listarUsuarios() // GET /usuarios

        for (const nome of nomes) {
          const usuario = usuarios.find(
            (u) => u.nome?.toLowerCase() === nome || u.email?.toLowerCase() === nome
          )
          // Só envia quem está cadastrado (POST /reunioes/{id}/participantes)
          if (usuario) {
            await adicionarParticipante(reuniao.id_reuniao, usuario.id_usuario)
          }
        }
      }

      // Deu certo: limpa o formulário, fecha a janela e atualiza a lista
      setTitulo('')
      setInicio('')
      setTermino('')
      setSala('')
      setParticipantes('')
      setPauta('')
      window.location.hash = ''
      carregar()
    } catch (e) {
      console.error('Erro ao agendar a reunião:', e.message)
    }
  }

  return (
    <>
      <main className="tela com-menu">
        <header className="cabecalho">
          <h1>Reuniões</h1>
          <Link to="/perfil"><img src="/img/avatar.png" alt="Foto do professor" className="avatar" /></Link>
          {/* Botão no cabeçalho: só no computador */}
          {pode && <a href="#agendar-reuniao" className="botao botao-pequeno so-computador">+ Agendar Reunião</a>}
        </header>

        {/* Botão largo embaixo do título: só no celular */}
        {pode && <a href="#agendar-reuniao" className="botao so-celular">+ Agendar Reunião</a>}

        <h2 className="secao">Próximas Reuniões</h2>

        {/* Lista: um embaixo do outro no celular, lado a lado no computador (vem da API) */}
        <div className="lista-cards">
          {reunioes.map((reuniao) => (
            <div className="card" key={reuniao.id_reuniao}>
              <strong>{reuniao.titulo}</strong>
              {formatarDia(reuniao.data_inicio)} • {formatarHora(reuniao.data_inicio)} às {formatarHora(reuniao.data_fim)} {iconeRelogio}<br />
              {reuniao.local && <>{reuniao.local} {iconeCamera}</>}
            </div>
          ))}
        </div>
      </main>

      <Menu />

      {/* Modal Agendar Reunião (tabelas reuniao e participante_reuniao) */}
      <div id="agendar-reuniao" className="modal">
        <div className="modal-caixa formulario">
          <div className="modal-topo">
            <a href="#" className="seta-voltar so-celular">←</a>
            <h2>Nova Reunião</h2>
            <a href="#" className="modal-fechar so-computador" aria-label="Fechar">×</a>
          </div>

          <form onSubmit={agendar}>
            <label htmlFor="reuniao-titulo">Título da Reunião</label>
            <input
              type="text" id="reuniao-titulo" name="titulo" placeholder="Reunião de Colegiado ADS"
              maxLength={200} required
              value={titulo} onChange={(e) => setTitulo(e.target.value)}
            />

            {/* Início e Término lado a lado */}
            <div className="linha">
              <div>
                <label htmlFor="reuniao-inicio">Início</label>
                <input
                  type="text" id="reuniao-inicio" name="inicio" placeholder="18/11/2026 14:00"
                  required
                  value={inicio} onChange={(e) => setInicio(e.target.value)}
                />
              </div>
              <div>
                <label htmlFor="reuniao-termino">Término</label>
                <input
                  type="text" id="reuniao-termino" name="termino" placeholder="18/11/2026 15:30"
                  required
                  value={termino} onChange={(e) => setTermino(e.target.value)}
                />
              </div>
            </div>

            <label htmlFor="reuniao-sala">Sala</label>
            <input
              type="text" id="reuniao-sala" name="sala" placeholder="Google Meet"
              maxLength={200}
              value={sala} onChange={(e) => setSala(e.target.value)}
            />

            <label htmlFor="reuniao-participantes">Participantes</label>
            <input
              type="text" id="reuniao-participantes" name="participantes" placeholder="Docentes do curso de ADS"
              value={participantes} onChange={(e) => setParticipantes(e.target.value)}
            />

            <label htmlFor="reuniao-pauta">Pauta da Reunião</label>
            <textarea
              id="reuniao-pauta" name="pauta" placeholder="Descreva os tópicos da pauta..."
              value={pauta} onChange={(e) => setPauta(e.target.value)}
            />

            <button type="submit" className="botao">Confirmar Agendamento</button>
          </form>
        </div>
      </div>
    </>
  )
}

export default Reunioes
