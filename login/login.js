import { LoginGoogle } from "./login-gmail.js";
import { LoginFacebook } from "./login-facebook.js";
import { LoginMicrosoft } from "./login-microsoft.js";

document.addEventListener("DOMContentLoaded",()=>{

    document
    .getElementById("gmailBtn")
    .addEventListener("click",()=>{

        const login =
        new LoginGoogle();

        login.ingresar();
    });

        document
        .getElementById("loginBtn")
        .addEventListener("click",()=>{

        window.location.href =
        "../Notas/notas.html";

});

});


