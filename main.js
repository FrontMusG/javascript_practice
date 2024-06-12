let money = parseFloat(prompt("Ваш основной доход за месяц?"));
 if (isNaN(money)) { 
    alert("Введите цифры"); 
}
 else { 
    // код для обработки числового значения 
}

do {
    money = prompt('Ввод пустой строки запрещается',"");}
    while(!money);

let totalAmount = null;
let additionalIncome = null;

let isIncome = confirm("Есть ли у вас дополнительный доход?");

if (isIncome) {
    additionalIncome = parseFloat(prompt("Какая сумма дополнительного дохода?"));
    totalAmount = money + additionalIncome;
} else {
    totalAmount = money;
}
do {
    isIncome = prompt('Ввод пустой строки запрещается',"");}
    while(!isIncome);

if (totalAmount > 120000) {
    alert("У вас высокий уровень дохода");
} else if (totalAmount > 40000 && totalAmount <= 120000) {
    alert("У вас средний уровень дохода");
} else if (totalAmount <= 40000 && totalAmount > 0) {
    alert("К сожалению, у вас уровень дохода ниже среднего");
} else if (totalAmount < 0) {
    alert("Что-то пошло не так");
} else {
    alert("Не удалось определить уровень дохода");
}