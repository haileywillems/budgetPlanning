//Global Varables

let totalIncome=0;
let rentExpenses=0;
let utilitiesExpenses=0
let groceriesExpenses=0
let transportationExpenses=0

//Add Salary ()

function addSalary() {
    let salaryInput = document.getElementById("salaryInput");

    let salary=Number(salaryInput.value);
    console.log(salary);
    console.log(typeof salary); //show the data type
    totalIncome = salary
    updateSummary();
}
//Add rent function
function addRent(){
    let rentInput=document.getElementById('rentInput');
    let rent=Number(rentInput.value);
    console.log(rent);
    rentExpenses=rent;
    updateSummary()
}

function addUtilities(){
    let utilitiesInput=document.getElementById('utilitiesInput');
    let Utilities=Number(utilitiesInput.value);
    console.log(Utilities);
    utilitiesExpenses = Utilities;
    updateSummary();
}

function addGroceries(){
    let groceriesInput=document.getElementById('groceriesInput');
    let groceries=Number(groceriesInput.value);
    console.log(groceries);
    updateSummary();
}

function addTransportation(){
    let transportationInput=document.getElementById('transportationInput');
    let transportation=Number(transportationInput.value);
    console.log(transportation);
    updateSummary();
}

function updateSummary() {
    //monthly income
    document.getElementById('totalIncome').innerHTML = totalIncome;
    document.getElementById('rentExpenses').innerHTML = rentExpenses;
    document.getElementById('utilitiesExpenses').innerHTML = utilitiesExpenses;
    document.getElementById('groceriesExpenses').innerHTML = groceriesExpenses;
    document.getElementById('transportationExpenses').innerHTML = transportationExpenses;

    //update yearly projections
    document.getElementById('yearlyIncome').innerHTML = totalIncome * 12;
    document.getElementById('yearlyRent').innerHTML = rentExpenses*12;
    document.getElementById('yearlyUtilities').innerHTML = utilitiesExpenses*12;
    document.getElementById('yearlyGroceries').innerHTML = groceriesExpenses*12;
    document.getElementById('yearlyTransportation').innerHTML = transportationExpenses*12;
}