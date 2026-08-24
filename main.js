const foto = document.querySelector("section#foto a img");
const nomoro = document.querySelector("section#content h1.number");
const copyright = document.querySelector("section#content p.copyright");
const data = [
  {
    number: 73,
    copyright: "Chaka Khan",
    image: "fotos/01.jpg",
  },
  {
    number: 27,
    copyright: "Diana Ross",
    image: "fotos/02.jpg",
  },
  {
    number: 49,
    copyright: "Aretha Franklin",
    image: "fotos/03.jpg",
  },
];
let currentIndex = 0;

// add event to remove hide when image has loaded
foto.addEventListener("load", (ev) => {
  foto.classList.remove("hide");
});

function changeItUp(item) {
  foto.classList.add("hide");
  nomoro.textContent = `#${item.number}`;
  copyright.innerHTML = `&copy; ${item.copyright}`;
  foto.src = item.image;
}

foto.addEventListener("click", (ev) => {
  currentIndex = currentIndex + 1;
  if (currentIndex == data.length) {
    currentIndex = 0;
  }
  changeItUp(data[currentIndex]);
});
