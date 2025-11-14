const canvas = document.querySelector("#main_canvas");
const ctx = canvas.getContext("2d");

function clear_canvas() {
    ctx.clearRect(0,0,200,200);
}

function draw1() {
    clear_canvas()
    ctx.fillStyle = "#FF0000";
    ctx.fillRect(0,0,150,75);
    ctx.fillStyle = "#00FF00";
    ctx.fillRect(0,0,10,10);
    ctx.fillRect(20,20,10,10);
}

function draw2() {
    clear_canvas()
    ctx.fillStyle = "#FF0000";
    ctx.fillRect(0,0,150,75);
    ctx.fillStyle = "#00FF00";
    for (let i = 0; i < 6; i++) {
        ctx.fillRect(20*i,20*i,10,10);
        ctx.fillRect(20*5 - 20*i,20*i,10,10);
    }
}

function draw3() {
    clear_canvas()
    ctx.fillStyle = "#FF0000";
    ctx.fillRect(0,0,200,200);
    ctx.fillStyle = "#00FF00";
    for (let i = 0; i < 10; i++) {
        ctx.fillRect(20*i,20*i,10,10);
        ctx.fillRect(20*9 - 20*i,20*i,10,10);
    }
}