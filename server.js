const express = require('express');
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = 3000;

app.use(express.json());
app.use(cors());

// 🔥 aponta pra pasta certa
app.use(express.static(path.join(__dirname, 'base_do_site')));

const usuarioFixo = {
  email: 'carlos@gmail.com',
  senha: '123456',
  nome: 'Carlos'
};

// 🔥 abre o login direto
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'base_do_site', 'login.html'));
});

app.post('/login', (req, res) => {
  const { email, senha } = req.body;

  if (email === usuarioFixo.email && senha === usuarioFixo.senha) {
    return res.json({
      sucesso: true,
      nome: usuarioFixo.nome
    });
  }

  return res.json({
    sucesso: false,
    mensagem: 'E-mail ou senha incorretos'
  });
});

app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});