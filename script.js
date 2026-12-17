/* ==========================================================================
   Dhyana's Birthday Website — Interactive Script
   ========================================================================== */

/* --------------------------------------------------------------------------
   EASY PHOTO CONFIGURATION
   Add or remove filenames inside `photoFiles` (stored in assets/images/).
   -------------------------------------------------------------------------- */
const photoFiles = [
  "photo1.jpg",
  "photo2.jpg",
  "photo3.jpg",
  "photo4.jpg",
  "photo5.jpg",
  "photo6.jpg",
];

// Cute English captions paired with photos (cycles automatically if more photos are added)
const photoCaptions = [
  "Beautiful memories 💖",
  "The sweetest smile ✨",
  "Forever my favorite sister 🌸",
  "Pure joy and laughter 💕",
  "Precious moments together 🎀",
  "Shining bright always 🌟",
];

const IMAGES_PATH = "assets/images/";

document.addEventListener("DOMContentLoaded", () => {
  // Lock scrolling while welcome screen is open
  document.body.classList.add("welcome-active");

  initCursorTrail();
  initWelcomeAndAudio();
  initCakeCandles();
  initGalleryAndLightbox();
  initScrollReveal();
  initFlipCards();
  initFinalSurprise();
});

/* ==========================================================================
   Helper: Safe Confetti Wrapper (canvas-confetti CDN)
   ========================================================================== */
function fireConfetti(options = {}) {
  if (typeof confetti !== "function") return;
  confetti({
    particleCount: 90,
    spread: 75,
    origin: { y: 0.65 },
    colors: ["#ff8fab", "#cdb4db", "#ffd6ba", "#bde0fe", "#ffd166", "#fb6f92"],
    ...options,
  });
}

/* ==========================================================================
   1. Welcome Screen, Typing Effect & Vinyl Music Player
   ========================================================================== */
function initWelcomeAndAudio() {
  const welcomeScreen = document.getElementById("welcome-screen");
  const giftBoxBtn = document.getElementById("gift-box-btn");
  const giftBox = document.getElementById("gift-box");
  const openSurpriseBtn = document.getElementById("open-surprise-btn");
  const mainContent = document.getElementById("main-content");

  const audio = document.getElementById("birthday-audio");
  const musicPlayer = document.getElementById("music-player");
  const musicToggleBtn = document.getElementById("music-toggle-btn");
  const musicStatus = document.getElementById("music-status");

  let hasOpened = false;

  function updateMusicUI(isPlaying) {
    musicToggleBtn.classList.toggle("is-playing", isPlaying);
    musicToggleBtn.setAttribute("aria-pressed", String(isPlaying));
    musicStatus.textContent = isPlaying ? "Playing" : "Paused";
  }

  function startMusic() {
    if (!audio) return;
    audio.volume = 0.75;
    const playPromise = audio.play();
    if (playPromise && typeof playPromise.then === "function") {
      playPromise
        .then(() => updateMusicUI(true))
        .catch(() => updateMusicUI(false));
    }
  }

  function toggleMusic() {
    if (!audio) return;
    if (audio.paused) {
      startMusic();
    } else {
      audio.pause();
      updateMusicUI(false);
    }
  }

  musicToggleBtn.addEventListener("click", toggleMusic);
  audio.addEventListener("play", () => updateMusicUI(true));
  audio.addEventListener("pause", () => updateMusicUI(false));

  function openSurprise() {
    if (hasOpened) return;
    hasOpened = true;

    giftBox.classList.add("open");
    startMusic();
    musicPlayer.classList.remove("hidden");

    // Celebration confetti burst when opening the gift
    fireConfetti({ particleCount: 120, spread: 90, origin: { y: 0.58 } });
    setTimeout(() => {
      fireConfetti({ particleCount: 70, angle: 60, spread: 60, origin: { x: 0.1, y: 0.7 } });
      fireConfetti({ particleCount: 70, angle: 120, spread: 60, origin: { x: 0.9, y: 0.7 } });
    }, 260);

    setTimeout(() => {
      welcomeScreen.classList.add("is-opening");
      mainContent.classList.remove("is-locked");
      mainContent.setAttribute("aria-hidden", "false");
      document.body.classList.remove("welcome-active");
      startTypingHeading();
    }, 450);
  }

  giftBoxBtn.addEventListener("click", openSurprise);
  openSurpriseBtn.addEventListener("click", openSurprise);
}

/* ==========================================================================
   2. Hero Typing Effect ("Happy Birthday Dhyana! 🎂")
   ========================================================================== */
