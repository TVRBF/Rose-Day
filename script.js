// ==================== 🌹 Intro Screen ====================
const introScreen = document.getElementById("intro-screen");
const acceptRoseBtn = document.getElementById("accept-rose");
acceptRoseBtn.addEventListener("click", () => {
  introScreen.style.opacity = "0";
  setTimeout(() => { introScreen.style.display = "none"; }, 1000);
});

// ==================== 💌 Love Letter ====================
const letterBox = document.querySelector(".letter-box");
const letterPopup = document.querySelector(".letter-popup");
const letterContent = document.querySelector(".letter-content");
const closeLetter = document.querySelector(".close-letter");

const letterText =
  "My Dearest,\n\n" +
  "Happy Rose Day, my love! 🌹\n" +
  "In a world full of chaos, you are my calm, my constant, my home.\n" +
  "Every smile of yours feels like a gift, and every moment with you" +
  "is something my heart wants to relive again and again.\n\n" +
  "Thank you for being you, for loving me the way you do," +
  "and for making ordinary days feel magical.\n\n" +
  "Forever yours, always and beyond. 💖";

letterBox.addEventListener("click", () => {
  letterPopup.style.display = "flex";
  letterContent.textContent = "";
  let i = 0;

  const typeInterval = setInterval(() => {
    letterContent.textContent += letterText[i];
    i++;
    if (i >= letterText.length) clearInterval(typeInterval);
  }, 50);
});

letterPopup.addEventListener("click", (e) => {
  if (e.target === letterPopup) {
    letterPopup.style.display = "none";
  }
});



// ==================== 🌹 Rose Garden ====================
const roseCards = document.querySelectorAll(".rose-card");
const roseModal = document.getElementById("rose-modal");
const roseMeaning = document.getElementById("rose-meaning");
const roseMessage = document.getElementById("rose-message");
const closeRoseModal = document.querySelector("#rose-modal .close");

roseCards.forEach(card => {
  card.addEventListener("click", () => {
    roseMeaning.textContent = card.dataset.meaning;
    roseMessage.textContent = card.dataset.message;
    roseModal.style.display = "flex";
  });
});
closeRoseModal.addEventListener("click", () => { roseModal.style.display = "none"; });
window.addEventListener("click", e => { if (e.target === roseModal) roseModal.style.display = "none"; });



// ==================== 🖼️ Gallery ====================

// Toggle grid vs carousel for responsive
function toggleGalleryView() {
  const grid = document.querySelector(".gallery-grid");
  const carousel = document.querySelector(".gallery-carousel");
  if (!grid || !carousel) return;

  if (window.innerWidth < 769) {
    grid.style.display = "none";
    carousel.style.display = "block";
  } else {
    grid.style.display = "block";
    carousel.style.display = "none";
  }
}
window.addEventListener("load", toggleGalleryView);
window.addEventListener("resize", toggleGalleryView);

// ================= Desktop Lightbox =================
const galleryItems = document.querySelectorAll(".gallery-item");
galleryItems.forEach(item => {
  item.addEventListener("click", () => openLightbox(item.src));
});

// ================= Mobile Carousel =================
const track = document.querySelector(".carousel-track");
if (track) {
  const slides = Array.from(document.querySelectorAll(".carousel-item"));
  const thumbs = Array.from(document.querySelectorAll(".thumb"));
  let currentIndex = 0;

  function updateCarousel(index) {
    if (!track || slides.length === 0) return;
    currentIndex = (index + slides.length) % slides.length; // keep in bounds
    track.style.transform = `translateX(-${currentIndex * 100}%)`;
    thumbs.forEach((thumb, i) => thumb.classList.toggle("active", i === currentIndex));
  }

  // Thumbnail click
  thumbs.forEach((thumb, index) => {
    thumb.addEventListener("click", () => updateCarousel(index));
  });

  // Auto slideshow (single interval)
  let autoSlide = setInterval(() => {
    if (window.innerWidth < 769) {
      updateCarousel(currentIndex + 1);
    }
  }, 4000); // 6 seconds per slide

  // Swipe gesture support
  let startX = 0;
  track.addEventListener("touchstart", e => startX = e.touches[0].clientX);
  track.addEventListener("touchend", e => {
    const endX = e.changedTouches[0].clientX;
    if (endX < startX - 50) updateCarousel(currentIndex + 1); // swipe left
    else if (endX > startX + 50) updateCarousel(currentIndex - 1); // swipe right
  });

  // Click on slide → open lightbox
  slides.forEach(slide => slide.addEventListener("click", () => openLightbox(slide.src)));
}

