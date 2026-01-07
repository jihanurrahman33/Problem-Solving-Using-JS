const pingPong = () => {
  const results = [];
  for (let i = 1; i <= 20; i++) {
    if (i % 3 === 0 && i % 5 === 0) {
      results.push("PingPong");
    } else if (i % 3 === 0) {
      results.push("Ping");
    } else if (i % 5 === 0) {
      results.push("Pong");
    } else {
      results.push(i);
    }
  }
  console.log(...results);
};
pingPong();
