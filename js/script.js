// ==========================================
// 1. SISTEMA DE FRASES ALEATÓRIAS AO CLICAR
// ==========================================

const frasesBonitas = [
    "Mãe, você é a minha maior inspiração! 🌟",
    "Obrigado por sempre acreditar em mim. ❤️",
    "Seu abraço é o melhor lugar do mundo! 🐼",
    "Você é a rainha mais linda de todas! 👑",
    "Agradeço a Deus todos os dias por ter você como mãe. ✨",
    "Te amo daqui até a lua, ida e volta! 🌙💖",
    "Seu sorriso ilumina a minha vida inteira. 🌸",
    "Com você, todo dia é cheio de carinho e fofura! 🐾",
    "Mãe, seu coração é o maior tesouro que existe. 💎",
    "Obrigado por me ensinar a ser forte e gentil. 🎋",
    "Você é a minha melhor amiga e conselheira. 👩‍👧‍👦⭐",
    "Nenhuma palavra descreve o tamanho do meu amor por você! 🥰",
    "O seu amor é o abrigo mais seguro nas tempestades. 🌧️🌈",
    "Mãe, o seu coração é um jardim de bondade. 🌹🌱",
    "Obrigado por ser o meu maior porto seguro. ⚓💙",
    "Se a palavra amor tivesse outro nome, seria o seu! 🏷️❤️",
    "Você transforma qualquer dia comum num dia especial. 🎉🐾",
    "O seu carinho cura qualquer ferida e acalma a alma. 🩹✨",
    "Tenho tanto orgulho em ser seu filho(a)! 💕👑",
    "Você é o anjo que Deus enviou para cuidar de mim. 👼💌",
    "A sua força ensina-me a nunca desistir dos meus sonhos. 💪🌠",
    "Mãe, você tem a alma mais linda e generosa que eu conheço. 🌻",
    "Obrigado por cada sacrifício e por nunca soltar a minha mão. 🤝❤️",
    "Seu riso é a música mais bonita deste mundo! 🎵🐼",
    "O amor de mãe é o único que nunca falha e nunca cansa. ♾️💖",
    "Você é o meu exemplo de garra, doçura e sabedoria. 🦉✨",
    "Mãe, o seu abraço recarrega todas as minhas energies! 🔋🥰",
    "Com você aprendi o que é o amor puro e verdadeiro. 🤍🌸",
    "Seja onde for, o meu coração vai sempre pertencer ao seu lado. 🗺️❤️",
    "Mãe, a sua felicidade é a minha maior vitória na vida. 🏆👑"
];

function mostrarFraseAoClicar(event) {
    // Escolhe a frase
    const fraseAleatoria = frasesBonitas[Math.floor(Math.random() * frasesBonitas.length)];

    // Cria o balão
    const balao = document.createElement('div');
    balao.className = 'balao-frase-flutuante';
    balao.textContent = fraseAleatoria;

    // Posiciona na tela
    balao.style.left = `${event.pageX}px`;
    balao.style.top = `${event.pageY - 40}px`;

    document.body.appendChild(balao);

    // Remove depois de 2 segundos
    setTimeout(() => {
        balao.remove();
    }, 2000);
}

// Ativa o clique assim que a página carregar
document.addEventListener("DOMContentLoaded", () => {
    // Procura por imagens dentro de qualquer estrutura da galeria
    const imagens = document.querySelectorAll(".gallery-card img, .img-wrapper img, .gallery-section img");
    
    console.log("Imagens encontradas para o clique: " + imagens.length); // Mostra no console se achou as fotos

    imagens.forEach(img => {
        img.style.cursor = "pointer"; // Garante que vira "mãozinha" ao passar o mouse
        img.addEventListener("click", mostrarFraseAoClicar);
    });
});


// ==========================================
// 2. SISTEMA DE CHAT DO PANDA (MANTIDO)
// ==========================================

function toggleChat() {
    const chatBox = document.getElementById('chatBox');
    const notificationDot = document.querySelector('.notification-dot');
    
    if (notificationDot) {
        notificationDot.style.display = 'none';
    }

    if (chatBox.style.display === 'flex') {
        chatBox.style.display = 'none';
    } else {
        chatBox.style.display = 'flex';
        setTimeout(() => {
            document.getElementById('userInput').focus();
        }, 300);
    }
}

const respostasPanda = [
    "Minha rainha, sabia que você é o meu bem mais precioso? Um abraço de urso panda bem apertado! 🐾💖",
    "Você é mais doce do que o bambu mais tenro da floresta! Te amo sem limites! 🥰✨",
    "Estou passando para te lembrar que seu sorriso ilumina todo o meu dia! 🌟🐼",
    "Que o seu dia seja repleto de paz, amor e fofura. Você merece o mundo inteirinho! 👑🌸",
    "Sabia que você é a melhor mãe de todas as galáxias? Beijinho do panda! 🐼💋",
    "Nhac! ❤️ Se eu pudesse, te daria todas as estrelas do céu hoje mesmo!"
];

let indiceResposta = 0;

function sendMessage() {
    const inputElement = document.getElementById('userInput');
    const text = inputElement.value.trim();
    
    if (text === '') return;

    const chatContent = document.getElementById('chatContent');

    const userMsg = document.createElement('p');
    userMsg.className = 'user-msg';
    userMsg.textContent = text;
    chatContent.appendChild(userMsg);

    inputElement.value = '';
    chatContent.scrollTop = chatContent.scrollHeight;

    setTimeout(() => {
        const botMsg = document.createElement('p');
        botMsg.className = 'bot-msg';
        botMsg.textContent = respostasPanda[indiceResposta];
        chatContent.appendChild(botMsg);
        
        indiceResposta = (indiceResposta + 1) % respostasPanda.length;
        chatContent.scrollTop = chatContent.scrollHeight;
    }, 900);
}

// Permitir enviar com Enter
document.addEventListener("DOMContentLoaded", () => {
    const inputField = document.getElementById('userInput');
    if(inputField) {
        inputField.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                sendMessage();
            }
        });
    }
});