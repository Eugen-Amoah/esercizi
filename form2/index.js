const form= document.getElementById("formReg");
const btnAggiungi= document.getElementById("btn_aggiungi")
const btnRimuovi= document.getElementById("btn_rimuovi")
const tableBody= document.querySelector("#tabellaPersone tbody")

let people= JSON.parse(localStorage.getItem("people"))|| []
aggiornaTabella()
btnAggiungi.addEventListener("click", () =>
{
    const nome= document.getElementById("nome").value.trim();
    const cognome= document.getElementById("cognome").value.trim();
    const dob= document.getElementById("data").value.trim();
    const email= document.getElementById("email").value.trim();

    if(!nome || !cognome || !email || !dob){
        alert("compila tutti i dati")
        return
    }

    const person={nome, cognome, email, dob}
    people.push(person);

    salvaInLocalStorage();
    aggiornaTabella();
    form.reset();
})
function aggiornaTabella(){
    tableBody.innerHTML="";
    people.forEach((person, index) => {
        const row= document.createElement("tr");
        row.innerHTML=`
        <td>${person.nome}</td>
        <td>${person.cognome}</td>
        <td>${person.email}</td>
        <td>${person.dob}</td>
        <td><button onclick="rimuoviSingolaPersona(${index})">Rimuovi</button></td>
        `;
        tableBody.appendChild(row);
    });
   }
   function rimuoviSingolaPersona(index){
    people.splice(index,1);
    salvaInLocalStorage();
    aggiornaTabella();
   }
   function salvaInLocalStorage(){
    localStorage.setItem("people", JSON.stringify(people));
   }
   
    btnRimuovi.addEventListener("click", () =>{
        localStorage.removeItem(people)
        //salvaInLocalStorage();
        //let people= JSON.parse(localStorage.getItem("people"))|| []
        aggiornaTabella();
        //form.reset;


    })

   