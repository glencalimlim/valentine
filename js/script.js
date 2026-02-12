let noClickCount = 0;

const gifs = [
    "assets/beg1.gif",
    "assets/beg2.gif",
    "assets/beg3.gif",
    "assets/beg4.gif"
];

window.onload = function(){
    const music = document.getElementById("bgMusic");

    // Play music on first click
    document.body.addEventListener("click", () => {
        music.play();
    }, { once:true });

    // Hide notes and GIF at start
    document.getElementById("yesNote").classList.add("hidden");
    document.getElementById("begging").classList.add("hidden");

    createPetals();
};

function sayYes(){
    // Show YES note, hide begging GIF
    document.getElementById("yesNote").classList.remove("hidden");
    document.getElementById("begging").classList.add("hidden");
}

function sayNo(){
    const noBtn = document.querySelector(".no");
    const beggingDiv = document.getElementById("begging");
    const gifImg = beggingDiv.querySelector("img");

    // Change GIF
    gifImg.src = gifs[noClickCount % gifs.length];
    beggingDiv.classList.remove("hidden");

    // Hide YES note if visible
    document.getElementById("yesNote").classList.add("hidden");

    // Move NO button randomly
    noBtn.style.position = "absolute";
    noBtn.style.left = Math.random() * 80 + "%";
    noBtn.style.top = Math.random() * 80 + "%";

    noClickCount++;
}

function createPetals(){
    const petalsContainer = document.querySelector(".petals");

    setInterval(() => {
        const petal = document.createElement("img");
        petal.src = "assets/tulip.png";
        petal.classList.add("petal");

        petal.style.left = Math.random() * window.innerWidth + "px";
        petal.style.animationDuration = (3 + Math.random()*4) + "s";

        petalsContainer.appendChild(petal);

        setTimeout(() => {
            petal.remove();
        }, 7000);

    }, 400);
}

function goBack(){
    // Hide YES note and begging GIF
    document.getElementById("yesNote").classList.add("hidden");
    document.getElementById("begging").classList.add("hidden");

    // Reset NO button position
    const noBtn = document.querySelector(".no");
    noBtn.style.position = "relative";
    noBtn.style.left = "0";
    noBtn.style.top = "0";

    noClickCount = 0;
}
function sayYes(){
    document.getElementById("yesNote").classList.remove("hidden");
    document.getElementById("begging").classList.add("hidden");
}
