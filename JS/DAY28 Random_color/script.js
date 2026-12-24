let startBtn = document.getElementById("start");
let stopBtn = document.getElementById("stop");
console.log(startBtn, stopBtn);

function generateColor() {
  console.log("Color Generated");
  let hexStr = "1234567890abcdef";
  //   let randomNumber = Math.ceil(Math.random() * hexStr.length)
  //   console.log(randomNumber)
  //   randomNumber = Math.round(Math.random() * hexStr.length)
  //   console.log(randomNumber)

  let color = "#";

  for (let i = 0; i < 6; i++) {
    let randomNumber = Math.ceil(Math.random() * hexStr.length);
    // console.log(randomNumber);
    // console.log(hexStr.charAt(randomNumber));
    color += hexStr.charAt(randomNumber);
  }
   console.log(color)
  return color;
}
// generateColor();


// let myColor = generateColor();
// console.log(myColor);

startBtn.addEventListener("dblclick", () => {
  interval = setInterval(() => {
    // document.body.style.backgroundColor = generateColor();
    document.body.style.height = "100vh";
    document.body.style.backgroundImage = `linear-gradient(${generateColor()},${generateColor()})`;
  }, 500);
});

stopBtn.addEventListener("click", () => {
  clearInterval(interval);
});