function startTypingHeading() {
  const typingTarget = document.getElementById("typing-text");
  const fullText = "Happy Birthday Dhyana! 🎂";
  if (!typingTarget) return;

  typingTarget.textContent = "";
  const characters = Array.from(fullText); // Preserves emoji surrogates cleanly
  let index = 0;

  const timer = setInterval(() => {
    typingTarget.textContent += characters[index];
    index += 1;
    if (index >= characters.length) {
      clearInterval(timer);
    }
  }, 85);
}

/* ==========================================================================
   3. Interactive Birthday Cake & Candles
   ========================================================================== */
function initCakeCandles() {
  const candles = Array.from(document.querySelectorAll("#candles-row .candle"));
  const wishReveal = document.getElementById("wish-reveal");
  const blowAllBtn = document.getElementById("blow-all-btn");
  const relightBtn = document.getElementById("relight-btn");
  let wishTriggered = false;

  function checkAllBlownOut() {
    const allOut = candles.every((candle) => candle.classList.contains("blown-out"));
    if (allOut && !wishTriggered) {
      wishTriggered = true;
      wishReveal.textContent = "Make a wish, Dhyana! ✨";
      blowAllBtn.classList.add("hidden");
      relightBtn.classList.remove("hidden");
      fireConfetti({ particleCount: 110, spread: 85, origin: { y: 0.6 } });
    }
  }

  candles.forEach((candle) => {
    candle.addEventListener("click", () => {
      if (!candle.classList.contains("blown-out")) {
        candle.classList.add("blown-out");
        checkAllBlownOut();
      }
    });
  });

  blowAllBtn.addEventListener("click", () => {
    candles.forEach((candle, i) => {
      setTimeout(() => {
        candle.classList.add("blown-out");
        if (i === candles.length - 1) {
          checkAllBlownOut();
        }
      }, i * 110);
    });
  });

  relightBtn.addEventListener("click", () => {
    wishTriggered = false;
    wishReveal.textContent = "";
    candles.forEach((candle) => candle.classList.remove("blown-out"));
    relightBtn.classList.add("hidden");
    blowAllBtn.classList.remove("hidden");
  });
}

/* ==========================================================================
   4. Photo Gallery: Auto-Sliding Carousel, Polaroid Grid & Lightbox
   ========================================================================== */
