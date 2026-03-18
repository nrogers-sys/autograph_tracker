let players = JSON.parse(localStorage.getItem("players")) || [];

displayPlayers();

function addPlayer() {
let player = document.getElementById("playerName").value;
let team = document.getElementById("teamName").value;

if(player === "" || team === "") return; // prevent empty entries

// Add player with status
players.push({player, team, status: "Requested"});

localStorage.setItem("players", JSON.stringify(players));

displayPlayers();

// Clear input fields
document.getElementById("playerName").value = "";
document.getElementById("teamName").value = "";
}

function displayPlayers() {
let list = document.getElementById("playerList");
list.innerHTML = "";

players.forEach(p => {
let item = document.createElement("li");
item.textContent = p.player + " - " + p.team + " (" + p.status + ")";

// Color coding based on status
if (p.status === "Received") {
item.style.color = "green";
} else {
item.style.color = "red";
}

// Toggle status on click
item.onclick = function() {
p.status = (p.status === "Requested") ? "Received" : "Requested";
localStorage.setItem("players", JSON.stringify(players));
displayPlayers();
};

list.appendChild(item);
});
}