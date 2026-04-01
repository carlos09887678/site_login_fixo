const form = document.getElementById("myForm");
const successMsg = document.getElementById("successMsg");

form.addEventListener("submit", async function(e) {
  e.preventDefault();

  // 1. Pegando os valores dos inputs
  const nome = document.getElementById("nome").value.trim();
  const email = document.getElementById("email").value.trim();
  const senha = document.getElementById("senha").value.trim();
  const cpf = document.getElementById("cpf").value.trim();
  const telefone = document.getElementById("telefone").value.trim();

  // 2. Suas validações básicas
  if (!nome || !email || !senha) {
    alert("Preencha os campos obrigatórios!");
    return;
  }

  // 3. ENVIANDO PARA O BANCO DE DADOS (A parte nova)
  try {
    const resposta = await fetch("http://localhost:3000/cadastrar", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ nome, email, senha, cpf, telefone })
    });

    const resultado = await resposta.json();

    if (resposta.ok) {
      // Se o servidor respondeu com sucesso (status 201)
      successMsg.style.display = "block";
      successMsg.innerText = resultado.mensagem;
      form.reset();
    } else {
      // Se o servidor deu erro (ex: email repetido)
      alert("Erro: " + resultado.mensagem);
    }
  } catch (erro) {
    console.error("Erro na requisição:", erro);
    alert("Não foi possível conectar ao servidor. Verifique se o Node está rodando!");
  }
});