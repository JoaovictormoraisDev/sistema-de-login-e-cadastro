document.getElementById('formCadastro').addEventListener('submit', async (e) => {
  e.preventDefault();

  const nome = document.getElementById('nome').value;
  const email = document.getElementById('email').value;
  const senha = document.getElementById('senha').value;
  const confirmarSenha = document.getElementById('confirmarSenha').value;
  const mensagemDiv = document.getElementById('mensagem');

  try {
    const response = await fetch('/api/cadastro', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ nome, email, senha, confirmarSenha })
    });

    const data = await response.json();

    if (!response.ok) {
      mensagemDiv.classList.remove('sucesso');
      mensagemDiv.classList.add('erro');
      mensagemDiv.textContent = data.erro;
      return;
    }

    mensagemDiv.classList.remove('erro');
    mensagemDiv.classList.add('sucesso');
    mensagemDiv.textContent = data.mensagem;

    document.getElementById('formCadastro').reset();

    setTimeout(() => {
      window.location.href = data.redirect;
    }, 1500);

  } catch (erro) {
    console.error('Erro:', erro);
    mensagemDiv.classList.remove('sucesso');
    mensagemDiv.classList.add('erro');
    mensagemDiv.textContent = 'Erro ao conectar com servidor';
  }
});