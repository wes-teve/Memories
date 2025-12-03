// document.addEventListener("DOMContentLoaded", () => {
//   const input = document.getElementById("unlockInput");
//   const btn = document.getElementById("unlockBtn");
//   const error = document.getElementById("unlockError");

//   btn.onclick = () => {
//     if (input.value.toLowerCase() === "forever") {
//       window.location.href = "home.html";
//     } else {
//       error.textContent = "Incorrect word. Try again.";
//     }
//   };
// });

   const unlockForm = document.getElementById("unlock-form");
   const unlockInput = document.getElementById("unlock-input");
   const unlockMessage = document.getElementById("unlock-message");
   const navSection = document.getElementById("nav-section");
   const heroCard = document.getElementById("hero-card");

   unlockForm.addEventListener("submit", (event) => {
     event.preventDefault();
     const value = (unlockInput.value || "").trim().toLowerCase();
    if (value === "forever") {
      unlockMessage.textContent = "";
      unlockMessage.classList.remove("show");
      heroCard.classList.add("unlocked");
      heroCard.classList.remove("shake");

      // Redirect here
      setTimeout(() => {
        window.location.href = "home.html";
      }, 300); // slight delay for animation (optional)
    } else {
      unlockMessage.textContent =
        "Almost… try the word we always say after “I love you”. 💕";
      unlockMessage.classList.add("show");
      heroCard.classList.remove("shake");
      // trigger reflow to restart animation
      void heroCard.offsetWidth;
      heroCard.classList.add("shake");
    }
   });

   // Smooth navigation via nav cards & back-to-top buttons
   function scrollToTarget(targetSelector) {
     const el = document.querySelector(targetSelector);
     if (!el) return;
     const rect = el.getBoundingClientRect();
     const absoluteY = window.scrollY + rect.top - 24;
     window.scrollTo({ top: absoluteY, behavior: "smooth" });
   }

   document.querySelectorAll("[data-target]").forEach((el) => {
     el.addEventListener("click", () => {
       const target = el.getAttribute("data-target");
       scrollToTarget(target);
     });
   });

   // Intersection observer for sections fade-in
   const sectionObserver = new IntersectionObserver(
     (entries) => {
       entries.forEach((entry) => {
         if (entry.isIntersecting) {
           entry.target.classList.add("visible");
         }
       });
     },
     { threshold: 0.2 }
   );

   document.querySelectorAll("section.memory-section").forEach((section) => {
     sectionObserver.observe(section);
   });

   // Timeline scroll animation (items)
   const timelineObserver = new IntersectionObserver(
     (entries) => {
       entries.forEach((entry) => {
         if (entry.isIntersecting) {
           entry.target.classList.add("visible");
         }
       });
     },
     { threshold: 0.2 }
   );

   document.querySelectorAll(".timeline-item").forEach((item) => {
     timelineObserver.observe(item);
   });

   // GALLERY LIGHTBOX
   const galleryItems = Array.from(
     document.querySelectorAll("#gallery-grid .gallery-item")
   );
   const galleryLightbox = document.getElementById("gallery-lightbox");
   const lightboxImage = document.getElementById("lightbox-image");
   const lightboxCaption = document.getElementById("lightbox-caption");
   const galleryPrev = document.getElementById("gallery-prev");
   const galleryNext = document.getElementById("gallery-next");
   const galleryClose = document.getElementById("gallery-lightbox-close");

   let currentGalleryIndex = 0;

   function openGallery(index) {
     currentGalleryIndex = index;
     const item = galleryItems[currentGalleryIndex];
     const img = item.querySelector("img");
     const caption = item.getAttribute("data-caption") || "";
     lightboxImage.src = img.src;
     lightboxImage.alt = img.alt || "Memory photo";
     lightboxCaption.textContent = caption;
     galleryLightbox.classList.add("open");
   }

   function closeGallery() {
     galleryLightbox.classList.remove("open");
   }

   function nextGallery() {
     if (!galleryItems.length) return;
     currentGalleryIndex = (currentGalleryIndex + 1) % galleryItems.length;
     openGallery(currentGalleryIndex);
   }

   function prevGallery() {
     if (!galleryItems.length) return;
     currentGalleryIndex =
       (currentGalleryIndex - 1 + galleryItems.length) % galleryItems.length;
     openGallery(currentGalleryIndex);
   }

   galleryItems.forEach((item, index) => {
     item.addEventListener("click", () => openGallery(index));
   });

   galleryClose.addEventListener("click", closeGallery);
   galleryPrev.addEventListener("click", prevGallery);
   galleryNext.addEventListener("click", nextGallery);

   galleryLightbox.addEventListener("click", (e) => {
     if (e.target === galleryLightbox) {
       closeGallery();
     }
   });

   // Keyboard controls for gallery
   document.addEventListener("keydown", (e) => {
     if (!galleryLightbox.classList.contains("open")) return;
     if (e.key === "Escape") {
       closeGallery();
     } else if (e.key === "ArrowRight") {
       nextGallery();
     } else if (e.key === "ArrowLeft") {
       prevGallery();
     }
   });

   // VIDEO LIGHTBOX
   const videoCards = document.querySelectorAll("#video-grid .video-card");
   const videoLightbox = document.getElementById("video-lightbox");
   const videoElement = document.getElementById("lightbox-video");
   const videoCaption = document.getElementById("video-lightbox-caption");
   const videoClose = document.getElementById("video-lightbox-close");

   function openVideo(card) {
     const src = card.getAttribute("data-src") || "";
     const caption = card.getAttribute("data-caption") || "";
     videoElement.src = src;
     videoElement.currentTime = 0;
     videoElement.play().catch(() => {});
     videoCaption.textContent = caption;
     videoLightbox.classList.add("open");
   }

   function closeVideo() {
     videoElement.pause();
     videoElement.src = "";
     videoLightbox.classList.remove("open");
   }

   videoCards.forEach((card) => {
     card.addEventListener("click", () => openVideo(card));
   });

   videoClose.addEventListener("click", closeVideo);

   videoLightbox.addEventListener("click", (e) => {
     if (e.target === videoLightbox) {
       closeVideo();
     }
   });

   document.addEventListener("keydown", (e) => {
     if (!videoLightbox.classList.contains("open")) return;
     if (e.key === "Escape") {
       closeVideo();
     }
   });