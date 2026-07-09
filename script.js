/* =====================================
   IPON TRACKER
===================================== */

let balance = Number(localStorage.getItem("balance")) || 0;
let goal = Number(localStorage.getItem("goal")) || 0;
let history = JSON.parse(localStorage.getItem("history")) || [];

const balanceEl = document.getElementById("balance");
const goalInput = document.getElementById("goalInput");
const goalText = document.getElementById("goalText");
const progressBar = document.getElementById("progressBar");

const moneyInput = document.getElementById("moneyInput");
const withdrawInput = document.getElementById("withdrawInput");

const addMoney = document.getElementById("addMoney");
const withdrawMoney = document.getElementById("withdrawMoney");
const setGoal = document.getElementById("setGoal");

const historyList = document.getElementById("historyList");

function peso(amount){
    return "₱" + amount.toLocaleString("en-PH",{
        minimumFractionDigits:2
    });
}

function saveData(){
    localStorage.setItem("balance",balance);
    localStorage.setItem("goal",goal);
    localStorage.setItem("history",JSON.stringify(history));
}

function updateDashboard(){

    balanceEl.textContent = peso(balance);

    goalText.textContent =
    peso(balance) + " / " + peso(goal);

    if(goal>0){

        let percent = (balance/goal)*100;

        if(percent>100){
            percent=100;
        }

        progressBar.style.width = percent + "%";

    }

    renderHistory();

    saveData();

}

function renderHistory(){

    historyList.innerHTML="";

    history.slice().reverse().forEach(item=>{

        const li=document.createElement("li");

        li.innerHTML=
        `
        <span>${item.date}</span>
        <strong>${item.type} ${peso(item.amount)}</strong>
        `;

        historyList.appendChild(li);

    });

}
/* =====================================
   BUTTON FUNCTIONS
===================================== */

// Set Goal
setGoal.addEventListener("click", () => {

    const value = Number(goalInput.value);

    if(value <= 0){
        alert("Please enter a valid savings goal.");
        return;
    }

    goal = value;
    goalInput.value = "";

    updateDashboard();

});

// Add Money
addMoney.addEventListener("click", () => {

    const value = Number(moneyInput.value);

    if(value <= 0){
        alert("Enter a valid amount.");
        return;
    }

    balance += value;

    history.push({
        type:"+",
        amount:value,
        date:new Date().toLocaleString()
    });

    moneyInput.value="";

    updateDashboard();

});

// Withdraw
withdrawMoney.addEventListener("click",()=>{

    const value = Number(withdrawInput.value);

    if(value<=0){
        alert("Enter a valid amount.");
        return;
    }

    if(value>balance){
        alert("Not enough savings.");
        return;
    }

    balance-=value;

    history.push({
        type:"-",
        amount:value,
        date:new Date().toLocaleString()
    });

    withdrawInput.value="";

    updateDashboard();

});

/* =====================================
   PREDICTION CALCULATOR
===================================== */

const predictBtn = document.getElementById("predictBtn");
const predictAmount = document.getElementById("predictAmount");
const frequency = document.getElementById("frequency");
const period = document.getElementById("period");
const predictionResult = document.getElementById("predictionResult");

predictBtn.addEventListener("click",()=>{

    const amount = Number(predictAmount.value);

    if(amount<=0){
        alert("Enter a valid deposit amount.");
        return;
    }

    const freq = Number(frequency.value);
    const days = Number(period.value);

    const deposits = Math.floor(days / freq);

    const future = balance + (amount * deposits);

    predictionResult.textContent = peso(future);

});

/* =====================================
   CHART
===================================== */

const ctx = document.getElementById("myChart");

const myChart = new Chart(ctx,{

    type:"bar",

    data:{

        labels:["Savings"],

        datasets:[{

            label:"Current Savings",

            data:[balance]

        }]

    },

    options:{

        responsive:true,

        plugins:{
            legend:{
                labels:{
                    color:"white"
                }
            }
        },

        scales:{

            y:{
                ticks:{
                    color:"white"
                }
            },

            x:{
                ticks:{
                    color:"white"
                }
            }

        }

    }

});

function refreshChart(){

    myChart.data.datasets[0].data=[balance];

    myChart.update();

}

/* =====================================
   UPDATE
===================================== */

const oldUpdate = updateDashboard;

updateDashboard = function(){

    oldUpdate();

    refreshChart();

}

/* =====================================
   START
===================================== */

updateDashboard();