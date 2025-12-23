let remainingTime;
console.log(`Переменная создана. Значение: ${remainingTime}`);

const userDistance = Number(
  prompt("Введите расстояние до пункта назначения (км):")
);
const userSpeed = Number(prompt("Введите комфортную скорость (км/ч):"));

remainingTime = Math.round((userDistance / userSpeed) * 60);
console.log(
  `Осталось минут: ${remainingTime}! Скорость: ${userSpeed} км/ч. Расстояние: ${userDistance} км.`
);

const elapsedTime = Math.round(remainingTime / 2);
remainingTime = Math.round(remainingTime / 2);
const remainingDistance = Math.round(userDistance / 2);
console.log(`Прошло ${elapsedTime} минут.`);
console.log(
  `Осталось минут: ${remainingTime}! Скорость: ${userSpeed} км/ч. Расстояние: ${remainingDistance} км.`
);
