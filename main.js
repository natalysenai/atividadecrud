console.log("JS CARREGOU");
import { criar, listar, deletar } from "./crud.js";

const form = document.getElementById("form");
const lista = document.getElementById("lista");

// CRIAR
form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const nome = document.getElementById("nome").value;

  await criar({ nome });

  form.reset();
  carregar();
});

// LISTAR
async function carregar() {
  lista.innerHTML = "";

  const dados = await listar();

  dados.forEach((item) => {
    const li = document.createElement("li");

    li.innerHTML = `
      ${item.nome}
      <button onclick="remover('${item.id}')">Excluir</button>
    `;

    lista.appendChild(li);
  });
}

// DELETE
window.remover = async (id) => {
  await deletar(id);
  carregar();
};

// INICIAR
carregar();

