
const ticketType = document.querySelector('#ticketType');
const numberTickets = document.querySelector('#ticketsNumber');
const startDate = document.querySelector('#startDate');
const endDate = document.querySelector('#endDate');
const workshop = document.querySelector('#workshop');
const userName = document.querySelector('#dataBuyerName');
const userEmail = document.querySelector('#dataBuyerEmail');
const nameError = document.querySelector('#nameError');
const emailError = document.querySelector('#emailError');


const btnCalculatePrice = document.querySelector('#btnCalculatePrice');
const btnConfirmTickets = document.querySelector('#btnConfirmTickets');
const btnCancelTickets = document.querySelector('#btnCancelTickets');
const btnConfirmBuy = document.querySelector('#btnConfirmBuy');
const btnViewDetails = document.querySelector('#viewDetailsBtn');


//const priceDetailsPanel = document.querySelector('#priceDetails');
const resumePanel = document.querySelector('#resumePanel');
const buyerFormPanel = document.querySelector('#buyerForm');
const confirmMessage = document.querySelector('#confirmMessage');
const confirmMessageTitle = document.querySelector('#confirmMessage h3');
const confirmMessageTxt = document.querySelector('#confirmMessage p');

const calculatePriceForm = document.querySelector('#calculatePriceForm');
const formErrors = document.querySelector('#formErrors');
const priceSubtotal = document.querySelector('#priceSubtotal');
const priceDetails = document.querySelector('#priceDetails');
const totalPrice = document.querySelector('#totalPrice');
const viewDetails = document.querySelector('#viewDetails');
const ticketsList = document.querySelector('#ticketsList');
const programList = document.querySelector('#programList');


// Linhas fixas do detalhe do preço: cada uma tem um <p> (texto) e um <span> (valor)
const totalTicketsValue = document.querySelector('#totalTickets span');
const totalDiscountRow = document.querySelector('#totalDiscount');
const totalDiscountText = document.querySelector('#totalDiscount p');
const totalDiscountValue = document.querySelector('#totalDiscount span');
const totalWorkshopRow = document.querySelector('#totalWorkshop');
const totalWorkshopText = document.querySelector('#totalWorkshop p');
const totalWorkshopValue = document.querySelector('#totalWorkshop span');
const totalFinalValue = document.querySelector('#totalFinal span');


// Sessões de 15 a 21 de março de 2027
const sessions = [
    { title: "6G networks: what changes by 2030",           speaker: "Marta Lopes",    date: "2027-03-15", time: "10:00" },
    { title: "Generative AI for telecom operators",         speaker: "Daniel Kim",     date: "2027-03-16", time: "11:30" },
    { title: "Smart cities and privacy",                    speaker: "Sofia Almeida",  date: "2027-03-17", time: "14:00" },
    { title: "Satellites and direct-to-phone connectivity", speaker: "Jonas Berg",     date: "2027-03-18", time: "09:30" },
    { title: "Fighting the global scam epidemic",           speaker: "Aisha Rahman",   date: "2027-03-18", time: "16:00" },
    { title: "Open RAN in the real world",                  speaker: "Lucas Moreau",   date: "2027-03-19", time: "10:30" },
    { title: "Connected health: care beyond the hospital",  speaker: "Inês Carvalho",  date: "2027-03-20", time: "12:00" },
    { title: "The future of mobile gaming",                 speaker: "Kenji Watanabe", date: "2027-03-21", time: "15:30" }
];

let globalVarPrice;
let confirmTimer;   //para o contar o tempo que a cx de confirmação de compra está ativa

// Quando a página acabar de carregar, prepara o formulário
window.addEventListener('load', function () {
    init();
});  

function init(){
       resetPanel();
}


btnConfirmBuy.addEventListener('click', function (event) {
    event.preventDefault();
    const valid = validateUserData();

    if(valid){
        fillConfirmMessage();               
        showConfirmMessagePanel();         

        clearTimeout(confirmTimer);         // se já havia uma contagem a decorrer, cancela-a
        confirmTimer = setTimeout(hideConfirmMessage, 4000);   // fecha sozinha ao fim de 4000 ms = 4 s
    }
});



// Clique fora da caixa de confirmação antecipa o fecho da mensagem
confirmMessage.addEventListener("click", function (event) {
    if (event.target === confirmMessage) {   // só se o clique foi fora da caixa 
        clearTimeout(confirmTimer);          // cancela a contagem: já não é preciso fechar depois
        hideConfirmMessage();
    }
});

btnCancelTickets.addEventListener("click", resetPanel);

btnViewDetails.addEventListener("click",function(event){
  event.preventDefault();
  const visibility = viewDetails.hidden;
  viewDetails.hidden = !visibility;
})

