const foto = document.querySelector("section#foto a img");
const nomoro = document.querySelector("section#content h1.number");
const foto1 = "fotos/01.jpg";
const foto2 = "fotos/02.jpg";
const foto3 = "fotos/03.jpg";

foto.addEventListener("click", (ev) => {
  // parse url get the path only, trim the first slash
  const path = new URL(foto.src).pathname.substring(1);
  if (path == foto1) {
    foto.src = foto2;
    nomoro.innerHTML = `#27`;
  } else if (path == foto2) {
    nomoro.innerHTML = `#49`;
    foto.src = foto3;
  } else {
    foto.src = foto1;
    nomoro.innerHTML = `#73`;
  }
  console.log(foto.src, Math.random());
});
