const socket = io();

const form = document.getElementById("chat-form");
const input = document.getElementById("message");
const messages = document.getElementById("messages");

form.addEventListener("submit", (e) => {
    e.preventDefault();

    if (input.value.trim() !== "") {
        socket.emit("chat message", input.value);
        input.value = "";
    }
});

socket.on("chat message", (msg) => {
    const div = document.createElement("div");

    div.className = "message";
    div.textContent = msg;

    messages.appendChild(div);

    messages.scrollTop = messages.scrollHeight;
});