calculatePriceForm.addEventListener("submit",function(event){
    event.preventDefault();
    if(!validateBuyForm()){
        return;
    }
    showResumePanel();
    calculatePrice();

})

btnConfirmTickets.addEventListener("click", function(event){
    event.preventDefault();
    showBuyerFormPanel();
   
})
function fillConfirmMessage(){
    confirmMessageTitle.textContent="Thank you, "+userName.value.trim()+"!";
    confirmMessageTxt.textContent="Your purchase of "+toEuro(globalVarPrice)+" has been registered.";
}

function validateUserData(){
    const email = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
   

    // Limpa os erros anteriores
    nameError.textContent = "";
    emailError.textContent = "";

    userName.classList.remove("inputError");
    userEmail.classList.remove("inputError");

    if(userName.value.trim()===""){              // trim: um nome só com espaços também conta como vazio
        nameError.textContent = "The name field can't be empty.";
        userName.classList.add("inputError");    // borda vermelha na caixa
        return false;
    }

    if(!email.test(userEmail.value.trim())){
        emailError.textContent = "Enter a valid email (e.g. name@domain.com).";
        userEmail.classList.add("inputError");
        return false;
    }

    return true;
}
function countDays(start,end){    
    return end - start + 1; //+1 inclui o proprio dia
}

function calculatePrice(){
    let ticketsPrice = [];

    const start = new Date(startDate.value); 
    const end = new Date(endDate.value );
    const days = countDays(start.getDate(), end.getDate());

    const discount = getDiscount(days);

    for (let d = 0; d < days; d++) { //atribui valor aos bilhetes
        const day = new Date(start);             // cópia da data de início
        day.setDate(start.getDate() + d);        // avança d dias

        let val=0;
        if(ticketType.value==="VIP"){
            if(day.getDate()===20 || day.getDate()===21){   
              val=70;
            }else{
              val=50;
            }
        }else{
            if(day.getDate()===20 || day.getDate()===21){   
              val=45;
            }else{
              val=30;
            }
        }
      
        ticketsPrice.push({
            date:day,
            ticketType:ticketType.value,
            unitPrice:val,
            num:Number(numberTickets.value),
            subtotal:val*Number(numberTickets.value)
        });
    }
    
    let totalTicketsPrice=0;
    for(let i = 0; i<ticketsPrice.length; i++){
        totalTicketsPrice+=ticketsPrice[i].subtotal;
    }
    
    globalVarPrice = calculateFinalPrice(totalTicketsPrice,Number(numberTickets.value),workshop.checked,discount);
   
    //fill Price details sectionhtml
    fillPriceSection(ticketsPrice,workshop.checked,discount,globalVarPrice);
    fillTicketsSection(ticketType.value,numberTickets.value);
    fillProgramSection();  

}
//sessions
function fillProgramSection(){
   const sessions = randomSessions();
    programList.innerHTML="";

   for (const s of sessions) {
        const card = document.createElement("div");
        card.classList.add("session");

        // "2027-03-19" passa a "Fri 19/03"
        const dayText = new Date(s.date ).toLocaleDateString("en-GB", {weekday: "short", day: "2-digit", month: "2-digit"
        });

        const date = document.createElement("span");
        date.classList.add("sessionDate");
        date.textContent = dayText + " · " + s.time;

        const title = document.createElement("span");
        title.classList.add("sessionTitle");
        title.textContent = s.title;

        const speaker = document.createElement("span");
        speaker.classList.add("sessionSpeaker");
        speaker.textContent = s.speaker;

        card.appendChild(date);
        card.appendChild(title);
        card.appendChild(speaker);
        programList.appendChild(card);
    }
}

function randomSessions(){
   // const available = sessions.slice().filter(function (s){ // cópia do array só para o intervalo de datas
  //  return s.date>=startD && s.date<=endD;
   // });   
   const available = sessions.slice();
    const chosen = [];

    
    for (let i = 0; i < 4 && available.length > 0; i++) {
        const index = Math.floor(Math.random() * available.length);   // posição aleatória
        chosen.push(available[index]);   // guarda a sessão escolhida,
        available.splice(index, 1);      // tira-a da cópia: assim não pode sair outra vez
    }

    return chosen;
}

function fillTicketsSection(type,number){
    ticketsList.innerHTML="";
    for(let i=1;i<=number;i++){
    const p = document.createElement('p');
    p.textContent=type + "-" + i;
    p.classList.add("ticket"); //adicionar a classe ticket ao elemento p
    ticketsList.append(p);
    }
}

