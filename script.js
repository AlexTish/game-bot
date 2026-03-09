'use strict';

function getRandomInt(initialAttempts = 10) {
    const secretNumber = Math.floor(Math.random() * 100) + 1;
    console.log('Загаданное число:', secretNumber);

        function play(attempts){

            if (attempts <= 0){
                const restart = confirm('Попытки закончились, хотите сыграть еще?');
                if (restart){
                    getRandomInt.play(10);
                } else {
                    alert('До свидания!');
                    return;
                }
            }

            const answer = prompt(`Угадайте число от 1 до 100. Осталось попыток: ${attempts}`);
            if (answer === null){
                alert('Игра окончена');
                return;
            }
            const number = Number(answer);
            if (isNaN(number) || answer.trim() === ''){
                alert('Введите число!');
                return play(attempts);     
            }
            if (number > secretNumber){
                alert(`Загаданное число меньше, осталось попыток: ${attempts - 1}`);
                return play(attempts - 1);
            }
            if (number < secretNumber){
                alert(`Загаданное число больше, осталось попыток: ${attempts - 1}`);
                return play(attempts - 1);
            }

            const playAgain = confirm('Поздравляю, Вы угадали!!! Хотели бы сыграть еще?');
            if (playAgain) {
                return getRandomInt(10);
            } else {
                alert('До свидания!');
                return;
        }
    }
    return play(initialAttempts);
}

getRandomInt(10);
