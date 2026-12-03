import { Link } from 'react-router-dom'
import Menu from '../components/Menu'
import { sair, usuarioLogado } from '../api'

// Tela 6: Perfil
function Perfil() {
  // Dados de quem fez login (nome e e-mail vindos da API)
  const usuario = usuarioLogado()

  return (
    <>
      <main className="tela com-menu">
        {/* Título que só aparece no computador */}
        <h1 className="titulo-computador so-computador">Meu Perfil</h1>

        {/* No celular é a tela inteira; no computador vira um card branco no centro */}
        <div className="perfil">
          <Link to="/mural" className="voltar so-celular">← Voltar</Link>

          <img src="/img/avatar.png" alt="Foto do professor" className="avatar-grande" />

          <h2 className="nome-perfil">{usuario?.nome}</h2>
          <p className="email">{usuario?.email}</p>

          <div className="card card-perfil">
            <p>Perfil: {usuario?.perfis?.map((perfil) => perfil.nome).join(' / ')}</p>
            <p>Curso: Análise e Desenv. de Sistemas (ADS)</p>
            <p>Função: Membro do NDE</p>
          </div>

          {/* Sair: apaga o token e volta para o Login */}
          <Link to="/" className="botao-contorno" onClick={sair}><svg className="icone" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m16 17 5-5-5-5" /><path d="M21 12H9" /><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" /></svg>Sair da Conta</Link>
        </div>
      </main>

      {/* No Perfil o menu só aparece no computador (no celular o Figma não tem menu) */}
      <Menu soComputador />
    </>
  )
}

export default Perfil