function calculateFinalPrice(tickets,num,workshop,discount){
    let price=tickets;
    price-=price*discount.value;    // sem desconto, value é 0 e o preço fica igual

      if(workshop){
       price+=25*num;
    }

    return price;
}

// Devolve sempre um objeto com o desconto: 10% (2 dias), 20% (3 ou mais) ou 0 (1 dia)
function getDiscount(days){
    if(days===2){
        return { value: 0.1, description: "Discount 2 days (-10%)" };
    }
    if(days>=3){
        return { value: 0.2, description: "Discount " + days + " days (-20%)" };
    }
    return { value: 0, description: "" };
}

function toEuro(val){
    return val.toFixed(2).replace(".", ",") + "€"; //substitui "." por "," e define 2as casas decimais 
}

function fillPriceSection(price,workshop,discount,total){

    totalPrice.textContent="";
    totalPrice.append(toEuro(total));

    priceDetails.innerHTML="";
    priceSubtotal.innerHTML="";
    let ticketsSubtotal=0;
   for(let i=0;i<price.length;i++){
        const d = document.createElement("p");
        let details = price[i].date.toLocaleDateString("en-GB", { weekday: "short", day: "2-digit", month: "2-digit" })+" "+price[i].ticketType+" "+toEuro(price[i].unitPrice)+" x "+price[i].num;
        d.textContent=details;
        priceDetails.append(d);

        const p = document.createElement("p");
        let subtotal = price[i].subtotal;
        p.textContent=toEuro(subtotal);
        priceSubtotal.append(p);

        ticketsSubtotal+=subtotal;
    }
    
    // Subtotal dos bilhetes
    totalTicketsValue.textContent = toEuro(ticketsSubtotal);


    if(discount.value>0){
        totalDiscountText.textContent = discount.description;
        totalDiscountValue.textContent = toEuro(-ticketsSubtotal * discount.value);
        totalDiscountRow.hidden = false;
    }else{
        totalDiscountRow.hidden = true; //se não houver desconto a linha não aparece
    }

    // Workshop: a linha só aparece se a checkbox estiver marcada
    if(workshop){
        totalWorkshopText.textContent = "Workshop 25,00€ x " + price[0].num;
        totalWorkshopValue.textContent = toEuro(25 * price[0].num);
        totalWorkshopRow.hidden = false;
    }else{
        totalWorkshopRow.hidden = true;//se não houver workshop a linha não aparece
    }

    // Total final (o texto "Total" já está no HTML)
    totalFinalValue.textContent = toEuro(total);
}

function validateBuyForm() {
    const errors = [];

    if (ticketType.value === "") {
        errors.push("Choose a ticket type.");
    }

    // Número de bilhetes: inteiro entre 1 e 6
    const num = Number(numberTickets.value);
    if (!Number.isInteger(num) || num < 1 || num > 6) {
        errors.push("Choose between 1 and 6 tickets.");
    }

    const start = startDate.value;
    const end = endDate.value;
    const firstDay = "2027-03-15";
    const lastDay = "2027-03-21";

    if (start === "" || end === "") {
        errors.push("Choose a start date and an end date.");
    } else {
        if (start < firstDay || start > lastDay || end < firstDay || end > lastDay) {
            errors.push("The event takes place between 15 and 21 March 2027.");
        }
        if (end < start) {
            errors.push("The end date cannot be before the start date.");
        }
    }

    // Mostra os erros na página
    formErrors.innerHTML = "";
    for (const message of errors) {
        const p = document.createElement("p");
        p.textContent = message;
        formErrors.appendChild(p);
    }

    return errors.length === 0; //true or false
}

function showResumePanel() { resumePanel.hidden = false;}
function showBuyerFormPanel() { 
    buyerFormPanel.hidden= false;
    btnConfirmTickets.hidden=true;
    btnConfirmBuy.hidden=false;
}
function showConfirmMessagePanel() { confirmMessage.hidden= false;}
function hideConfirmMessage() { 
    confirmMessage.hidden = true;
    resetPanel();
 }


function resetPanel() {
    resumePanel.hidden = true; // alterar o css aqui não resulta porque há um important no css a editar o hidden.
    buyerFormPanel.hidden = true; 
    btnConfirmBuy.hidden=true;
    btnConfirmTickets.hidden=false;
    confirmMessage.hidden = true;
    ticketType.value = "";
    numberTickets.value="1";
    startDate.value="";
    endDate.value="";
    workshop.checked = false;
    userEmail.value="";
    userName.value="";
    nameError.textContent = "";
    emailError.textContent = "";
    userName.classList.remove("inputError");
    userEmail.classList.remove("inputError");
}