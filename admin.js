import { auth, db } from "./FirebaseConfig.js";
import { onAuthStateChanged, signOut } from "https://www.gstatic.com/firebasejs/10.7.0/firebase-auth.js";
import { ref, push, onValue, remove } from "https://www.gstatic.com/firebasejs/10.7.0/firebase-database.js";

const lista = document.getElementById("lista");
const usuario = document.getElementById("usuario");

onAuthStateChanged(auth, (user) => {
    if (user) {
        usuario.textContent = "Logado como: " + user.email;
    } else {
        window.location.href = "login.html";
    }
});

const produtosRef = ref(db, "produtos");

function adicionar() {

    let nome = document.getElementById("nome").value;
    let preco = document.getElementById("preco").value;
    let quantidade = document.getElementById("quantidade").value;
    let foto = document.getElementById("foto").value;

    if(nome === "" || preco === "") {
        alert("Preencha os campos!");
        return;
    }

    push(produtosRef, {
        nome,
        preco,
        quantidade,
        foto
    });

    document.getElementById("nome").value = "";
    document.getElementById("preco").value = "";
    document.getElementById("quantidade").value = "";
    document.getElementById("foto").value = "";
}

onValue(produtosRef, (snapshot) => {

    lista.innerHTML = "";

    snapshot.forEach((item) => {

        let produto = item.val();
        let id = item.key;

        let li = document.createElement("li");

        li.innerHTML = `
            <img src="${produto.foto}" width="80">
            <h3>${produto.nome}</h3>
            <p>Preço: R$ ${produto.preco}</p>
            <p>Quantidade: ${produto.quantidade}</p>
            <button onclick="removerProduto('${id}')">Excluir</button>
        `;

        lista.appendChild(li);
    });
});

function removerProduto(id) {
    remove(ref(db, "produtos/" + id));
}

window.adicionar = adicionar;
window.removerProduto = removerProduto;

document.getElementById("logout")
.addEventListener("click", () => {
    signOut(auth);
});