// ================= Lightbox =================
function openLightbox(src) {
  // Prevent multiple lightboxes
  if (document.getElementById("lightbox")) return;

  const lightbox = document.createElement("div");
  lightbox.id = "lightbox";
  Object.assign(lightbox.style, {
    position: "fixed",
    top: "0",
    left: "0",
    width: "100%",
    height: "100%",
    background: "rgba(0,0,0,0.8)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    zIndex: "5000",
    cursor: "pointer"
  });

  const img = document.createElement("img");
  img.src = src;
  Object.assign(img.style, {
    maxWidth: "90%",
    maxHeight: "90%",
    border: "5px solid white",
    borderRadius: "10px",
    boxShadow: "0 8px 20px rgba(0,0,0,0.5)"
  });

  lightbox.appendChild(img);
  document.body.appendChild(lightbox);

  lightbox.addEventListener("click", () => {
    document.body.removeChild(lightbox);
  });
}

// ==================== 💖 Quiz ====================
const quizOptions = document.querySelectorAll(".quiz-option");
const quizResult = document.getElementById("quiz-result");

quizOptions.forEach(option => {
  option.addEventListener("click", () => {
    // Reset styles for all options before applying new feedback
    quizOptions.forEach(opt => {
      opt.style.backgroundColor = "#db7093"; 
      opt.style.color = "#fff";
    });

    if (option.dataset.correct === "true") {
      option.style.backgroundColor = "green";
      option.style.color = "#fff";
      quizResult.textContent = "✅ Correct! 🌹 You know my heart!";
      quizResult.style.color = "green";
    } else {
      option.style.backgroundColor = "red";
      option.style.color = "#fff";
      quizResult.textContent = "❌ Oops! Try again, my love.";
      quizResult.style.color = "red";
    }

    // Add a fade-in animation to the result text
    quizResult.style.opacity = "0";
    setTimeout(() => {
      quizResult.style.transition = "opacity 0.5s ease";
      quizResult.style.opacity = "1";
    }, 50);
  });
});


// ==================== 🎵 Music Toggle ====================
const musicToggle = document.getElementById("music-toggle");
const audio = new Audio("audio.mp3");
audio.loop = true;

musicToggle.addEventListener("click", () => {
  if (audio.paused) {
    audio.play();
    musicToggle.textContent = "🎵 Stop Music";
  } else {
    audio.pause();
    musicToggle.textContent = "🎵 Play Music";
  }
});

// ==================== ❤️ Love Counter ====================
function updateLoveCounter() {
  document.getElementById("love-counter").textContent = `81 days of love 💖`;
  document.getElementById("love-message").textContent = "The days are less, but the love is great.";
}
updateLoveCounter();

// ==================== 💝 Timeline ====================
const timelineCards = document.querySelectorAll(".timeline-card");
const timelineModal = document.getElementById("timeline-modal");
const timelineDay = document.getElementById("timeline-day");
const timelineMessage = document.getElementById("timeline-message");
const closeTimelineModal = document.querySelector("#timeline-modal .close");

timelineCards.forEach(card => {
  card.addEventListener("click", () => {
    if (card.dataset.day === "Rose Day") {
      // Unlock Rose Day
      card.classList.remove("locked");
      card.classList.add("active");

      timelineDay.textContent = "Happy Rose Day 🌹";
      timelineMessage.textContent = "Every petal whispers my love for you!";
      timelineModal.style.display = "flex";
    } else if (card.classList.contains("locked")) {
      timelineDay.textContent = card.dataset.day;
      timelineMessage.textContent = "Can't open yet, will unlock when the day occurs 💌";
      timelineModal.style.display = "flex";
    }
  });
});

closeTimelineModal.addEventListener("click", () => { timelineModal.style.display = "none"; });
window.addEventListener("click", e => { if (e.target === timelineModal) timelineModal.style.display = "none"; });

// ==================== 💌 Floating Hearts ====================
function createHeart() {
  const heart = document.createElement("div");
  heart.classList.add("heart");
  heart.style.left = Math.random() * window.innerWidth + "px";
  heart.style.top = window.innerHeight + "px";
  document.body.appendChild(heart);
  setTimeout(() => { heart.remove(); }, 8000);
}
setInterval(createHeart, 1500);
