/**
 * # BANNER SIZE: 300x250
 * # BANNER TYPE: hybrid
 */

gsap.registerPlugin(Draggable);

let currentZIndex = 2;
const bannerHeight = 250;
let videoTimer;
let handTl;
let idleTimer;

function resetIdleTimer() {
  if (idleTimer) idleTimer.kill();
  idleTimer = gsap.delayedCall(5, () => {
    playColorVideo('white');
  });
}

// --- Hand Interaction Loop ---
function startHandLoop() {
  if (handTl) handTl.kill();
  handTl = gsap.timeline({ repeat: -1 });

  gsap.set("#hand", { opacity: 1 });
  
  handTl.to("#hand", {
    x: -100,
    y: -80,
    duration: 1.5,
    ease: "power1.inOut"
  })
  .to("#hand", {
    x: 0,
    y: 0,
    duration: 1.5,
    ease: "power1.inOut"
  });
}

// --- Cinematic Video Reveal Sequence ---
function playColorVideo(colorId) {
  const video = document.getElementById("color-video");
  const tl = gsap.timeline();

  tl.to(["#up-banner", "#controls", "#reset-btn", "#hand"], {
    opacity: 0,
    duration: 0.4,
    ease: "power2.out"
  })
  .to(["#default", ".color-layer"], {
    scale: 1,
    duration: 1,
    ease: "power2.inOut"
  })
  .add(() => {
    video.src = `${colorId}.mp4`;
    video.style.display = "block";
    video.load();
    video.play();
  })
  .fromTo(video, { opacity: 0 }, { opacity: 1, duration: 0.8 });
}

// --- Draggable Color Swatches ---
Draggable.create(".color-btn", {
  type: "x,y",
  bounds: "#banner",
  onDragStart: function () {
    const colorId = this.target.getAttribute("data-color");
    const layer = document.getElementById(colorId);

    if (videoTimer) videoTimer.kill();
    if (idleTimer) idleTimer.kill(); // Stop idle timer during interaction
    
    const video = document.getElementById("color-video");
    video.style.display = "none";
    video.pause();

    gsap.set(["#up-banner", "#controls", "#hand"], { opacity: 1 });

    if (handTl) {
      gsap.to("#hand", { opacity: 0, duration: 0.2 });
      handTl.pause();
    }

    gsap.set(layer, {
      zIndex: currentZIndex++,
      opacity: 1,
      clipPath: "inset(0 0 100% 0)"
    });
  },
  onDrag: function () {
    const colorId = this.target.getAttribute("data-color");
    const layer = document.getElementById(colorId);
    let pct = Math.max(0, Math.min(100, ((this.y + 20) / bannerHeight) * 100));
    
    // Wipe transition based on Y position
    gsap.set(layer, {
      clipPath: `inset(0 0 ${100 - pct}% 0)`
    });
  },
  onDragEnd: function () {
    const colorId = this.target.getAttribute("data-color");
    const layer = document.getElementById(colorId);

    if (this.y > 40) {
      // Paint successful
      gsap.to(layer, {
        clipPath: "inset(0 0 0% 0)",
        duration: 0.5,
        ease: "power2.out",
        onComplete: () => {
          gsap.to("#reset-btn", {
            visibility: "visible",
            scale: 1,
            duration: 0.3,
            ease: "back.out(1.5)"
          });
          videoTimer = gsap.delayedCall(3, playColorVideo, [colorId]);
        }
      });
    } else {
      // Paint reverted
      gsap.to(layer, {
        clipPath: "inset(0 0 100% 0)",
        duration: 0.3,
        ease: "power2.in",
        onComplete: () => {
          gsap.delayedCall(1, () => {
            if (handTl && handTl.paused()) startHandLoop();
            resetIdleTimer(); // Restart idle timer after failed interaction
          });
        }
      });
    }

    // Swatch snap-back animation
    gsap.to(this.target, {
      scale: 0,
      opacity: 0,
      duration: 0.2,
      onComplete: () => {
        gsap.set(this.target, { x: 0, y: 0 });
        gsap.to(this.target, {
          scale: 1,
          opacity: 1,
          duration: 0.3,
          ease: "back.out(1.5)"
        });
      }
    });
  }
});

// --- Reset Button Logic ---
document.getElementById("reset-btn").addEventListener("click", () => {
  if (videoTimer) videoTimer.kill();
  if (idleTimer) idleTimer.kill();
  
  const video = document.getElementById("color-video");
  video.style.display = "none";
  video.pause();

  gsap.to(["#up-banner", "#controls"], { opacity: 1, duration: 0.5 });
  startHandLoop();
  resetIdleTimer();

  gsap.to(["#default", ".color-layer"], {
    scale: 1.3,
    duration: 0.5,
    ease: "power2.out"
  });

  gsap.to(".color-layer", {
    opacity: 0,
    duration: 0.5,
    onComplete: () => {
      gsap.set(".color-layer", { clipPath: "inset(0 0 100% 0)" });
    }
  });
  
  gsap.to("#reset-btn", {
    scale: 0,
    duration: 0.3,
    onComplete: () => {
      gsap.set("#reset-btn", { visibility: "hidden" });
    }
  });
});

startHandLoop();
resetIdleTimer();