function initGalleryAndLightbox() {
  const carouselTrack = document.getElementById("carousel-track");
  const carouselDots = document.getElementById("carousel-dots");
  const carouselPrev = document.getElementById("carousel-prev");
  const carouselNext = document.getElementById("carousel-next");
  const polaroidGrid = document.getElementById("polaroid-grid");

  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightbox-img");
  const lightboxCaption = document.getElementById("lightbox-caption");
  const lightboxCounter = document.getElementById("lightbox-counter");
  const lightboxClose = document.getElementById("lightbox-close");
  const lightboxPrev = document.getElementById("lightbox-prev");
  const lightboxNext = document.getElementById("lightbox-next");

  const photos = photoFiles.map((fileName, idx) => ({
    src: `${IMAGES_PATH}${fileName}`,
    caption: photoCaptions[idx % photoCaptions.length],
  }));

  if (photos.length === 0) return;

  let currentSlide = 0;
  let currentLightboxIndex = 0;
  let autoSlideTimer = null;

  // Build Carousel Slides & Polaroid Cards
  const polaroidTilts = ["-2.6deg", "2.1deg", "-1.8deg", "2.5deg", "-2.2deg", "1.9deg"];

  photos.forEach((photo, index) => {
    // Carousel slide
    const slide = document.createElement("div");
    slide.className = "carousel-slide";
    slide.innerHTML = `
      <img src="${photo.src}" alt="Dhyana - ${photo.caption}" />
      <div class="carousel-caption">${photo.caption}</div>
    `;
    slide.addEventListener("click", () => openLightbox(index));
    carouselTrack.appendChild(slide);

    // Carousel dot
    const dot = document.createElement("button");
    dot.className = `carousel-dot ${index === 0 ? "active" : ""}`;
    dot.type = "button";
    dot.setAttribute("aria-label", `Go to slide ${index + 1}`);
    dot.addEventListener("click", () => {
      goToSlide(index);
      restartAutoSlide();
    });
    carouselDots.appendChild(dot);

    // Polaroid card
    const card = document.createElement("button");
    card.className = "polaroid-card";
    card.type = "button";
    card.style.setProperty("--tilt", polaroidTilts[index % polaroidTilts.length]);
    card.setAttribute("aria-label", `Open photo ${index + 1}: ${photo.caption}`);
    card.innerHTML = `
      <div class="polaroid-photo-wrap">
        <img src="${photo.src}" alt="Dhyana - ${photo.caption}" />
      </div>
      <p class="polaroid-caption">${photo.caption}</p>
    `;
    card.addEventListener("click", () => openLightbox(index));
    polaroidGrid.appendChild(card);
  });

  const dots = Array.from(carouselDots.querySelectorAll(".carousel-dot"));

  function goToSlide(index) {
    currentSlide = (index + photos.length) % photos.length;
    carouselTrack.style.transform = `translateX(-${currentSlide * 100}%)`;
    dots.forEach((dot, i) => dot.classList.toggle("active", i === currentSlide));
  }

  function startAutoSlide() {
    stopAutoSlide();
    autoSlideTimer = setInterval(() => {
      goToSlide(currentSlide + 1);
    }, 3800);
  }

  function stopAutoSlide() {
    if (autoSlideTimer) {
      clearInterval(autoSlideTimer);
      autoSlideTimer = null;
    }
  }

  function restartAutoSlide() {
    stopAutoSlide();
    startAutoSlide();
  }

  carouselPrev.addEventListener("click", () => {
    goToSlide(currentSlide - 1);
    restartAutoSlide();
  });

  carouselNext.addEventListener("click", () => {
    goToSlide(currentSlide + 1);
    restartAutoSlide();
  });

  // Pause carousel on hover
  const carouselWrapper = document.querySelector(".carousel-wrapper");
  carouselWrapper.addEventListener("mouseenter", stopAutoSlide);
  carouselWrapper.addEventListener("mouseleave", startAutoSlide);

  // Touch swipe support for carousel
  let carouselTouchStartX = 0;
  carouselWrapper.addEventListener(
    "touchstart",
    (e) => {
      carouselTouchStartX = e.changedTouches[0].clientX;
      stopAutoSlide();
    },
    { passive: true }
  );

  carouselWrapper.addEventListener(
    "touchend",
    (e) => {
      const diff = e.changedTouches[0].clientX - carouselTouchStartX;
      if (Math.abs(diff) > 45) {
        goToSlide(diff < 0 ? currentSlide + 1 : currentSlide - 1);
      }
      startAutoSlide();
    },
    { passive: true }
  );

  startAutoSlide();

  // Lightbox Controls
  function renderLightbox() {
    const item = photos[currentLightboxIndex];
    lightboxImg.src = item.src;
    lightboxImg.alt = `Dhyana - ${item.caption}`;
    lightboxCaption.textContent = item.caption;
    lightboxCounter.textContent = `${currentLightboxIndex + 1} / ${photos.length}`;
  }

  function openLightbox(index) {
    currentLightboxIndex = index;
    renderLightbox();
    lightbox.classList.remove("hidden");
    document.body.style.overflow = "hidden";
  }

  function closeLightbox() {
    lightbox.classList.add("hidden");
    document.body.style.overflow = "";
  }

  function showNextPhoto() {
    currentLightboxIndex = (currentLightboxIndex + 1) % photos.length;
    renderLightbox();
  }

  function showPrevPhoto() {
    currentLightboxIndex = (currentLightboxIndex - 1 + photos.length) % photos.length;
    renderLightbox();
  }

  lightboxClose.addEventListener("click", closeLightbox);
  lightboxNext.addEventListener("click", showNextPhoto);
  lightboxPrev.addEventListener("click", showPrevPhoto);

  lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) {
      closeLightbox();
    }
  });

  // Keyboard support for lightbox
  document.addEventListener("keydown", (e) => {
    if (lightbox.classList.contains("hidden")) return;
    if (e.key === "Escape") closeLightbox();
    if (e.key === "ArrowRight") showNextPhoto();
    if (e.key === "ArrowLeft") showPrevPhoto();
  });

  // Touch swipe support for lightbox
  let touchStartX = 0;
  lightbox.addEventListener(
    "touchstart",
    (e) => {
      touchStartX = e.changedTouches[0].clientX;
    },
    { passive: true }
  );

  lightbox.addEventListener(
    "touchend",
    (e) => {
      const diff = e.changedTouches[0].clientX - touchStartX;
      if (Math.abs(diff) > 45) {
        if (diff < 0) showNextPhoto();
        else showPrevPhoto();
      }
    },
    { passive: true }
  );
}

/* ==========================================================================
   5. Scroll Reveal & Staggered Short Wishes
   ========================================================================== */
