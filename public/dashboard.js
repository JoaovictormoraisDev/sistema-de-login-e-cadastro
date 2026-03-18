document.addEventListener('DOMContentLoaded', async () => {
  try {
    const response = await fetch('/api/usuario');
    
    if (!response.ok) {
      window.location.href = '/';
      return;
    }

    const usuario = await response.json();

    document.getElementById('nomeUsuario').textContent = usuario.nome;
    document.getElementById('emailUsuario').textContent = usuario.email;
    document.getElementById('dataUsuario').textContent = new Date(usuario.dataCriacao).toLocaleDateString('pt-BR');

  } catch (erro) {
    console.error('Erro:', erro);
    window.location.href = '/';
  }
});

document.getElementById('btnLogout').addEventListener('click', async () => {
  try {
    const response = await fetch('/api/logout', {
      method: 'POST'
    });

    if (response.ok) {
      window.location.href = '/';
    }
  } catch (erro) {
    console.error('Erro:', erro);
  }
});