import "./transfert.js";
const user = JSON.parse(sessionStorage.getItem("current user"));

document.getElementById("greetingName").textContent = user.name;



/*const today = new Date();
document.getElementById("currentDate").textContent = today.toDateString();

*/
const wallet = user.wallet;


document.getElementById("availableBalance").textContent =
wallet.balance + " " + wallet.currency;


const revenus = wallet.transactions
.filter(t => t.type === "credit")
.reduce((total , t) => total + t.amount , 0);


const depenses = wallet.transactions
.filter(t => t.type === "debit")
.reduce((total , t) => total + t.amount , 0);


document.getElementById("monthlyIncome").textContent =
revenus + " " + wallet.currency;

document.getElementById("monthlyExpenses").textContent =
depenses + " " + wallet.currency;


document.getElementById("activeCards").textContent =
wallet.cards.length;


