const loginBtn = document.getElementById("Loginbtn");

loginBtn.addEventListener("click",handlestart);
function handlestart(){
    loginBtn.textContent="loading";
    setTimeout(()=>{
        document.location="view/login.html";
       
    } , 2000);
}