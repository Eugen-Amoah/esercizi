const form = document.getElementById("formReg");

form.addEventListener("submit", function (event) {
  event.preventDefault(); 


  const nome = document.getElementById("nome").value.trim();
  const email = document.getElementById("email").value.trim();

  const data = document.getElementById("data").value;
  const ora = document.getElementById("ora").value;

  const messaggio = document.getElementById("w3review").value.trim();

  const newsletter = document.getElementById("condizioni").checked 
    ? "Sì"
    : "No";


  
if(!nome || !email || !data || !ora || !username || !newsletter){
    alert("compilare tutti i campi");
    return;
}
  const output = `
    <h2>Riepilogo Feedback</h2>
    <p><strong>Nome:</strong> ${nome}</p>
    <p><strong>Email:</strong> ${email}</p>
    <p><strong>Data feedback:</strong> ${data}</p>
    <p><strong>Ora feedback:</strong> ${ora}</p>
    <p><strong>Messaggio:</strong> ${messaggio}</p>
    <p><strong>Newsletter:</strong> ${newsletter}</p>
  `;



  let riepilogoDiv = document.getElementById("riepilogo");
  

  riepilogoDiv.innerHTML = output;
});