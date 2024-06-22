// ПОЛУЧИТЬ ВЕСЬ СПИСОК ПОЛЬЗОВАТЕЛЕЙ
fetch('https://reqres.in/api/users?per_page=12')
.then(response => response.json())
.then(json => console.log(json))

// ВЫВЕСТИ В КОНСОЛЬ ФАМИЛИИ ВСЕХ ПОЛЬЗОВАТЕЛЕЙ В ЦИКЛЕ
fetch('https://reqres.in/api/users?per_page=12')
.then(response => response.json())
.then(json => {
const users = json.data;
for (let i = 0; i < users.length; i++) {
console.log(users[i].last_name);
}
})
.catch(error => console.error('Error:', error));

// ВЫВЕСТИ В КОНСОЛЬ ФАМИЛИИ которые начинаются на F
fetch('https://reqres.in/api/users?per_page=12')
.then(response => response.json())
.then(json => {
const users = json.data;
const lastNamesF = [];

for (let i = 0; i < users.length; i++) {
if (users[i].last_name.charAt(0) === 'F') {
lastNamesF.push(users[i].last_name);
}
}

console.log(lastNamesF);
})
.catch(error => console.error('Error:', error));
