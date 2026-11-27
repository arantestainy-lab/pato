
const botao = document.getElementById("botao");
const nome = document.getElementById("nome");
const resultado = document.getElementById("resultado");
const mensagem = document.getElementById("mensagem");
const pato = document.getElementById("pato");
const pular = document.getElementById("pular");

// Conhecer o pato
botao.addEventListener("click", function() {

    if (nome.value.trim() === "") {
        alert("Digite seu nome primeiro!");
        return;
    }

    mensagem.textContent =
        "Olá, " + nome.value + "! Seu pato chegou!";

    resultado.style.display = "block";

    tocarSom();
    animarPato();

});

// Fazer o pato pular
pular.addEventListener("click", function() {

    animarPato();
    tocarSom();

});

// Animação
function animarPato() {

    pato.classList.remove("pular");

    void pato.offsetWidth;

    pato.classList.add("pular");

}

// Som eletrônico
function tocarSom() {

    const audio = new AudioContext();

    const som = audio.createOscillator();
    const volume = audio.createGain();

    som.type = "square";

    som.frequency.setValueAtTime(
        500, audio.currentTime
    );

    som.frequency.exponentialRampToValueAtTime(
        180, audio.currentTime + 0.3
    );

    volume.gain.setValueAtTime(
        0.2, audio.currentTime
    );

    volume.gain.exponentialRampToValueAtTime(
        0.01, audio.currentTime + 0.3
    );

    som.connect(volume);
    volume.connect(audio.destination);

    som.start();
    som.stop(audio.currentTime + 0.3);

    som.onended = function() {
        audio.close();
    };

}
