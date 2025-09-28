// 1

// let a = 'чай';
// switch (a) {
//     case 'кава':
//         console.log('кава');
//         break;
//     case 'чай':
//         console.log('чай');
//         break;
//     case 'сік':
//         console.log('сік');
//         break;
// }

// 2

// let day = prompt("Введіть день тижня");
// switch (true) {
//     case day === 'понеділок' || day === 'вівторок' || day === 'середа' || day === 'четверг' || day === "п'ятниця":
//         console.log('Робочий день');
//         break;
//     case day === 'субота' || day === 'неділя':
//         console.log("Вихідний");
//         break;
//     default:
//         console.log("Дані введені неправильно");
// }

// 3

// let a = prompt("Введіть номер місяця");
// switch (a) {
//     case '12':
//     case '1':
//     case '2':
//         console.log('Зима');
//         break;
//     case '3':
//     case '4':
//     case '5':
//         console.log('Весна');
//         break;
//     case '6':
//     case '7':
//     case '8':
//         console.log("Літо");
//         break;
//     case '9':
//     case '10':
//     case '11':
//         console.log("Осінь");
//         break;
//     default:
//         console.log("Число не є числом місяця");
// }

// 4

// let color = 'червоний';
// switch (color) {
//     case 'червоний':
//         console.log("Стій");
//         break;
//     case 'жовтий':
//         console.log("Чекай");
//         break;
//     case 'зелений':
//         console.log("Йди");
// }

// 5

// let firstNumber = Number(prompt("Введіть перше число"));
// let secondNumber = Number(prompt("Введіть друге число"));
// let operator = prompt("Виберіть оператор: +,-,*,/,%,**");
// switch (operator) {
//     case '+':
//         console.log(firstNumber + secondNumber);
//         break;
//     case '-':
//         console.log(firstNumber - secondNumber);
//         break;
//     case '*':
//         console.log(firstNumber * secondNumber);
//         break;
//     case '/':
//         if (secondNumber === 0) {
//             console.log("На нуль ділити не можна,Помилка");
//         }
//         else {
//             console.log(firstNumber / secondNumber);
//         }
//         break;
//     case '%':
//         console.log(firstNumber % secondNumber);
//         break;
//     case '**':
//         console.log(firstNumber ** secondNumber);
//         break;
//     default:
//         console.log("Оператор вибраний неправильно або нечислове введеня або ділення на нуль");
// }