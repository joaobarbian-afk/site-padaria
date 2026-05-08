import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.0/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.7.0/firebase-auth.js";
import { getDatabase } from "https://www.gstatic.com/firebasejs/10.7.0/firebase-database.js";
const firebaseConfig = {
    apiKey: "AIzaSyDpTkukOpy-WWgtmFIBhPWBWMNcwB8WK_4",
    authDomain: "padaria-everton.firebaseapp.com",
    databaseURL: "https://padaria-everton-default-rtdb.firebaseio.com",
    projectId: "padaria-everton",
    storageBucket: "padaria-everton.firebasestorage.app",
    messagingSenderId: "856081053371",
    appId: "1:856081053371:web:9f93abd0bc350750891b9e",
    measurementId: "G-VQJRLHT1TG"
};
const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getDatabase(app);