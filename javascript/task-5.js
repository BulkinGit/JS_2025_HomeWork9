/*
5.Дано масив імен. Сформувати масив з перших літер цих імен.

*/

if (confirm("Почати тестування?")) {
  const names = ["Олег", "Ірина", "Діма", "Ольга", "Тімур", "Світлана"];
  const letterArr = [];
  for (const name of names) {
    letterArr.push(name[0]);
  }
  console.log(letterArr);
  document.write(`масив з перших літер наданих імен, виглядає так - ${letterArr}`);
}
