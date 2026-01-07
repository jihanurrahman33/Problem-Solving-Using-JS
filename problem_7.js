const getEvenNum = (arr) => {
  const evenNum = [];
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] % 2 === 0) {
      evenNum.push(arr[i]);
    }
  }
  console.log(evenNum);
};

getEvenNum([1, 2, 3, 4, 5, 6]);
