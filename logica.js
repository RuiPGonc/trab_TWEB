
const ticketType = document.querySelector('#ticketType');
const numberTickets = document.querySelector('#ticketsNumber');
const startDate = document.querySelector('#startDate');
const endDate = document.querySelector('#endDate');
const workshop = document.querySelector('#workshop');
const userName = document.querySelector('#dataBuyerName');
const userEmail = document.querySelector('#dataBuyerEmail');


const btnCalculatePrice = document.querySelector('#btnCalculatePrice');
const btnConfirmTickets = document.querySelector('#btnConfirmTickets');
const btnCancelTickets = document.querySelector('#btnCancelTickets');
const btnConfirmBuy = document.querySelector('#btnConfirmBuy');


//const priceDetailsPannel = document.querySelector('#priceDetails');
const resumePannel = document.querySelector('#resumePannel');
const buyerFormPannel = document.querySelector('#buyerForm');
const confirmMessage = document.querySelector('#confirmMessage');

const buyerForm = document.querySelector('#buyerForm');
const calculatePriceForm = document.querySelector('#calculatePriceForm');


// Quando a página acabar de carregar, prepara o formulário
window.addEventListener('load', function () {
    init();
});

function init(){
    ticketType.value = "";
    numberTickets.value="1";
    startDate.value="";
    endDate.value="";
    workshop.checked = false;
    userEmail.value="";
    userName.value="";
    resetPainel();
}

// O formulário não é enviado para nenhum servidor: o cálculo é feito aqui
calculatePriceForm.addEventListener('submit', function (event) {
    event.preventDefault();
});
buyerForm.addEventListener('submit', function (event) {
    event.preventDefault();
});

btnCancelTickets.addEventListener("click", resetPainel);

btnCalculatePrice.addEventListener("submit",submitCalculate);

function submitCalculate(){
    showResumePannel();

}

function showResumePannel() { resumePannel.hidden = false;}
function showBuyerFormPannel() { buyerForm.hidden= false;}
function showConfirmMessagePannel() { confirmMessage.hidden= false;}


function resetPainel() {
    resumePannel.hidden = true;
    buyerFormPannel.hidden = true;
    confirmMessage.hidden = true;
    //painelStatus.classList.remove('aprovado','reprovado');
    //msg.style.display='none';
    //uNome.setCustomValidity('');
    //pNome.setCustomValidity('');
   // notaTP.setCustomValidity('');
    //painelNotaTP.style.visibility = "hidden";
}