const noBtn = document.getElementById("noBtn");

let isMoved = false;

function moveButton() {
    const buttonWidth = noBtn.offsetWidth;
    const buttonHeight = noBtn.offsetHeight;

    const x = Math.random() * (window.innerWidth - buttonWidth);
    const y = Math.random() * (window.innerHeight - buttonHeight);

    if (!isMoved) {
        noBtn.style.position = "fixed";
        isMoved = true;
    }

    noBtn.style.left = x + "px";
    noBtn.style.top = y + "px";
}

noBtn.addEventListener("mouseenter", moveButton);

document.addEventListener("mousemove", (e) => {
    const rect = noBtn.getBoundingClientRect();

    const distance = Math.hypot(
        e.clientX - (rect.left + rect.width / 2),
        e.clientY - (rect.top + rect.height / 2)
    );

    if (distance < 80) {
        moveButton();
    }
});

noBtn.addEventListener("touchstart", (e) => {
    e.preventDefault();
    moveButton();
});

document.getElementById("yesBtn").addEventListener("click", () => {
    document.getElementById("result").style.display = "block";
});