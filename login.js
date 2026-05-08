import { auth, db } from "./FirebaseConfig.js";

import {
    signInWithEmailAndPassword,
    createUserWithEmailAndPassword
} from "https://www.gstatic.com/firebasejs/10.7.0/firebase-auth.js";

import {
    ref,
    set,
    get
} from "https://www.gstatic.com/firebasejs/10.7.0/firebase-database.js";

const ADMIN_SENHA = "1234";


// 🔐 LOGIN
async function login() {

    let email = document.getElementById("email").value;
    let senha = document.getElementById("senha").value;
    let senhaAdmin = document.getElementById("senhaAdmin").value;

    try {

        let userCredential =
            await signInWithEmailAndPassword(auth, email, senha);

        let user = userCredential.user;

        let snapshot =
            await get(ref(db, "usuarios/" + user.uid));

        if (snapshot.exists()) {

            let dados = snapshot.val();

            if (senhaAdmin === ADMIN_SENHA || dados.admin) {

                window.location.href = "admin.html";

            } else {

                window.location.href = "cliente.html";
            }
        }

    } catch (error) {

        alert("Erro no login: " + error.message);
    }
}


// 📝 CADASTRO
async function cadastrar() {

    let email = document.getElementById("email").value;
    let senha = document.getElementById("senha").value;
    let senhaAdmin = document.getElementById("senhaAdmin").value;

    try {

        let userCredential =
            await createUserWithEmailAndPassword(auth, email, senha);

        let user = userCredential.user;

        await set(ref(db, "usuarios/" + user.uid), {

            email: email,

            admin: senhaAdmin === ADMIN_SENHA
        });

        alert("Cadastro realizado!");

    } catch (error) {

        alert("Erro no cadastro: " + error.message);
    }
}


// 🔥 BOTÕES
document
    .getElementById("btnLogin")
    .addEventListener("click", login);

document
    .getElementById("btnCadastro")
    .addEventListener("click", cadastrar);