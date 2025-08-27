
document.addEventListener("DOMContentLoaded", () => {
  const colorBox = document.getElementById("colorbox");
  const changeColorBtn = document.getElementById("buttonstyle");

  function getRandomColor() {
    const letters = "0123456789ABCDEF";
    let color = "#";
    for (let i = 0; i < 6; i++) {
      color += letters[Math.floor(Math.random() * 16)];
    }
    return color;
  }

  changeColorBtn.addEventListener("click", () => {
    const newColor = getRandomColor();
    colorBox.style.backgroundColor = newColor;
  });
});
