
const envelope = document.getElementById("open-envelope");
const letter = document.getElementById("letter-message");
const cats = document.getElementById("letter-cats");

envelope.addEventListener("click", function () {
    envelope.classList.toggle("opened");

    if (envelope.classList.contains("opened")) {
        letter.hidden = false;
        cats.hidden = false;
    } else {
        letter.hidden = true;
        cats.hidden = true;
    }
});
const reasonsButton = document.getElementById("reasons-toggle");
const reasonsList = document.getElementById("reasons-list");

reasonsButton.addEventListener("click", function () {
    reasonsList.hidden = !reasonsList.hidden;

    if (reasonsList.hidden) {
        reasonsButton.textContent = "Read my 148 little reasons ♡";
    } else {
        reasonsButton.textContent = "Hide my reasons ♡";
    }
});

const lilyRain = document.getElementById("lily-rain");
console.log("Lily container:", lilyRain);

function createLily() {
    const lily = document.createElement("img");

    lily.src = "images/falling-lily.png";
    lily.alt = "";
    lily.classList.add("falling-lily");

    lily.style.left = Math.random() * 100 + "vw";
    lily.style.width = (25 + Math.random() * 25) + "px";
    lily.style.animationDuration = (7 + Math.random() * 8) + "s";

    lilyRain.appendChild(lily);

    setTimeout(() => {
        lily.remove();
    }, 15000);
}

setInterval(createLily, 700);
