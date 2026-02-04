const titleEl = document.getElementById("title");
const mainGif = document.getElementById("mainGif");
const successGif = document.getElementById("successGif");
const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");
const subtitle = document.getElementById("subtitle");
const successSection = document.getElementById("successSection");
const questionSection = document.getElementById("questionSection");
const bgMusic = document.getElementById("bgMusic");
const successText = document.getElementById("successText");

let noCount = 0;

/* Load config dynamically */

titleEl.textContent = ValentineConfig.title;
mainGif.src = ValentineConfig.gifs[0];
successGif.src = ValentineConfig.gifs[1];

yesBtn.textContent = ValentineConfig.yesButtonText;
noBtn.textContent = ValentineConfig.noButtonText;

successText.textContent = ValentineConfig.successText;

bgMusic.src = ValentineConfig.bgMusic;

/* NO button logic */

noBtn.addEventListener("click", () => {

    if (noCount < ValentineConfig.noPhrases.length) {
        subtitle.textContent =
            ValentineConfig.noPhrases[noCount];
    }

    noCount++;

    noBtn.style.left =
        Math.random() * 200 - 100 + "px";

    noBtn.style.top =
        Math.random() * 200 - 100 + "px";

    if (noCount > ValentineConfig.maxNoBeforeLock) {
        subtitle.textContent = "You have no option 😌";
        noBtn.style.display = "none";
        yesBtn.style.transform = "scale(1.3)";
    }
});

/* YES button */

yesBtn.addEventListener("click", () => {

    questionSection.classList.add("hidden");
    successSection.classList.remove("hidden");

    bgMusic.play();

    for (let i = 0; i < 60; i++) {
        const confetti = document.createElement("div");
        confetti.className = "confetti";
        confetti.style.left =
            Math.random() * 100 + "vw";

        confetti.style.background =
            ["#ff4da6", "#ffffff", "#ff99cc"]
            [Math.floor(Math.random()*3)];

        confetti.style.animationDuration =
            Math.random() * 3 + 2 + "s";

        document.body.appendChild(confetti);
    }
});
