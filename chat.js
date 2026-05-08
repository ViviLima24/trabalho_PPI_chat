if (localStorage.getItem("logado") !== "true") {
    window.location.href = "index.html";
}

const conversas = {
    chat1: { nome: "Chat 1", mensagens: ["Olá!"] },
    chat2: { nome: "Chat 2", mensagens: ["Olá!"] }
};

let chatSelecionado = "chat1";

function mudarChat(id) {
    chatSelecionado = id;
    nomeChatAtivo.innerText = conversas[id].nome;
    historico.innerHTML = ""; 
    conversas[id].mensagens.forEach(txt => {
        exibirMensagem(txt, "chat-start");
    });
}

function exibirMensagem(texto, classe) {
    let div = document.createElement("div");
    div.className = `chat ${classe}`;
    
    const corBalao = (classe === 'chat-end') ? 'bg-blue-700 text-white' : 'bg-gray-200 text-black';
    
    div.innerHTML = `<div class="chat-bubble ${corBalao} border-none">${texto}</div>`;
    
    historico.appendChild(div);
    historico.scrollTop = historico.scrollHeight;
}

btnEnviar.onclick = function() {
    if (inputMsg.value.trim() === "") return;

    conversas[chatSelecionado].mensagens.push(inputMsg.value);
    exibirMensagem(inputMsg.value, "chat-end");
    
    inputMsg.value = ""; 
    inputMsg.focus();
};

btnChat1.onclick = () => mudarChat("chat1");
btnChat2.onclick = () => mudarChat("chat2");

function logout() {
    localStorage.removeItem("logado");
    window.location.href = "index.html";
}

mudarChat("chat1");