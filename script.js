//nome
let nome = prompt("Digite o seu nome");

if (nome == "") {
  alert("Usuario inválido");
  nome = prompt("Digite o seu nome");
}
localStorage.setItem("nome", nome);

const nomeSalvo = localStorage.getItem("nome");

const textNome = document.getElementById("nomeUsuario");
textNome.innerHTML = `Olá, ${nomeSalvo}!`;

//tarefas
const input = document.getElementById("inputTarefa");
const botao = document.getElementById("btnAdicionar");
const listaTarefa = document.getElementById("lista");
const btnTema = document.getElementById("tema");

let tarefas = JSON.parse(localStorage.getItem("tarefas")) || [];

function atualizarLista() {
  listaTarefa.innerHTML = "";

  tarefas.forEach((tarefa, index) => {
    let itemTarefa = document.createElement("li");
    itemTarefa.innerText = tarefa.texto;

    if (tarefa.concluida) {
      itemTarefa.classList.add("concluida");
    }

    const btnRemover = document.createElement("button");
    btnRemover.innerText = "Deletar";
    const btnConcluir = document.createElement("button");
    btnConcluir.innerText = "Concluir";

    btnConcluir.addEventListener("click", (e) => {
      tarefa.concluida = !tarefa.concluida;
      salvar();
      atualizarLista();
    });

    btnRemover.addEventListener("click", (e) => {
      e.stopPropagation();
      tarefas.splice(index, 1);
      salvar();
      atualizarLista();
    });

    itemTarefa.appendChild(btnRemover);
    listaTarefa.appendChild(itemTarefa);
    itemTarefa.appendChild(btnConcluir);
  });
}

function salvar() {
  localStorage.setItem("tarefas", JSON.stringify(tarefas));
}

botao.addEventListener("click", () => {
  const texto = input.value.trim();

  if (texto === "") return;

  tarefas.push({
    texto: texto,
    concluida: false,
  });

  input.value = "";
  salvar();
  atualizarLista();
});

//tema
function carregarTema() {
  const tema = localStorage.getItem("tema");

  if (tema === "dark") {
    document.body.classList.add("dark");
  }
}

btnTema.addEventListener("click", () => {
  document.body.classList.toggle("dark");

  if (document.body.classList.contains("dark")) {
    localStorage.setItem("tema", "dark");
  } else {
    localStorage.setItem("tema", "light");
  }
});

carregarTema();
atualizarLista();
