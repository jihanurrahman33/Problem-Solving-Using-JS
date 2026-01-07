const convertToCapitals = (str) => {
  let capitalized = "";
  for (let i = 0; i < str.length; i++) {
    const char = str[i];
    if (i === 0 || str[i - 1] === " ") {
      capitalized += char.toUpperCase();
    } else {
      capitalized += char;
    }
  }
  console.log(capitalized);
};
convertToCapitals("hello world");
