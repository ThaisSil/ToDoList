import "./style.css";

const modal = document.querySelector("#modal");
const btnNovo = document.querySelector("#abrirModal");
const btnSalvar = document.querySelector("#salvar");
const btnSimExclui = document.querySelector("#sim-exclui");
const btnNaoExclui = document.querySelector("#nao-exclui");
const modalExcluir = document.querySelector("#modalExcluir");
const btnSimConclui = document.querySelector("#sim-conclui");
const btnNaoConclui = document.querySelector("#nao-conclui");
const modalConcluir = document.querySelector("#modalConcluir");
let idTarefaExcluir = null;
let idTarefaConcluir = null;
const filtro = document.querySelector("#filtro");
let filtroAtual = "Todas";
const relogio = document.querySelector("#relogio");

const dataCriacao = {
  day: "2-digit",
  month: "2-digit",
  year: "numeric",
  hour: "2-digit",
  minute: "2-digit",
};

//Nova Tarefa
btnNovo.addEventListener("click", () => {
  modal.classList.remove("hidden");
  modal.classList.add("flex");
});

let tarefas = [];
const form = document.querySelector("#formTarefas");
const lista = document.querySelector("#listaTarefa");

const tarefasSalvas = localStorage.getItem("listaTarefas");
if (tarefasSalvas) {
  tarefas = JSON.parse(tarefasSalvas);
}
rendertasks();

btnSalvar.addEventListener("click", (e) => {
  e.preventDefault();

  const tarefa = {
    id: Date.now(),
    titulo: document.querySelector("#titulo").value,
    descricao: document.querySelector("#texto-descricao").value,
    data: new Date().toLocaleDateString("pt-br", dataCriacao),
    status: "Pendente",
  };
  tarefas.push(tarefa);
  const tarefasJson = JSON.stringify(tarefas);
  localStorage.setItem("listaTarefas", tarefasJson);

  rendertasks();
  form.reset();
  modal.classList.add("hidden");
});

//Renderiza novas tarefas

function rendertasks() {
  lista.innerHTML = "";
  const tarefasFiltradas = tarefas.filter((tarefa) => {
    if (filtroAtual === "Todas") {
      return true;
    }
    return tarefa.status === filtroAtual;
  });
  tarefasFiltradas.forEach((tarefa) => {
    const tr = document.createElement("tr");
    tr.className = "border-y-2 border-gray-400";

    tr.innerHTML = `
    <td class="text-center p-2" >${tarefa.titulo}</td>
    <td class="text-center p-2">${tarefa.descricao}</td>
    <td class="text-center p-2" >${tarefa.data}</td> 
    <td class="text-center p-2">${tarefa.status}</td>
    <td class="text-center p-2">
    <button
    class="btn-excluir font-medium items-center px-3 py-1 bg-red-600 text-white rounded-md w-[80px] mr-4" data-id="${tarefa.id}">
    Excluir
    </button>
    <button
    class="btn-concluir font-medium items-center px-3 py-1 bg-green-600 text-white rounded-md w-[80px]" data-id="${tarefa.id}">
    Concluir
    </button>
    </td>`;

    lista.appendChild(tr);
  });
}

// Alteração de Tarefas
lista.addEventListener("click", (e) => {
  const target = e.target;
  if (target.classList.contains("btn-excluir")) {
    const idExcluir = target.getAttribute("data-id");
    idTarefaExcluir = parseInt(idExcluir);
    modalExcluir.classList.remove("hidden");
    modalExcluir.classList.add("flex");
  } else if (target.classList.contains("btn-concluir")) {
    const idConcluir = target.getAttribute("data-id");
    idTarefaConcluir = parseInt(idConcluir);
    modalConcluir.classList.remove("hidden");
    modalConcluir.classList.add("flex");
  }
});

function excluirTarefa() {
  const i = tarefas.findIndex((tarefa) => tarefa.id === idTarefaExcluir);
  if (i !== -1) {
    tarefas.splice(i, 1);
    localStorage.setItem("listaTarefas", JSON.stringify(tarefas));
    rendertasks();
  }
  modalExcluir.classList.add("hidden");
  modalExcluir.classList.remove("flex");
  idTarefaExcluir = null;
}
btnSimExclui.addEventListener("click", excluirTarefa);
btnNaoExclui.addEventListener("click", () => {
  modalExcluir.classList.add("hidden");
  modalExcluir.classList.remove("flex");
  idTarefaExcluir = null;
});

function concluirTarefa() {
  const i = tarefas.findIndex((tarefa) => tarefa.id === idTarefaConcluir);
  if (i !== -1) {
    tarefas[i].status = "Concluída";
    localStorage.setItem("listaTarefas", JSON.stringify(tarefas));
    rendertasks();
  }
  modalConcluir.classList.add("hidden");
  modalConcluir.classList.remove("flex");
  idTarefaConcluir = null;
}

btnSimConclui.addEventListener("click", concluirTarefa);
btnNaoConclui.addEventListener("click", () => {
  modalConcluir.classList.add("hidden");
  modalConcluir.classList.remove("flex");
});

//Filtro
filtro.addEventListener("change", (e) => {
  const opcaoFiltro = e.target.value;
  if (opcaoFiltro === "pendente") {
    filtroAtual = "Pendente";
  } else if (opcaoFiltro === "concluida") {
    filtroAtual = "Concluída";
  } else {
    filtroAtual = "Todas";
  }
  rendertasks();
});

function atualizarRelogio() {
  const agora = new Date();
  const relogioFormatado = agora.toLocaleTimeString("pt-br", {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  });
  relogio.textContent = relogioFormatado;
}
atualizarRelogio();

setInterval(atualizarRelogio, 1000);
