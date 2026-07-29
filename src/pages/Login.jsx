function Login() {
  return (
    <main
      style={{
        maxWidth: "500px",
        margin: "60px auto",
        padding: "2rem",
        textAlign: "center",
      }}
    >
      <h1>Login</h1>

      <p>
        Esta funcionalidade estará disponível em uma futura versão do Super
        Trunfo Arena.
      </p>

      <form
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "16px",
          marginTop: "2rem",
        }}
      >
        <input type="email" placeholder="E-mail" disabled />

        <input type="password" placeholder="Senha" disabled />

        <button disabled>Entrar</button>
      </form>
    </main>
  );
}

export default Login;
