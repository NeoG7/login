const box = document.getElementById("box");

let x = 150;
let y = 150;
const speed = 10;

document.addEventListener("keydown", (event) => {
    switch (event.key) {
        case "ArrowUp":
            y -= speed;
            break;
        case "ArrowDown":
            y += speed;
            break;
        case "ArrowLeft":
            x -= speed;
            break;
        case "ArrowRight":
            x += speed;
            break;
    }

    box.style.left = x + "px";
    box.style.top = y + "px";
});
