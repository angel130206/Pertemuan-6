let num1 = window.prompt("Masukkan angka-1:");
let num2 = window.prompt("Masukkan angka-2:");

let number = document.getElementById("nomor");
let content = document.getElementById("content");

let newText = document.createElement("p");

let hasil = Number(num1) + Number(num2);

newText.innerText = `Hasil dari ${num1} + ${num2} adalah ${hasil}`;

number.innerText = hasil;
content.appendChild(newText);
