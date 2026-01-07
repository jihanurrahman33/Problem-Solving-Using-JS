const checkPalindrome = (str) => {
  let reversed = "";
  for (let i = str.length - 1; i >= 0; i--) {
    reversed += str[i];
  }

  if (str === reversed) {
    console.log(true);
  } else {
    console.log(false);
  }
};

checkPalindrome("madam");
checkPalindrome("hello");
