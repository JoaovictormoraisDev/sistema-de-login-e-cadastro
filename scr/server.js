const express = require("express")
const bcrypt = require("bcryptjs")
const session = require("express-session")
const path = require("path")
require('dotenv').config();

// ✅ IMPORTAR POOL DO db.js
const pool = require('./db');

const app = express()

//configurando middleware
app.use(express.static(path.join(__dirname, "../public")));
app.use(express.urlencoded({extended: false}));
app.use(express.json());

app.use(session({
    secret: "secret_super",
    resave: false,
    saveUninitialized: false,
    cookie: {
        secure: false,
        httpOnly: true,
        maxAge: 1000 * 60 * 60 * 24
    }
}));

//criando rotas http
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, "../public", "login.html"))
});

app.get('/cadastro', (req, res) => {
    res.sendFile(path.join(__dirname, '../public', 'cadastro.html'));
});

app.get('/dashboard', (req, res) => {
    if (!req.session.userId) {
        return res.redirect('/');
    }
    res.sendFile(path.join(__dirname, '../public', 'dashboard.html'));
});

//rota cadastro
app.post('/api/cadastro', async (req, res) => {
    let connection;
    try {
        console.log('📝 1. Recebendo dados:', req.body);

        const { nome, email, senha, confirmarSenha } = req.body;

        if (!nome || !email || !senha || !confirmarSenha) {
            console.log('❌ Campos vazios!');
            return res.status(400).json({ 
                erro: 'Preencha todos os campos' 
            });
        }

        if (senha !== confirmarSenha) {
            console.log('❌ Senhas diferentes!');
            return res.status(400).json({ 
                erro: 'As senhas não conferem' 
            });
        }

        if (senha.length < 6) {
            console.log('❌ Senha muito curta!');
            return res.status(400).json({ 
                erro: 'Senha deve ter pelo menos 6 caracteres' 
            });
        }

        console.log('🔗 2. Pegando conexão do pool...');
        connection = await pool.getConnection();
        console.log('✅ Conexão obtida!');

        console.log('🔍 3. Procurando email existente:', email);
        const [usuariosExistentes] = await connection.execute(
            'SELECT email FROM usuarios WHERE email = ?',
            [email]
        );

        if (usuariosExistentes.length > 0) {
            console.log('❌ Email já existe!');
            return res.status(400).json({ 
                erro: 'Este email já está cadastrado' 
            });
        }

        console.log('🔐 4. Criptografando senha...');
        const senhaHash = await bcrypt.hash(senha, 10);
        console.log('✅ Senha criptografada!');

        console.log('💾 5. Inserindo no banco...');
        await connection.execute(
            'INSERT INTO usuarios (nome, email, senha) VALUES (?, ?, ?)',
            [nome, email, senhaHash]
        );
        console.log('✅ Usuário inserido com sucesso!');

        return res.status(201).json({ 
            mensagem: 'Cadastro realizado com sucesso!',
            redirect: '/'
        });

    } catch (erro) {
        console.error('❌ ERRO:', erro.message);
        res.status(500).json({ 
            erro: 'Erro ao realizar cadastro: ' + erro.message
        });
    } finally {
        if (connection) {
            console.log('🔌 Liberando conexão');
            connection.release();
        }
    }
});

//rota de login
app.post('/api/login', async (req, res) => {
    let connection;
    try {
        console.log('📝 1. Login - Recebendo dados');

        const { email, senha } = req.body;

        if (!email || !senha) {
            return res.status(400).json({
                erro: 'email e senha obrigatorios'
            });
        }

        console.log('🔗 2. Pegando conexão...');
        connection = await pool.getConnection();

        console.log('🔍 3. Procurando usuário:', email);
        const [usuarios] = await connection.execute(
            'SELECT id, nome, email, senha FROM usuarios WHERE email = ?',
            [email]
        );

        if (usuarios.length === 0) {
            console.log('❌ Usuário não encontrado!');
            return res.status(401).json({
                erro: 'email ou senha invalidos'
            })
        }

        const usuario = usuarios[0]

        console.log('🔐 4. Comparando senhas...');
        const senhaValida = await bcrypt.compare(senha, usuario.senha);

        if (!senhaValida) {
            console.log('❌ Senha incorreta!');
            return res.status(401).json({
                erro: 'email ou senha invalidos'
            });
        }

        console.log('✅ Login bem-sucedido!');
        req.session.userId = usuario.id;
        req.session.nomeUsuario = usuario.nome;
        req.session.email = usuario.email;

        return res.status(200).json({
            mensagem: 'login realizado com sucesso',
            redirect: '/dashboard'
        });
    } catch (erro) {
        console.error('❌ Erro ao fazer login:', erro.message);
        res.status(500).json({
            erro: 'Erro ao fazer login: ' + erro.message
        });
    } finally {
        if (connection) connection.release();
    }
});

//rota pra ver dados dos usuarios logados
app.get('/api/usuario', async (req, res) => {
    if (!req.session.userId) {
        return res.status(401).json({ 
            erro: 'Não autenticado' 
        });
    }

    let connection;
    try {
        console.log('📝 1. Buscando dados do usuário:', req.session.userId);
        connection = await pool.getConnection();

        const [usuarios] = await connection.execute(
            'SELECT id, nome, email, data_criacao FROM usuarios WHERE id = ?',
            [req.session.userId]
        );

        if (usuarios.length === 0) {
            return res.status(404).json({ 
                erro: 'Usuário não encontrado' 
            });
        }

        console.log('✅ Dados encontrados!');
        const usuario = usuarios[0];
        res.json({
            id: usuario.id,
            nome: usuario.nome,
            email: usuario.email,
            dataCriacao: usuario.data_criacao
        });

    } catch (erro) {
        console.error('Erro ao obter usuário:', erro.message);
        res.status(500).json({ 
            erro: 'Erro ao obter dados' 
        });
    } finally {
        if (connection) connection.release();
    }
});

//api de logout
app.post('/api/logout', (req, res) => {
    req.session.destroy((erro) => {
        if (erro) {
            return res.status(500).json({ 
                erro: 'Erro ao fazer logout' 
            });
        }
        console.log('🚪 Usuário fez logout');
        res.json({ 
            mensagem: 'Logout realizado com sucesso!' 
        });
    });
});

const PORT = process.env.PORT || 3001;

app.listen(PORT, () => {
    console.log(`🚀 Servidor rodando em http://localhost:${PORT}`);
    console.log(`📊 Banco de dados: sistema_autenticacao`);
});