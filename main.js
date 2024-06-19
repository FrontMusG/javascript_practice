function NumberGame() {
  const targetNumber = Math.floor(Math.random() * 100) + 1;
  
  function askUser() {
  const userInput = prompt("Угадай число от 1 до 100");
  
  if (userInput === null) {
  alert("Игра окончена");
  return;
  }
  
  const userNumber = parseInt(userInput, 10);
  
  if (isNaN(userNumber)) {
  alert("Введи число!");
  askUser();
  return;
  }
  
  if (userNumber > targetNumber) {
  alert("Загаданное число меньше");
  askUser();
  } else if (userNumber < targetNumber) {
  alert("Загаданное число больше");
  askUser();
  } else {
  alert("Поздравляю, Вы угадали!!!");
  }
  }
  
  askUser();
  }
  
  NumberGame();