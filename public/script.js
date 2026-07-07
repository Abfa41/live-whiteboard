const socket = io();

const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");

const colorPicker = document.getElementById("colorPicker");
const brushSize = document.getElementById("brushSize");
const clearBoard = document.getElementById("clearBoard");

let drawing = false;

function resizeCanvas() {

    canvas.width = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;

}

resizeCanvas();

window.addEventListener("resize", resizeCanvas);

function getPosition(event) {

    const rect = canvas.getBoundingClientRect();

    return {

        x: event.clientX - rect.left,
        y: event.clientY - rect.top

    };

}

function drawLine(x1, y1, x2, y2, color, size) {

    ctx.beginPath();

    ctx.strokeStyle = color;

    ctx.lineWidth = size;

    ctx.lineCap = "round";

    ctx.moveTo(x1, y1);

    ctx.lineTo(x2, y2);

    ctx.stroke();

    ctx.closePath();

}

canvas.addEventListener("mousedown", (event) => {

    drawing = true;

    const pos = getPosition(event);

    canvas.lastX = pos.x;
    canvas.lastY = pos.y;

});

canvas.addEventListener("mousemove", (event) => {

    if (!drawing) return;

    const pos = getPosition(event);

    drawLine(

        canvas.lastX,
        canvas.lastY,
        pos.x,
        pos.y,
        colorPicker.value,
        brushSize.value

    );

    socket.emit("draw", {

        x1: canvas.lastX,
        y1: canvas.lastY,
        x2: pos.x,
        y2: pos.y,
        color: colorPicker.value,
        size: brushSize.value

    });

    canvas.lastX = pos.x;
    canvas.lastY = pos.y;

});

canvas.addEventListener("mouseup", () => {

    drawing = false;

});

canvas.addEventListener("mouseleave", () => {

    drawing = false;

});

socket.on("draw", (data) => {

    drawLine(

        data.x1,
        data.y1,
        data.x2,
        data.y2,
        data.color,
        data.size

    );

});

clearBoard.addEventListener("click", () => {

    ctx.clearRect(

        0,
        0,
        canvas.width,
        canvas.height

    );

    socket.emit("clearBoard");

});

socket.on("clearBoard", () => {

    ctx.clearRect(

        0,
        0,
        canvas.width,
        canvas.height

    );

});