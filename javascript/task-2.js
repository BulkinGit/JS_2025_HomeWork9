/*
3. Користувач вводить кількість елементів. Створити масив, у якому перші 5 елементів заповнені 1-цями, а інші до кінця масиву заповнені 7-ками.
*/

if (confirm("Почати тестування?")) {
  let creationArr = parseInt(prompt("new arr", "5"));
  const arrAll = new Array(creationArr).fill(1, 0, 5).fill(7, 5);
  console.log(arrAll);
  document.write(arrAll);
}
