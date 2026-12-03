import { Navigate } from 'react-router-dom'

// Porteiro das telas internas: só deixa entrar quem fez login (tem token).
// Sem token, manda de volta para a tela de Login.
function RotaProtegida({ children }) {
  const token = localStorage.getItem('token')

  if (!token) {
    return <Navigate to="/" replace />
  }

  return children
}

export default RotaProtegida