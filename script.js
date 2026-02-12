'use strict';

function getRandomInt() {
    const secretNumber = Math.floor(Math.random() * 100) + 1;
    console.log('Загаданное число:', secretNumber);

        function play(){
            const answer = prompt('Угадайте число от 1 до 100');
            if (answer === null){
                alert('Игра окончена');
                return;
            }
            const number = Number(answer);
            if (isNaN(number) || answer.trim() === ''){
                alert('Введите число!');
                return play();     
            }
            if (number > secretNumber){
                alert('Загаданное число меньше');
                return play();
            }
            if (number < secretNumber){
                alert('Загаданное число больше');
                return play();
            } else {
                alert('Поздравляю, Вы угадали!!!');
                return;
            }
        }
        return play();
}

getRandomInt(); 
