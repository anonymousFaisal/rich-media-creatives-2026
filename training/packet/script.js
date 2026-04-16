window.onload = () => {
  gsap.registerPlugin(MotionPathPlugin, Draggable);

  const bannerWidth = 300;
  const sliderHandle = document.getElementById("slider-handle");
  const afterContainer = document.getElementById("after-container");

  // 1. Initial States
  gsap.set(["#packet", "#hand", "#slider-handle"], { visibility: "visible" });
  gsap.set("#slider-handle", { xPercent: -50, yPercent: -50 });
  gsap.set("#packet", { transformOrigin: "bottom right" });

  const pathTween = gsap.to(sliderHandle, {
    motionPath: {
      path: [
        { x: 25, y: 0 },
        { x: 150, y: -70 },
        { x: 260, y: -170 },
      ],
      type: "soft",
      alignOrigin: [0.5, 0.5],
    },
    duration: 1,
    paused: true,
    ease: "none",
  });

  const proxy = document.createElement("div");
  document.body.appendChild(proxy);
  gsap.set(proxy, { position: "absolute", x: 0, width: 1, height: 1, opacity: 0, pointerEvents: "none" });

  function syncInteraction() {
    const x = gsap.getProperty(proxy, "x");
    const progress = Math.max(0, Math.min(1, x / bannerWidth));

    pathTween.progress(progress);

    gsap.set(afterContainer, { clipPath: `inset(0 ${100 - progress * 100}% 0 0)` });

    gsap.set("#packet", { scale: 0.8 + progress * 0.35 });
  }

  syncInteraction();

  Draggable.create(proxy, {
    trigger: sliderHandle,
    type: "x",
    bounds: { minX: 0, maxX: bannerWidth },
    onDrag: syncInteraction,
    onThrowUpdate: syncInteraction,
    inertia: true,
  });

  // 4. Entrance Animation
  const tl = gsap.timeline();

  tl.from("#packet", {
    y: 100,
    opacity: 0,
    duration: 1,
    ease: "back.out(1.7)",
  })
    .from(
      sliderHandle,
      {
        scale: 0,
        opacity: 0,
        duration: 0.6,
        ease: "back.out(2)",
      },
      "-=0.4",
    )
    .from(
      "#hand",
      {
        x: 40,
        y: 40,
        opacity: 0,
        duration: 0.8,
        ease: "power2.out",
      },
      "-=0.2",
    );

  // 5. Ambient Loop & Fade-out Interaction
  gsap.to("#hand", {
    x: "-=15",
    yoyo: true,
    repeat: -1,
    duration: 1.2,
    ease: "sine.inOut",
  });

  const fadeHand = () => gsap.to("#hand", { opacity: 0, duration: 0.5 });
  sliderHandle.addEventListener("mousedown", fadeHand);
  sliderHandle.addEventListener("touchstart", fadeHand);
};
