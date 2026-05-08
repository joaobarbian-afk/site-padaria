import { auth, db } from "./FirebaseConfig.js";
import { onAuthStateChanged, signOut } from "https://www.gstatic.com/firebasejs/10.7.0/firebase-auth.js";
import { ref, onValue } from "https://www.gstatic.com/firebasejs/10.7.0/firebase-database.js";

const lista = document.getElementById("produtos");
const usuario = document.getElementById("usuario");

onAuthStateChanged(auth, (user) => {
    if(user) {
        usuario.textContent = "Logado como: " + user.email;
    } else {
        window.location.href = "login.html";
    }
});

const produtosRef = ref(db, "produtos");

onValue(produtosRef, (snapshot) => {

    lista.innerHTML = "";

    snapshot.forEach((item) => {

        let produto = item.val();

        let div = document.createElement("div");

        div.classList.add("card");

        div.innerHTML = `
            <img src="${produto.foto}" class="fotoProduto">

            <h3>${produto.nome}</h3>

            <p>💲 R$ ${produto.preco}</p>

            <p>📦 Quantidade: ${produto.quantidade}</p>
        `;

        lista.appendChild(div);
    });
});


document.getElementById("logout")
.addEventListener("click", () => {
    signOut(auth);
});