
const envelope = document.getElementById("envelope");
const instruction = document.getElementById("instruction");
const message = document.getElementById("message");

const wishButton = document.getElementById("wishButton");
const extraWish = document.getElementById("extraWish");

const friendLetters = document.getElementById("friendLetters");

const letterModal = document.getElementById("letterModal");
const letterSender = document.getElementById("letterSender");
const letterContent = document.getElementById("letterContent");
const closeLetter = document.getElementById("closeLetter");

// Ana zarfı aç
envelope.addEventListener("click", function () {
    if (envelope.classList.contains("open")) return;

    envelope.classList.add("open");
    instruction.textContent = "Senin için hazırladığım küçük bir mektup... ❤️";

    setTimeout(function () {
        message.classList.add("show");
        instruction.style.display = "none";
        friendLetters.classList.add("show");
    }, 1000);
});

// Ekstra dilek
wishButton.addEventListener("click", function () {
    extraWish.classList.add("show");
    wishButton.style.display = "none";
});

// Arkadaş mektuplarını aç
document.querySelectorAll(".friend-envelope").forEach(function (card) {
    card.addEventListener("click", function () {
        letterSender.textContent = card.dataset.sender + "'dan sana ❤️";
        letterContent.textContent = card.dataset.message;
        letterModal.classList.add("show");
    });
});

// Mektubu kapat
closeLetter.addEventListener("click", function () {
    letterModal.classList.remove("show");
});

// Mektubun dışına tıklayınca kapat
letterModal.addEventListener("click", function (event) {
    if (event.target === letterModal) {
        letterModal.classList.remove("show");
    }
});

// ESC tuşuyla kapat
document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") {
        letterModal.classList.remove("show");
    }
});
