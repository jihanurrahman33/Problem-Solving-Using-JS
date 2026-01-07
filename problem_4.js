const findMax = (arr) => {
  let max = arr[0];

  for (let i = 0; i < arr.length - 1; i++) {
    if (arr[i + 1] > max) {
      max = arr[i + 1];
    }
  }
  console.log(max);
};
findMax([5, 1, 9, 3]);