function initScrollReveal() {
  const revealElements = document.querySelectorAll(".reveal");
  const wishesGrid = document.getElementById("wishes-grid");
  const wishPills = Array.from(document.querySelectorAll("#wishes-grid .wish-pill"));

  if (!("IntersectionObserver" in window)) {
    revealElements.forEach((el) => el.classList.add("is-visible"));
    wishPills.forEach((pill) => pill.classList.add("is-visible"));
    return;
  }

  const sectionObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.02, rootMargin: "0px 0px -30px 0px" }
  );

  revealElements.forEach((el) => sectionObserver.observe(el));

  if (wishesGrid) {
    const wishesObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            wishPills.forEach((pill, i) => {
              setTimeout(() => {
                pill.classList.add("is-visible");
              }, i * 160);
            });
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.2 }
    );
    wishesObserver.observe(wishesGrid);
  }
}

/* ==========================================================================
   6. Reasons I Love You (Tap & Keyboard Flip Cards)
   ========================================================================== */
function initFlipCards() {
  const flipCards = document.querySelectorAll(".flip-card");
  flipCards.forEach((card) => {
    function toggleFlip() {
      const flipped = card.classList.toggle("is-flipped");
      card.setAttribute("aria-pressed", String(flipped));
    }

    card.addEventListener("click", toggleFlip);
    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        toggleFlip();
      }
    });
  });
}

/* ==========================================================================
   7. Final Surprise: Fireworks + Falling Flower Petals + Big Message
   ========================================================================== */
function initFinalSurprise() {
  const surpriseBtn = document.getElementById("final-surprise-btn");
  const messageBox = document.getElementById("final-message-box");
  const petalsContainer = document.getElementById("petals-container");

  function launchFireworks() {
    if (typeof confetti !== "function") return;
    const duration = 4200;
    const endTime = Date.now() + duration;
    const colors = ["#ff8fab", "#fb6f92", "#cdb4db", "#bde0fe", "#ffd166", "#ffffff"];

    const interval = setInterval(() => {
      if (Date.now() > endTime) {
        clearInterval(interval);
        return;
      }
      confetti({
        particleCount: 50,
        startVelocity: 32,
        spread: 360,
        ticks: 65,
        colors,
        origin: {
          x: Math.random() * 0.7 + 0.15,
          y: Math.random() * 0.45 + 0.12,
        },
      });
    }, 320);
  }

  function spawnFlowerPetals() {
    const petalSymbols = ["🌸", "🌺", "🌷", "💮", "✨", "💖"];
    const totalPetals = 42;

    for (let i = 0; i < totalPetals; i += 1) {
      const petal = document.createElement("span");
      petal.className = "petal";
      petal.textContent = petalSymbols[i % petalSymbols.length];
      petal.style.left = `${Math.random() * 100}%`;
      petal.style.animationDuration = `${4.5 + Math.random() * 3.8}s`;
      petal.style.animationDelay = `${Math.random() * 2.2}s`;
      petal.style.fontSize = `${1.05 + Math.random() * 0.85}rem`;
      petalsContainer.appendChild(petal);

      petal.addEventListener("animationend", () => {
        petal.remove();
      });
    }
  }

  surpriseBtn.addEventListener("click", () => {
    messageBox.classList.remove("hidden");
    surpriseBtn.textContent = "Celebrate Again! 🎆🌸";
    launchFireworks();
    spawnFlowerPetals();
  });
}

/* ==========================================================================
   8. Custom Cute Cursor with Heart & Sparkle Trail
   ========================================================================== */
function initCursorTrail() {
  const isFinePointer = window.matchMedia("(pointer: fine)").matches;
  const cursorDot = document.getElementById("cursor-dot");
  const cursorTrail = document.getElementById("cursor-trail");

  if (!isFinePointer || !cursorDot || !cursorTrail) return;

  const trailSymbols = ["✨", "💖", "🌸", "⭐"];
  let lastSpawn = 0;

  document.addEventListener("mousemove", (e) => {
    cursorDot.style.left = `${e.clientX}px`;
    cursorDot.style.top = `${e.clientY}px`;

    const now = Date.now();
    if (now - lastSpawn > 55) {
      lastSpawn = now;
      const particle = document.createElement("span");
      particle.className = "sparkle-particle";
      particle.textContent = trailSymbols[Math.floor(Math.random() * trailSymbols.length)];
      particle.style.left = `${e.clientX + (Math.random() * 14 - 7)}px`;
      particle.style.top = `${e.clientY + (Math.random() * 14 - 7)}px`;
      cursorTrail.appendChild(particle);

      setTimeout(() => {
        particle.remove();
      }, 850);
    }
  });
}
