let bigNum = 24000000000000000000000000n
console.log('bigNum',bigNum,'Тип данных:',typeof bigNum);

let num = 2500
console.log('num',num,'Тип данных:',typeof num);

let stroka ='Добрый день'
console.log('stroka',stroka,'Тип данных:',typeof stroka);

let ishow = true
console.log('ishow',ishow,'Тип данных:',typeof ishow);

let test = 25 < 10
console.log('test:',test);

let test2 = null
console.log('test2',test2,'Тип данных:',typeof test2);

let test3
console.log('test3',test3,'Тип данных:',typeof test3);

let text = '  я СтуденТ КуРса FronteNd рoзрoботкэ     '
console.log('text',text)
console.log('text',text.trim().length);

let text2 = text.replace('рoзрoботкэ','разработчик')
console.log('text2',text2)

console.log(text2.toLowerCase());

let oneNumber = prompt("Введите число");
let operator = prompt("Введите оператор");
let twoNumber = prompt("Введите второе число");

funcMap = new Map();
funcMap.set("+", add);
funcMap.set("-", decrease);
funcMap.set("*", multiply);
funcMap.set("/", divide);

function add(x, y) {
  return x + y;
}

function decrease(x, y) {
  return x - y;
}

function divide(x, y) {
  console.assert(y !== 0, "Пытались поделить на 0");
  return x / y;
}

function multiply(x, y) {
  return x * y;
}

function calculate(oneNumber, twoNumber, operator) {
  if (!funcMap.has(operator)) alert("Неизвестный выражение");
  let func = funcMap.get(operator);
  return func(oneNumber, twoNumber);
}

let result = calculate(oneNumber, twoNumber, operator);

alert("Результат: " + result);