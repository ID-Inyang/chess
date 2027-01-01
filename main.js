let app = document.getElementById("app");

app.style.backgroundColor = "lightblue";

let row = document.createElement("div");
row.classList.add("row");


for (let i = 0; i < 8; i++){
    let square = document.createElement("square")
    square.classList.add("square")
    row.appendChild(square)
}

app.appendChild(row)