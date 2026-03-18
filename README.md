# 🔐 Sistema de Login e Cadastro com Node.js e MySQL

Um projeto completo de autenticação desenvolvido com **Node.js**, **Express** e **MySQL** para fins educacionais. Sistema robusto de login e cadastro com hash de senhas, sessões persistentes e banco de dados relacional.

[![Node.js](https://img.shields.io/badge/Node.js-v16-green?logo=node.js)](https://nodejs.org/)
[![Express](https://img.shields.io/badge/Express-4.18-black?logo=express)](https://expressjs.com/)
[![MySQL](https://img.shields.io/badge/MySQL-8.0-blue?logo=mysql)](https://www.mysql.com/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

## ✨ Funcionalidades

✅ **Cadastro de usuários** com validação robusta  
✅ **Login seguro** com hash de senha (bcryptjs)  
✅ **Sessões persistentes** com express-session  
✅ **Dashboard protegido** apenas para usuários autenticados  
✅ **Logout** com destruição de sessão  
✅ **Design responsivo** e moderno (CSS Gradient)  
✅ **Mensagens de erro/sucesso** dinâmicas  
✅ **Integração com MySQL** usando mysql2/promise  
✅ **Pool de conexões** para melhor performance  

## 🛠️ Tecnologias Utilizadas

- **Backend:** Node.js + Express.js
- **Banco de Dados:** MySQL
- **Autenticação:** bcryptjs + express-session
- **Frontend:** HTML5 + CSS3 + JavaScript (Fetch API)
- **Variáveis de Ambiente:** dotenv

## 📁 Estrutura do Projeto

```
sistema-autenticacao/
├── src/
│   ├── server.js          # Servidor principal e rotas
│   ├── db.js              # Configuração do pool MySQL
│   ├── package.json       # Dependências do projeto
│   └── .env               # Variáveis de ambiente (não commitar)
├── public/
│   ├── login.html         # Página de login
│   ├── cadastro.html      # Página de cadastro
│   ├── dashboard.html     # Dashboard do usuário
│   ├── styles.css         # Estilos globais
│   ├── login.js           # Lógica do login (Frontend)
│   ├── cadastro.js        # Lógica do cadastro (Frontend)
│   └── dashboard.js       # Lógica do dashboard (Frontend)
├── README.md              # Documentação
└── .gitignore            # Arquivos ignorados pelo Git
```

## 🚀 Como Instalar

### Pré-requisitos
- Node.js (v14+)
- MySQL (v5.7+)
- npm

### 1. Clonar o Repositório
```bash
git clone https://github.com/seu-usuario/sistema-autenticacao.git
cd sistema-autenticacao
```

### 2. Instalar Dependências
```bash
cd src
npm install
```

### 3. Configurar Banco de Dados

Abra o MySQL e execute:
```sql
CREATE DATABASE sistema_autenticacao;

USE sistema_autenticacao;

CREATE TABLE usuarios (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nome VARCHAR(255) NOT NULL,
  email VARCHAR(255) NOT NULL UNIQUE,
  senha VARCHAR(255) NOT NULL,
  data_criacao TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  data_atualizacao TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX idx_email (email)
);
```

### 4. Configurar Variáveis de Ambiente

Crie um arquivo `.env` na pasta `src`:

```env
PORT=3000
NODE_ENV=development

SESSION_SECRET=seu_secret_super_secreto_aqui_mude_em_producao

DB_HOST=localhost
DB_USER=root
DB_PASSWORD=sua_senha
DB_NAME=sistema_autenticacao
DB_PORT=3306
```

### 5. Iniciar o Servidor

```bash
npm run dev
```

O servidor estará rodando em `http://localhost:3000`

## 📖 Como Usar

### 1. Cadastro
- Acesse `http://localhost:3000/cadastro`
- Preencha o formulário com:
  - Nome completo
  - Email válido
  - Senha (mínimo 6 caracteres)
- Clique em **Cadastrar**

### 2. Login
- Acesse `http://localhost:3000`
- Insira email e senha cadastrados
- Clique em **Entrar**

### 3. Dashboard
- Após login bem-sucedido, você verá suas informações
- Visualize seus dados de perfil
- Clique em **Sair** para fazer logout e retornar ao login

## 🔒 Segurança

- ✅ Senhas criptografadas com bcryptjs (salt rounds: 10)
- ✅ Sessões com httpOnly cookies (não acessível via JavaScript)
- ✅ Validação de dados no backend e frontend
- ✅ Proteção de rotas (autenticação obrigatória no dashboard)
- ✅ Prepared statements para prevenir SQL injection
- ✅ Pool de conexões para melhor gerenciamento
- ✅ Variáveis de ambiente para dados sensíveis

## 📊 Endpoints da API

### Autenticação
| Método | Rota | Descrição |
|--------|------|-----------|
| GET | `/` | Página de login |
| GET | `/cadastro` | Página de cadastro |
| GET | `/dashboard` | Dashboard (protegido) |
| POST | `/api/cadastro` | Registrar novo usuário |
| POST | `/api/login` | Fazer login |
| POST | `/api/logout` | Fazer logout |

### Usuário
| Método | Rota | Descrição |
|--------|------|-----------|
| GET | `/api/usuario` | Obter dados do usuário logado |

## 🎓 O que você vai aprender

- ✅ Criar servidor backend com Express.js
- ✅ Autenticação com sessões HTTP
- ✅ Criptografia de senhas com bcryptjs
- ✅ Validação de dados no backend
- ✅ Conexão com banco de dados MySQL
- ✅ Operações CRUD em SQL
- ✅ Pool de conexões para performance
- ✅ Proteção de rotas com middlewares
- ✅ Requisições AJAX com Fetch API
- ✅ Manipulação do DOM com JavaScript
- ✅ Tratamento robusto de erros

## 🧪 Testando a Aplicação

### Usuário de Teste
```
Email: teste@email.com
Senha: 123456
```

### Casos de Uso
- ✅ Cadastro com validação de campos
- ✅ Prevenção de email duplicado
- ✅ Login com credenciais inválidas
- ✅ Acesso ao dashboard apenas autenticado
- ✅ Logout e destruição de sessão

## 🚀 Próximas Melhorias

- [ ] Validação de email com token de confirmação
- [ ] Recuperação de senha via email
- [ ] Autenticação com OAuth (Google, GitHub)
- [ ] Upload de foto de perfil
- [ ] Dashboard com edição de perfil
- [ ] Sistema de roles (admin, user)
- [ ] Rate limiting para tentativas de login
- [ ] Testes unitários com Jest
- [ ] Deploy em produção (Heroku, AWS, Railway)
- [ ] Helmet para segurança HTTP headers
- [ ] CORS configurado
- [ ] Documentação de API com Swagger

## 📝 Scripts Disponíveis

Na pasta `src`:

```bash
# Iniciar servidor em desenvolvimento (com auto-reload via nodemon)
npm run dev

# Iniciar servidor em produção
npm start
```

## 📦 Dependências

```json
{
  "express": "^4.18.2",
  "bcryptjs": "^2.4.3",
  "express-session": "^1.17.3",
  "mysql2": "^3.6.0",
  "dotenv": "^16.0.3"
}
```

## 🐛 Troubleshooting

### Erro: "mysql: command not found"
MySQL não está instalado ou não está no PATH. [Baixe aqui](https://dev.mysql.com/downloads/mysql/)

### Erro: "Access denied for user 'root'"
Verifique suas credenciais no arquivo `.env`

### Erro: "Unknown database 'sistema_autenticacao'"
Você precisa criar o banco de dados manualmente ou executar o script SQL

### Porta 3000 já em uso
Mude a porta no `.env`: `PORT=3001`

### CSS não está carregando
Verifique se os caminhos dos arquivos estão corretos e use `/arquivo.css` com barra inicial

## 🤝 Contribuindo

Contribuições são bem-vindas! Sinta-se livre para:
1. Fazer um fork do projeto
2. Criar uma branch para sua feature (`git checkout -b feature/AmazingFeature`)
3. Commit suas mudanças (`git commit -m 'Add some AmazingFeature'`)
4. Push para a branch (`git push origin feature/AmazingFeature`)
5. Abrir um Pull Request

## 📄 Licença

Este projeto é licenciado sob a **MIT License** - veja o arquivo [LICENSE](LICENSE) para detalhes.

## 👨‍💻 Autor

**João Victor Morais**  
- [GitHub](https://github.com/JoaovictormoraisDev)
- [LinkedIn](https://linkedin.com/in/seu-perfil)

## 📧 Suporte

Se tiver dúvidas, sugestões ou encontrar bugs, abra uma [issue](https://github.com/seu-usuario/sistema-autenticacao/issues).

## 📚 Recursos Úteis

- [Documentação Express.js](https://expressjs.com/)
- [Documentação MySQL2](https://github.com/sidorares/node-mysql2)
- [Documentação bcryptjs](https://github.com/dcodeIO/bcrypt.js)
- [Documentação Express Session](https://github.com/expressjs/session)
- [OWASP - Autenticação](https://owasp.org/www-community/attacks/authentication)

---

**⭐ Se este projeto foi útil para você, deixe uma star!**

Desenvolvido com ❤️ por [João Victor Morais](https://github.com/JoaovictormoraisDev)
