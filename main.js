let money = parseFloat(prompt("Ваш основной доход за месяц?"));

let totalAmount = null;
let additionalIncome = null;

let isIncome = confirm("Есть ли у вас дополнительный доход?");

if (isIncome) {
    additionalIncome = parseFloat(prompt("Какая сумма дополнительного дохода?"));
    totalAmount = money + additionalIncome;
} else {
    totalAmount = money;
}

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