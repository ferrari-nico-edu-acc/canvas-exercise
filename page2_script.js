const header = document.querySelector("#header");
const button = document.querySelector("#btn");
const canvas = document.querySelector("#canvas");
const ctx = canvas.getContext("2d");

let state = false;

function draw() {
    header.innerText = "postdraw";
    for (let i = 0; i < 10; i++) {
        let color = Math.floor(50+i*(205/9))
        console.log(color)
        ctx.fillStyle = `#00${color.toString(16)}00`;
        ctx.fillRect(i*10,i*10,200-i*20,200-i*20)
    }
    button.innerText = "reset";
}

function reset() {
    header.innerText = "predraw";
    ctx.clearRect(0,0,200,200);
    button.innerText = "draw";
}

function toggle_state() {
    state = !state
    if (state) {
        draw()
    } else {
        reset()
    }
}