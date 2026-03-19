const playBtn = document.getElementById("playBtn");
const audio = document.getElementById("audio1");
const range = document.querySelector(".episode .player input");

let playing = false;

playBtn.addEventListener("click", () => {

  if (!playing) {
    audio.play();
    playBtn.textContent = "❚❚";
    playing = true;
  } else {
    audio.pause();
    playBtn.textContent = "▶";
    playing = false;
  }

});

/* actualizar la barra mientras suena */
audio.addEventListener("timeupdate", () => {

  const percent = (audio.currentTime / audio.duration) * 100;
  range.value = percent;

});

/* mover el audio con la barra */
range.addEventListener("input", () => {

  const time = (range.value / 100) * audio.duration;
  audio.currentTime = time;

});