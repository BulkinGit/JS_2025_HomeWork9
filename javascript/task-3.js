/*
Дано масив елементів. Вивести на екран елементи, що більші за 100
*/

if (confirm("Почати тестування?")) {
  let number = parseInt(prompt("new arr", "5"));
  const arrNumbers = [];

  const getRandom = function (sumArr) {
    for (let i = 0; i < sumArr; i += 1) {
      let randomNum = 20 + Math.floor(Math.random() * (150 - 20 + 1));
      arrNumbers.push(randomNum);
    }
    return arrNumbers;
  };

  const getMoreNum = function (params) {
    for (const num of params) {
      if (num > 100) {
        document.write(`${num} <br>`);
      }
    }
  };

  let randomNumArr = getRandom(number);
  getMoreNum(randomNumArr);

  console.log(randomNumArr);
}
