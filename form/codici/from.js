const form= document.getElementById("formReg");

form.addEventListener("submit", function(event){
event.preventDefault();

const nome= document.getElementById("nome").value.trim();
const email= document.getElementById("email").value.trim();
const data= document.getElementById("data").value;
const username= document.getElementById("username").value.trim();
const password= document.getElementById("password").value.trim();
const ripeti= document.getElementById("ripeti").value.trim();
const condizioni= document.getElementById("condizioni").checked

if(!nome || !email || !data || !username || !password ||
    !ripeti || !condizioni
){
    alert("compilare tutti i campi");
    return;
}

if(password!=ripeti){
    alert("le password non coincidono");
    return;
}
alert("registrazione effetuata");
return;
} 
)