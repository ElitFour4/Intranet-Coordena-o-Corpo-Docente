import { Link } from 'react-router-dom'

// Tela 1.1: Esqueci a Senha
function EsqueciSenha() {
  return (
    <main className="tela login recuperar">
      <Link to="/" className="voltar">← Voltar</Link>

      <div className="logo"><img src="/img/logo.png" alt="IMPACTA" /></div>

      <h1 className="titulo-pagina">Recuperar Senha</h1>
      <p className="descricao">Informe seu e-mail institucional para redefinir sua senha.</p>

      <form>
        <label htmlFor="email">E-mail institucional</label>
        <input type="email" id="email" name="email" placeholder="carlos.silva@impacta.edu.br" />

        <button type="submit" className="botao">Enviar Link</button>
      </form>
    </main>
  )
}

export default EsqueciSenha