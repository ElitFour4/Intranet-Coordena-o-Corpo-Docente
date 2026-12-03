import { BrowserRouter, Routes, Route } from 'react-router-dom'
import RotaProtegida from './components/RotaProtegida'
import Login from './pages/Login'
import EsqueciSenha from './pages/EsqueciSenha'
import Mural from './pages/Mural'
import Reunioes from './pages/Reunioes'
import Atas from './pages/Atas'
import Politicas from './pages/Politicas'
import Perfil from './pages/Perfil'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Telas abertas: qualquer um acessa */}
        <Route path="/" element={<Login />} />
        <Route path="/esqueci-senha" element={<EsqueciSenha />} />

        {/* Telas internas: só com login (o porteiro confere o token) */}
        <Route path="/mural" element={<RotaProtegida><Mural /></RotaProtegida>} />
        <Route path="/reunioes" element={<RotaProtegida><Reunioes /></RotaProtegida>} />
        <Route path="/atas" element={<RotaProtegida><Atas /></RotaProtegida>} />
        <Route path="/politicas" element={<RotaProtegida><Politicas /></RotaProtegida>} />
        <Route path="/perfil" element={<RotaProtegida><Perfil /></RotaProtegida>} />
      </Routes>
    </BrowserRouter>
  )
}

export default App