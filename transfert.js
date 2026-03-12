const user = JSON.parse(sessionStorage.getItem("current user"));
document.addEventListener("DOMContentLoaded", function(){

const transferBtn = document.getElementById("transferBtn");

if(transferBtn){

transferBtn.addEventListener("click", function(){
    console.log("clicked");

const amount = Number(document.getElementById("amount").value);
const beneficiaire = document.getElementById("beneficiaire").value;

const result = document.getElementById("transferResult");

result.textContent = "Checking amount...";

setTimeout(()=>{

if(amount <= 0){
result.textContent = "Montant invalide";
return;
}

result.textContent = "Checking solde...";

setTimeout(()=>{

if(user.wallet.balance < amount){
result.textContent = "Solde insuffisant";
return;
}

result.textContent = "Checking bénéficiaire...";

setTimeout(()=>{

if(!beneficiaire){
result.textContent = "Bénéficiaire invalide";
return;
}

result.textContent = "Création transaction...";

setTimeout(()=>{

const debit = {
id: Date.now(),
type:"debit",
amount:amount,
date:new Date().toLocaleDateString(),
from:user.name,
to:beneficiaire
};

user.wallet.transactions.push(debit);

user.wallet.balance -= amount;

result.textContent = "Transfert réussi ✅";

document.getElementById("availableBalance").textContent =
user.wallet.balance + " " + user.wallet.currency;

},1000);

},1000);

},1000);

},1000);

});

}

});