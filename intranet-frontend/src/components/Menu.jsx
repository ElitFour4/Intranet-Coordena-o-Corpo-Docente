import { NavLink, Link } from 'react-router-dom'
import { usuarioLogado } from '../api'

// Menu: embaixo no celular, na lateral no computador.
// soComputador = true esconde o menu no celular (usado no Perfil).
function Menu({ soComputador = false }) {
  // Marca com a classe "ativo" o item da tela aberta
  const marcarAtivo = ({ isActive }) => (isActive ? 'ativo' : '')

  // Nome de quem fez login (aparece no pé do menu lateral)
  const usuario = usuarioLogado()

  return (
    <nav className={soComputador ? 'menu menu-so-computador' : 'menu'}>
      <div className="menu-logo so-computador"><img src="/img/logo.png" alt="IMPACTA" /></div>

      <NavLink to="/mural" className={marcarAtivo}>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8" /><path d="M3 10a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" /></svg>
        Início
      </NavLink>

      <NavLink to="/reunioes" className={marcarAtivo}>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M8 2v4" /><path d="M16 2v4" /><rect width="18" height="18" x="3" y="4" rx="2" /><path d="M3 10h18" /></svg>
        Reuniões
      </NavLink>

      <NavLink to="/atas" className={marcarAtivo}>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z" /><path d="M14 2v4a2 2 0 0 0 2 2h4" /><path d="M10 9H8" /><path d="M16 13H8" /><path d="M16 17H8" /></svg>
        Atas
      </NavLink>

      <NavLink to="/politicas" className={marcarAtivo}>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" /></svg>
        Políticas
      </NavLink>

      <Link to="/perfil" className="menu-usuario so-computador">
        <img src="/img/avatar.png" alt="Foto do professor" className="avatar" /> {usuario?.nome}
      </Link>
    </nav>
  )
}

export default Menu