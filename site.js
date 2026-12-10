const connection = document.getElementById("connection");
const host = window.location.hostname || "local file";
connection.textContent = `Hostname: ${host} · URL scheme: ${window.location.protocol}`;
