(() => {
  const audio = document.getElementById("backgroundMusic");
  const playButton = document.getElementById("playPause");
  const previousButton = document.getElementById("previousTrack");
  const nextButton = document.getElementById("nextTrack");
  const volume = document.getElementById("volume");
  const status = document.getElementById("trackStatus");
  const title = document.getElementById("trackTitle");
  const welcome = document.getElementById("welcome");
  const content = document.getElementById("siteContent");
  const openGift = document.getElementById("openGift");
  const record = document.querySelector(".record");
  const trackButtons = [...document.querySelectorAll(".track-choice")];
  const volumeToggle = document.getElementById("toggleVolume");
  const miniVolume = document.getElementById("miniVolume");
  const progressFill = document.getElementById("progressFill");
  const openLetter = document.getElementById("openLetter");
  const letterReveal = document.getElementById("letterReveal");
  const revealFinal = document.getElementById("revealFinal");
  const finalMessage = document.getElementById("finalMessage");

  const tracks = [
    { title: "Amigos", src: "audio/Amigos.mp3" },
    { title: "Cómplices", src: "audio/Cómplices.mp3" },
    { title: "La Diferencia", src: "audio/La%20Diferencia.mp3" },
    { title: "Cámara de Faltas", src: "audio/C%C3%A1mara%20de%20Faltas.mp3" }
  ];

  let current = 0;
  let heartsCreated = false;
  let fadeFrame = null;
  const initialVolume = 0.15;
  audio.volume = initialVolume;
  volume.value = String(initialVolume);

  function selectTrack(index, autoplay = false) {
    current = (index + tracks.length) % tracks.length;
    audio.src = tracks[current].src;
    title.textContent = tracks[current].title;
    status.textContent = "Lista para reproducir";
    trackButtons.forEach((button, i) => button.classList.toggle("active", i === current));
    if (autoplay) {
      audio.play().catch(() => { status.textContent = "Pulsa reproducir para escuchar"; });
    }
  }
  selectTrack(0);

  playButton.addEventListener("click", () => {
    if (audio.paused) audio.play().catch(() => { status.textContent = "No se pudo reproducir este archivo"; });
    else audio.pause();
  });
  previousButton.addEventListener("click", () => selectTrack(current - 1, true));
  nextButton.addEventListener("click", () => selectTrack(current + 1, true));
  trackButtons.forEach(button => button.addEventListener("click", () => selectTrack(Number(button.dataset.track), true)));
  volume.addEventListener("input", () => { audio.volume = Number(volume.value); });

  audio.addEventListener("playing", () => {
    playButton.textContent = "Ⅱ";
    status.textContent = "Reproduciendo ahora";
    record?.classList.add("playing");
  });
  audio.addEventListener("pause", () => {
    playButton.textContent = "▶";
    status.textContent = "En pausa";
    record?.classList.remove("playing");
  });
  audio.addEventListener("ended", () => selectTrack(current + 1, true));
  audio.addEventListener("error", () => { status.textContent = "No se pudo cargar la canción"; });
  audio.addEventListener("timeupdate", () => {
    if (progressFill && Number.isFinite(audio.duration) && audio.duration > 0) {
      progressFill.style.width = `${(audio.currentTime / audio.duration) * 100}%`;
    }
  });
  if (volumeToggle && miniVolume) {
    volumeToggle.addEventListener("click", () => miniVolume.classList.toggle("open"));
  }

  function startMusicSoftly() {
    if (fadeFrame) cancelAnimationFrame(fadeFrame);
    const targetVolume = Number(volume.value);
    audio.volume = 0;
    audio.play().then(() => {
      const duration = 1800;
      const startTime = performance.now();
      function fadeIn(now) {
        const progress = Math.min((now - startTime) / duration, 1);
        audio.volume = Math.min(targetVolume * progress, 1);
        if (progress < 1 && !audio.paused) fadeFrame = requestAnimationFrame(fadeIn);
      }
      fadeFrame = requestAnimationFrame(fadeIn);
    }).catch(() => {
      audio.volume = targetVolume;
      status.textContent = "Pulsa reproducir para escuchar";
    });
  }

  function createFloatingHearts() {
    if (heartsCreated) return;
    heartsCreated = true;
    const field = document.querySelector(".petal-field");
    if (!field) return;
    for (let i = 0; i < 22; i++) {
      const heart = document.createElement("span");
      heart.className = "floating-heart";
      heart.textContent = "♥";
      heart.style.left = `${Math.random() * 100}%`;
      heart.style.setProperty("--heart-duration", `${5 + Math.random() * 5}s`);
      heart.style.setProperty("--heart-size", `${12 + Math.random() * 17}px`);
      heart.style.animationDelay = `${Math.random() * 2}s`;
      field.appendChild(heart);
      heart.addEventListener("animationend", () => heart.remove());
    }
  }

  if (openGift && welcome && content) {
    openGift.addEventListener("click", () => {
      startMusicSoftly();
      createFloatingHearts();
      welcome.classList.add("leaving");
      setTimeout(() => {
        welcome.classList.add("hidden");
        content.classList.remove("hidden");
        window.scrollTo({ top: 0, behavior: "smooth" });
      }, 250);
    });
  }

  if (openLetter && letterReveal) {
    openLetter.addEventListener("click", () => {
      if (!letterReveal.classList.contains("hidden")) return;
      letterReveal.classList.remove("hidden");
      openLetter.classList.add("opened");
      openLetter.setAttribute("aria-expanded", "true");
      const hint = openLetter.querySelector(".envelope-hint");
      if (hint) hint.textContent = "Carta descubierta ♡";
      setTimeout(() => letterReveal.scrollIntoView({ behavior: "smooth", block: "center" }), 150);
    });
  }

  if (revealFinal && finalMessage) {
    revealFinal.addEventListener("click", () => {
      finalMessage.classList.remove("hidden");
      revealFinal.disabled = true;
      revealFinal.textContent = "Sorpresa descubierta ♡";
      setTimeout(() => finalMessage.scrollIntoView({ behavior: "smooth", block: "center" }), 150);
    });
  }

  const field = document.querySelector(".petal-field");
  if (field) {
    for (let i = 0; i < 34; i++) {
      const petal = document.createElement("span");
      petal.className = "petal";
      petal.style.left = `${Math.random() * 100}%`;
      petal.style.setProperty("--delay", `${Math.random() * -15}s`);
      petal.style.setProperty("--duration", `${9 + Math.random() * 9}s`);
      petal.style.setProperty("--rotation", `${Math.random() * 180}deg`);
      petal.style.setProperty("--petal", ["#e8b6c9", "#f3d5df", "#d99bb5", "#f0c5d4"][i % 4]);
      field.appendChild(petal);
    }
  }
})();
