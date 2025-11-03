document.addEventListener("DOMContentLoaded", function () {
  let pisteet = 0;
  let planetSpinning = false;

  const planeetat = [
    { nimi: "Merkurius", kuva: "resurssit/mercury.png", arvo: 1, todennakoisyys: 50, koko: 120 },
    { nimi: "Venus", kuva: "resurssit/venus.png", arvo: 2, todennakoisyys: 25, koko: 160 },
    { nimi: "Mars", kuva: "resurssit/mars.png", arvo: 3, todennakoisyys: 15, koko: 140 },
    { nimi: "Maa", kuva: "resurssit/earth.png", arvo: 4, todennakoisyys: 8, koko: 170 },
    { nimi: "Neptunus", kuva: "resurssit/neptune.png", arvo: 5, todennakoisyys: 4, koko: 190 },
    { nimi: "Uranus", kuva: "resurssit/uranus.png", arvo: 6, todennakoisyys: 3, koko: 200 },
    { nimi: "Saturnus", kuva: "resurssit/saturn.png", arvo: 8, todennakoisyys: 2, koko: 240 },
    { nimi: "Jupiter", kuva: "resurssit/jupiter.png", arvo: 10, todennakoisyys: 1, koko: 260 },
    { nimi: "Aurinko", kuva: "resurssit/sun.png", arvo: 20, todennakoisyys: 0.2, koko: 320 }
  ];

  function satunnainenPlaneetta() {
    const summa = planeetat.reduce((a, p) => a + p.todennakoisyys, 0);
    let arpa = Math.random() * summa;
    for (const p of planeetat) {
      if (arpa < p.todennakoisyys) return p;
      arpa -= p.todennakoisyys;
    }
    return planeetat[0];
  }

  const kuva = document.getElementById("planeetta");
  const pisteNaytto = document.getElementById("pisteet");
  const klikÄäni = new Audio("resurssit/click1.mp3");
  klikÄäni.volume = 0.4;

  const ambiAudio = new Audio("resurssit/space_ambient.mp3");
  ambiAudio.loop = true;
  ambiAudio.volume = 0.4;

  const ambiBtn = document.getElementById("ambiBtn");
  const ambiVol = document.getElementById("ambiVol");
  let ambiOn = false;

  ambiBtn.addEventListener("click", () => {
    if (!ambiOn) {
      ambiAudio.play().catch(()=>{});
      ambiOn = true;
      ambiBtn.innerHTML = '<i class="fa-solid fa-music"></i>ON';
      ambiVol.classList.add("show");
    } else {
      ambiAudio.pause();
      ambiOn = false;
      ambiBtn.innerHTML = '<i class="fa-solid fa-music"></i>OFF';
      ambiVol.classList.remove("show");
    }
  });

  ambiVol.addEventListener("input", () => {
    ambiAudio.volume = ambiVol.value;
  });

  const asetuksetBtn = document.getElementById("asetuksetBtn");
  const asetuksetPaneeli = document.getElementById("asetuksetPaneeli");
  const closePaneeli = document.getElementById("closePaneeli");

  asetuksetBtn.style.opacity = 1;
  asetuksetBtn.style.pointerEvents = "auto";

  asetuksetBtn.addEventListener("click", () => {
    asetuksetBtn.style.opacity = 0;
    asetuksetBtn.style.pointerEvents = "none";
    setTimeout(()=>{ asetuksetPaneeli.classList.add("show"); }, 100);
  });

  closePaneeli.addEventListener("click", () => {
    asetuksetPaneeli.classList.remove("show");
    setTimeout(()=>{ 
      asetuksetBtn.style.opacity = 1; 
      asetuksetBtn.style.pointerEvents = "auto"; 
    }, 400);
  });

  let currentPlanet = satunnainenPlaneetta();
  kuva.src = currentPlanet.kuva;
  kuva.width = currentPlanet.koko;
  kuva.style.position = "absolute";
  kuva.style.top = "50%";
  kuva.style.left = "50%";
  kuva.style.transform = "translate(-50%, -50%)";

  kuva.addEventListener("click", (e) => {
    klikÄäni.currentTime = 0;
    klikÄäni.play().catch(()=>{});

    pisteet += currentPlanet.arvo;
    pisteNaytto.textContent = `Pisteet: ${pisteet}`;

    const plussa = document.createElement("span");
    plussa.textContent = `+${currentPlanet.arvo}`;
    plussa.style.position = "absolute";
    plussa.style.left = (e.clientX + window.scrollX) + "px";
    plussa.style.top = (e.clientY + window.scrollY) + "px";
    plussa.style.fontSize = "1.5rem";
    plussa.style.fontWeight = "bold";
    plussa.style.color = "white";
    plussa.style.textShadow = "0 0 8px white, 0 0 4px black";
    plussa.style.zIndex = 6;
    plussa.style.pointerEvents = "none";
    document.body.appendChild(plussa);

    let opasiteetti = 1;
    let y = e.clientY + window.scrollY;
    const animaatio = setInterval(() => {
      y -= 2;
      opasiteetti -= 0.05;
      plussa.style.top = y + "px";
      plussa.style.opacity = opasiteetti;
      if (opasiteetti <= 0) {
        clearInterval(animaatio);
        plussa.remove();
      }
    }, 16);

    currentPlanet = satunnainenPlaneetta();
    kuva.src = currentPlanet.kuva;
    kuva.width = currentPlanet.koko;

    if(!planetSpinning){
      planetSpinning = true;
      kuva.classList.add("spin");
    }
  });

  const tahtitaivas = document.getElementById("tahtitaivas");
  const tahtiLkm = 200;
  for (let i = 0; i < tahtiLkm; i++) {
    const t = document.createElement("div");
    t.classList.add("taehti");
    const koko = Math.random() * 2 + 0.8;
    const x = Math.random() * 100;
    const y = Math.random() * 100;
    const delay = Math.random() * 2;
    t.style.width = `${koko}px`;
    t.style.height = `${koko}px`;
    t.style.left = `${x}%`;
    t.style.top = `${y}%`;
    t.style.animationDelay = `${delay}s`;
    tahtitaivas.appendChild(t);
  }
});
