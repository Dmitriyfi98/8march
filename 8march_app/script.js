let slides = [
  {img: "images/photo1.jpg", text: "Привет кисик ❤️"},
  {img: "images/photo2.jpg", text: "С наступающим 8 марта тебя🌷"},
  {img: "images/photo3.jpg", text: "Ты самая красивая и милая у меня! 💖"},
  {img: "images/photo4.jpg", text: "Я тебя очень сильно люблю 💌"}
];

let index = 0;

const slideImg = document.getElementById("slide-img");
const slideText = document.getElementById("slide-text");
const nextBtn = document.getElementById("next-btn");

nextBtn.addEventListener("click", () => {
  index++;
  if(index >= slides.length) index = 0; // можно закончить или повторить
  slideImg.src = slides[index].img;
  slideText.textContent = slides[index].text;
});