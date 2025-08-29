/*
Користувач вводить кількість елементів. Створити масив, що складається з вказаної кількості елементів заповнених нулями.
*/

if (confirm("Почати тестування?")) {
  let pro = parseInt(prompt("new arr", "2"));
  const arrNul = new Array(pro).fill(0);

  console.log(arrNul);
}
