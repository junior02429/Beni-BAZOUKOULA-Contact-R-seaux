
const canvas = document.getElementById("businessCard");
const ctx = canvas.getContext("2d");
const downloadBtn = document.getElementById("downloadBtn");

const W = canvas.width;
const H = canvas.height;

function loadImage(path) {
  return new Promise((resolve) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => resolve(null);
    img.src = path;
  });
}

function containImage(img, x, y, width, height) {
  if (!img) return;

  const ratio = Math.min(
    width / img.width,
    height / img.height
  );

  const w = img.width * ratio;
  const h = img.height * ratio;

  ctx.drawImage(
    img,
    x + (width - w) / 2,
    y + (height - h) / 2,
    w,
    h
  );
}

function drawContact(y, symbol, label, value) {
  ctx.beginPath();
  ctx.arc(125, y - 10, 27, 0, Math.PI * 2);
  ctx.fillStyle = "#315b80";
  ctx.fill();

  ctx.fillStyle = "#ffffff";
  ctx.font = "bold 23px Arial";
  ctx.textAlign = "center";
  ctx.fillText(symbol, 125, y - 2);

  ctx.textAlign = "left";
  ctx.fillStyle = "#9fc7e7";
  ctx.font = "bold 23px Arial";
  ctx.fillText(label, 180, y - 15);

  ctx.fillStyle = "#ffffff";
  ctx.font = "27px Arial";
  ctx.fillText(value, 180, y + 20);
}

async function createCard() {
  const [photo, silverLogo, sokhiaLogo] =
    await Promise.all([
      loadImage("images/photo.jpg"),
      loadImage("images/logo-silver.png"),
      loadImage("images/logo-sokhia.png")
    ]);

  // Fond blanc
  ctx.fillStyle = "#ffffff";
  ctx.fillRect(0, 0, W, H);

  // Fond bleu marine
  const gradient = ctx.createLinearGradient(0, 0, 1100, H);
  gradient.addColorStop(0, "#102b4e");
  gradient.addColorStop(1, "#1c4b72");

  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, 1100, H);

  // Décoration discrète
  ctx.fillStyle = "rgba(255,255,255,0.05)";
  ctx.beginPath();
  ctx.arc(1000, 100, 350, 0, Math.PI * 2);
  ctx.fill();

  // Nom
  ctx.fillStyle = "#a9d4f5";
  ctx.font = "bold 28px Arial";
  ctx.fillText("CARTE DE VISITE PROFESSIONNELLE", 100, 100);

  ctx.fillStyle = "#ffffff";
  ctx.font = "bold 75px Arial";
  ctx.fillText("BENI S.J", 100, 250);
  ctx.fillText("BAZOUKOULA", 100, 340);

  // Fonction
  ctx.fillStyle = "#b8d9f5";
  ctx.font = "36px Arial";
  ctx.fillText("Fondateur & Entrepreneur", 100, 420);

  // Ligne décorative
  ctx.fillStyle = "#8fc5ed";
  ctx.fillRect(100, 465, 150, 7);

  // Coordonnées
  drawContact(555, "WA", "WHATSAPP", "+242 06 730 17 55");
  drawContact(675, "T", "TÉLÉPHONE", "+242 06 730 17 55");
  drawContact(795, "@", "E-MAIL", "juniorbazoukoula@gmail.com");
  drawContact(915, "in", "LINKEDIN", "beni-s-j-bazoukoula");

  // Localisation
  ctx.fillStyle = "#b8d9f5";
  ctx.font = "26px Arial";
  ctx.fillText("Pointe-Noire, Congo-Brazzaville", 100, 1030);

  // Zone droite blanche
  ctx.fillStyle = "#ffffff";
  ctx.fillRect(1100, 0, 600, H);

  // Photo circulaire
  const cx = 1400;
  const cy = 250;
  const radius = 155;

  ctx.save();
  ctx.beginPath();
  ctx.arc(cx, cy, radius, 0, Math.PI * 2);
  ctx.clip();

  ctx.fillStyle = "#e7eef5";
  ctx.fillRect(cx - radius, cy - radius, radius * 2, radius * 2);

  if (photo) {
    const size = Math.min(photo.width, photo.height);
    const sx = (photo.width - size) / 2;
    const sy = (photo.height - size) / 2;

    ctx.drawImage(
      photo,
      sx, sy, size, size,
      cx - radius, cy - radius,
      radius * 2, radius * 2
    );
  } else {
    ctx.fillStyle = "#12365d";
    ctx.font = "bold 100px Arial";
    ctx.textAlign = "center";
    ctx.fillText("BB", cx, cy + 35);
  }

  ctx.restore();

  // Contour photo
  ctx.beginPath();
  ctx.arc(cx, cy, radius, 0, Math.PI * 2);
  ctx.strokeStyle = "#b8d7f0";
  ctx.lineWidth = 10;
  ctx.stroke();

  // Logos officiels
  containImage(silverLogo, 1160, 500, 480, 180);
  containImage(sokhiaLogo, 1160, 735, 480, 180);

  // Mention finale
  ctx.fillStyle = "#64748b";
  ctx.font = "23px Arial";
  ctx.textAlign = "center";
  ctx.fillText("Technologie • Innovation • Engagement", 1400, 1010);

  ctx.textAlign = "left";
}

// Génération de la carte
createCard();

// Téléchargement PNG
downloadBtn.addEventListener("click", () => {
  const link = document.createElement("a");

  link.download = "Carte-Beni-Bazoukoula.png";
  link.href = canvas.toDataURL("image/png");

  link.click();
});
