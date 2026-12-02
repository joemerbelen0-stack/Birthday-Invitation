// ==========================================
// 📸 CHANGE YOUR PHOTOS HERE!
// Paste the image links (URLs) between the quotes.
// Make sure to use square images for the best look.
// ==========================================

const lolaPhotos = [
  "lola.png.jpg", // Front Photo
  "lola.png.jpg"  // Back Photo
];

// ==========================================

// Function to generate the HTML for the flipping photo
function getFlipPhotoHTML() {
  return `
    <div class="flip-photo-wrapper" onclick="this.classList.toggle('is-flipped')">
      <div class="flip-photo-inner">
        <div class="flip-photo-front">
          <img src="${lolaPhotos[0]}" alt="Lola Photo Front">
        </div>
        <div class="flip-photo-back">
          <img src="${lolaPhotos[1]}" alt="Lola Photo Back">
        </div>
      </div>
    </div>
  `;
}

// Inject the flip photo into the main card on load
document.getElementById('photoContainer1').innerHTML = getFlipPhotoHTML();

const bulacan = document.getElementById("bulacan");
const baguio = document.getElementById("baguio");
const message = document.getElementById("message");
const card = document.getElementById("mainCard");

let won = false;

function runAway() {
  if (won) return;

  const cardRect = card.getBoundingClientRect();
  const btnW = bulacan.offsetWidth;
  const btnH = bulacan.offsetHeight;

  if (!bulacan.classList.contains("moving")) {
    bulacan.classList.add("moving");
    card.appendChild(bulacan);
  }

  const padding = 20;
  const maxX = card.clientWidth - btnW - padding;
  const maxY = card.clientHeight - btnH - padding;

  const baguioRect = baguio.getBoundingClientRect();
  let x, y;
  let attempts = 0;

  do {
    x = Math.random() * Math.max(0, maxX - padding) + padding;
    y = Math.random() * Math.max(0, maxY - padding) + padding;
    attempts++;

    const baguioX = baguioRect.left - cardRect.left;
    const baguioY = baguioRect.top - cardRect.top;

    const overlap = (
      x < baguioX + baguioRect.width + 10 &&
      x + btnW + 10 > baguioX &&
      y < baguioY + baguioRect.height + 10 &&
      y + btnH + 10 > baguioY
    );

    if (!overlap) break;

  } while (attempts < 50);

  bulacan.style.left = x + "px";
  bulacan.style.top = y + "px";

  message.innerHTML =
    "HAHAHAHA! 😂<br>" +
    "Nice try! BULACAN is not an option! 🤣";
}

bulacan.addEventListener("mouseenter", runAway);

bulacan.addEventListener("touchstart", function(e) {
  e.preventDefault();
  runAway();
}, { passive: false });

function chooseBaguio() {
  won = true;

  bulacan.style.display = "none";

  card.innerHTML = `
    <div class="crown">👑</div>

    <div class="top-label">
      OFFICIAL BIRTHDAY DECISION
    </div>

    <div class="success">

      <h2>🎉 CONGRATULATIONS! 🎉</h2>

      <div class="name" style="font-size: clamp(44px, 7vw, 62px); margin: 4px 0 8px;">
        Rosa Rosita Belen
      </div>

      <!-- The flip photo is injected here again using the same function -->
      <div style="margin: 8px auto 12px;">
        ${getFlipPhotoHTML()}
      </div>

      <div class="divider"></div>

      <h2>🌲 BAGUIO IT IS!!! 🌲</h2>

      <p>
        The votes are in!<br>
        The family has officially decided! 😂
        <br><br>
        Sorry, Bulacan... maybe next time! 🤣
        <br><br>
        Our dearest Lola Rosa deserves a
        wonderful and unforgettable birthday
        celebration!
        <br><br>
        We love you, Lola! ❤️
      </p>

      <div class="divider"></div>

      <div style="font-size:38px; margin:16px 0; letter-spacing: 6px;">
        🎂 💐 🎈 🌸 🥳
      </div>

      <p style="font-weight: 500; color: #a5713a;">
        HAPPY 80TH BIRTHDAY, LOLA!
      </p>

    </div>

    <div class="footer">
      MADE WITH ♥ FOR LOLA ROSA ROSITA BELEN
    </div>
  `;
}