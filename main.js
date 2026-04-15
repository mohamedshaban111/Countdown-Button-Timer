let btn = document.querySelector("button");

let minusCount = () => {
  btn.innerHTML -= 1;
  if (parseInt(btn.innerHTML) === 0) {
    clearInterval(counter);
  }
};

let counter = setInterval(minusCount, 1000);
