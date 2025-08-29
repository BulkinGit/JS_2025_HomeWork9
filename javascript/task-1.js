/*
2. Користувач вводить кількість елементів. Створити масив, у якому перша половина заповнена 1-цями, а друга
    заповнена
    7-ками.
*/
if (confirm("Почати тестування?")) {
  let creationArr = parseInt(prompt("new arr", "5"));
  let firstArr = Math.floor(creationArr / 2);
  let secondArr = creationArr - firstArr;

  const arrNul = new Array(firstArr).fill(0);
  const arrSeven = new Array(secondArr).fill(7);

  const arrAll = [...arrNul, ...arrSeven];

  console.log(arrAll);
  document.write(arrAll);
}
