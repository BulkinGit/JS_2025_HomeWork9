/*
  Дано масив елементів. Знайти добуток додатних елементів
*/

if (confirm("Почати тестування?")) {
  let number = parseInt(prompt("new arr", "5"));
  const arrNumbers = [];
  let sumAll = 1;
  const getRandom = function (sumArr) {
    for (let i = 0; i < sumArr; i += 1) {
      let randomNum = -100 + Math.floor(Math.random() * (100 - -100 + 1));
      arrNumbers.push(randomNum);
    }
    return arrNumbers;
  };
  let randomNumArr = getRandom(number);

  for (const num of randomNumArr) {
    if (num > 0) {
      sumAll *= num;
      // console.log(index);
    }
  }

  console.log(randomNumArr);
  // console.log(arrNumbers);
  console.log(sumAll);
}
