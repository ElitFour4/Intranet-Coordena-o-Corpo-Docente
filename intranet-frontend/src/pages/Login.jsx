import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { login } from '../api'

// Tela 1: Login
function Login() {
  const navigate = useNavigate()

  // Guardam o que a pessoa digita e o estado da tela
  const [email, setEmail] = useState('')
  const [senha, setSenha] = useState('')
  const [erro, setErro] = useState('')
  const [carregando, setCarregando] = useState(false)

  // Roda quando clica em Entrar
  async function entrar(evento) {
    evento.preventDefault() // não deixa a página recarregar
    setErro('')
    setCarregando(true)

    try {
      await login(email, senha) // pede o login para a API
      navigate('/mural')        // deu certo: vai para o Mural
    } catch (e) {
      setErro(e.message)        // deu errado: mostra a mensagem da API
    } finally {
      setCarregando(false)
    }
  }

  return (
    <main className="tela login">
      <div className="logo"><img src="/img/logo.png" alt="IMPACTA" /></div>

      <form onSubmit={entrar}>
        <label htmlFor="email">E-mail institucional</label>
        <input
          type="email" id="email" name="email" placeholder="carlos.silva@impacta.edu.br"
          value={email} onChange={(e) => setEmail(e.target.value)} required
        />

        <label htmlFor="senha">Senha</label>
        <input
          type="password" id="senha" name="senha" placeholder="Digite sua senha"
          value={senha} onChange={(e) => setSenha(e.target.value)} required
        />

        {/* Mensagem de erro (só aparece se a API recusar) */}
        {erro && <p style={{ color: '#DC2626', fontSize: 12, marginBottom: 12 }}>{erro}</p>}

        <button type="submit" className="botao" disabled={carregando}>
          {carregando ? 'Entrando...' : 'Entrar'}
        </button>
      </form>

      <Link to="/esqueci-senha" className="esqueci">Esqueci minha senha</Link>
    </main>
  )
}

export default Login