// =============================================
// FONCTION 1 : MESSAGE DE BIENVENUE
// =============================================
window.addEventListener("load", function () {
  if (document.querySelector(".presentation")) {
    const overlay = document.createElement("div");
    overlay.id = "welcome-overlay";
    overlay.innerHTML = `
      <div id="welcome-box">
        <p>✨ Bienvenue sur mon portfolio !</p>
        <p>Je m'appelle <strong>Mame Binta NIANG</strong> 💖</p>
        <button onclick="fermerBienvenue()">Entrer</button>
      </div>
    `;
    document.body.appendChild(overlay);
  }
});

function fermerBienvenue() {
  const overlay = document.getElementById("welcome-overlay");
  if (overlay) overlay.remove();
}

// =============================================
// FONCTION 2 : AFFICHER / MASQUER LES COMPETENCES
// =============================================
function toggleDetails(id) {
  const detail = document.getElementById(id);
  if (!detail) return;

  if (detail.style.display === "none" || detail.style.display === "") {
    detail.style.display = "block";
  } else {
    detail.style.display = "none";
  }
}

// =============================================
// FONCTION 2b : VOIR PLUS / MOINS SUR PROJETS
// =============================================
function voirPlus(id) {
  const extra = document.getElementById(id);
  const btn = document.querySelector(`[onclick="voirPlus('${id}')"]`);
  if (!extra) return;

  if (extra.style.display === "none" || extra.style.display === "") {
    extra.style.display = "block";
    if (btn) btn.textContent = "Voir moins ▲";
  } else {
    extra.style.display = "none";
    if (btn) btn.textContent = "Voir plus ▼";
  }
}

// =============================================
// FONCTION 3 : VALIDATION DU FORMULAIRE
// =============================================
function validerFormulaire(e) {
  e.preventDefault();

  const nom = document.getElementById("nom").value.trim();
  const prenom = document.getElementById("prenom").value.trim();
  const email = document.getElementById("email").value.trim();
  const sujet = document.getElementById("sujet").value.trim();
  const message = document.getElementById("message").value.trim();
  const msgDiv = document.getElementById("form-message");

  if (!nom || !prenom || !email || !sujet || !message) {
    msgDiv.className = "msg-error";
    msgDiv.textContent = "❌ Tous les champs sont obligatoires.";
    msgDiv.style.display = "block";
    return;
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    msgDiv.className = "msg-error";
    msgDiv.textContent = "❌ L'adresse e-mail n'est pas valide.";
    msgDiv.style.display = "block";
    return;
  }

  msgDiv.className = "msg-success";
  msgDiv.textContent = "✅ Message envoyé avec succès ! Merci " + prenom + " 😊";
  msgDiv.style.display = "block";
  e.target.reset();
}

// =============================================
// FONCTION 4 : ANIMATION DES BARRES DE COMPETENCES
// =============================================
function animerBarres() {
  const barres = document.querySelectorAll(".barre-anim");
  barres.forEach(function (barre) {
    const niveauCible = barre.getAttribute("data-niveau");
    setTimeout(function () {
      barre.style.width = niveauCible + "%";
    }, 150);
  });
}

// =============================================
// FONCTION 5 : COMPTEUR DE PROJETS ANIME
// =============================================
function animerCompteur() {
  const compteur = document.getElementById("compteur-projets");
  if (!compteur) return;

  const cible = parseInt(compteur.getAttribute("data-cible"), 10);
  let valeurActuelle = 0;
  const duree = 1200;
  const intervalle = Math.max(Math.floor(duree / cible), 50);

  const timer = setInterval(function () {
    valeurActuelle++;
    compteur.textContent = valeurActuelle;
    if (valeurActuelle >= cible) {
      clearInterval(timer);
      compteur.textContent = cible;
    }
  }, intervalle);
}

// =============================================
// FONCTION 6 : ZOOM IMAGE (LIGHTBOX)
// Petite image dans la carte -> clic -> agrandissement
// par-dessus la page -> clic à nouveau -> referme
// =============================================
function ouvrirLightbox(src, alt) {
  let overlay = document.getElementById("lightbox-overlay");

  if (!overlay) {
    overlay = document.createElement("div");
    overlay.id = "lightbox-overlay";
    overlay.innerHTML = `
      <span id="lightbox-close">&times;</span>
      <img id="lightbox-img" src="" alt="">
    `;
    document.body.appendChild(overlay);

    overlay.addEventListener("click", fermerLightbox);
  }

  document.getElementById("lightbox-img").src = src;
  document.getElementById("lightbox-img").alt = alt;
  overlay.classList.add("actif");
}

function fermerLightbox() {
  const overlay = document.getElementById("lightbox-overlay");
  if (overlay) overlay.classList.remove("actif");
}

// =============================================
// INITIALISATION
// =============================================
document.addEventListener("DOMContentLoaded", function () {
  const form = document.getElementById("contact-form");
  if (form) {
    form.addEventListener("submit", validerFormulaire);
  }
  animerBarres();
  animerCompteur();
});
