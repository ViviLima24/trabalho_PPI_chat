const btnEntrar = document.getElementById("btnEntrar");
const usuario = document.getElementById("usuario");
const senha = document.getElementById("senha");
const mensagemErro = document.getElementById("mensagemErro");

const usuariosValidos = [
    { user: "mimmarcelo", pass: "123" },
    { user: "Jarciel", pass: "123" },
    { user: "Vitoria", pass: "123" }
];

btnEntrar.onclick = function() {
    const u = usuario.value;
    const s = senha.value;

    const encontrado = usuariosValidos.find(item => item.user === u && item.pass === s);

    if (encontrado) {
        localStorage.setItem("logado", "true");
        window.location.href = "chat.html";
    } else {

        mensagemErro.innerText = "Usuário ou senha incorretos!";
    }
};