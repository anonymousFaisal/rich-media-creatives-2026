/**
 * # BANNER SIZE: 300x250
 * # BANNER TYPE: hybrid
 */

window.onload = () => {
  const mainVideo = document.getElementById("main-video");
  const bads = ["#bad1", "#bad2"];
  const goods = ["#good", "#good-product"];
  const allItems = [...bads, ...goods];
  let currentChoice = "";

  const tl = gsap.timeline();

  // 1. Reveal Animation
  tl.from("#bad2", {
    x: -150,
    opacity: 0,
    duration: 0.8,
    ease: "power2.out",
  })
    .from(
      "#bad1",
      {
        x: 150,
        opacity: 0,
        duration: 0.8,
        ease: "power2.out",
      },
      "-=0.6",
    )
    .from(
      ["#good", "#good-product"],
      {
        scale: 0,
        opacity: 0,
        duration: 0.8,
        stagger: 0.1,
        ease: "back.out(1.5)",
      },
      "-=0.4",
    );

  // 2. Ambient yoyo on good-product
  tl.addLabel("ambient");
  tl.to(
    "#good-product",
    {
      scale: 1.05,
      duration: 0.8,
      yoyo: true,
      repeat: -1,
      ease: "sine.inOut",
    },
    "ambient",
  );

  // Interaction: Bad Choice
  const handleBadClick = () => {
    currentChoice = "bad";
    gsap.to(allItems, {
      opacity: 0,
      scale: 0,
      duration: 0.5,
      onComplete: () => {
        allItems.forEach((id) => (document.querySelector(id).style.display = "none"));
        mainVideo.src = "./bad choice.mp4";
        mainVideo.loop = false;
        mainVideo.load();
        mainVideo.play();
      },
    });
  };

  // Interaction: Good Choice
  const handleGoodClick = () => {
    currentChoice = "good";
    gsap.killTweensOf("#good-product");
    gsap.set("#good-product", { scale: 1 });

    // Scale down good logo
    gsap.to("#good", {
      scale: 0,
      opacity: 0,
      duration: 0.6,
      ease: "power2.in",
      onComplete: () => {
        document.querySelector("#good").style.display = "none";
      },
    });

    // Animate good-product to final state
    gsap.to("#good-product", {
      width: "60px",
      top: "80px",
      left: "125px",
      duration: 1.2,
      ease: "expo.inOut",
    });

    mainVideo.src = "./good choice.mp4";
    mainVideo.loop = false;
    mainVideo.load();
    mainVideo.play();

    // Hide bads
    gsap.to(bads, { opacity: 0, duration: 0.5 });
  };

  // End Sequence Handler
  mainVideo.addEventListener("ended", () => {
    if (currentChoice === "bad") {
      gsap.to("#final-screen", {
        opacity: 1,
        duration: 0.8,
        ease: "power2.inOut",
      });
    } else if (currentChoice === "good") {
      gsap.to("#good-product", {
        scale: 1.1,
        duration: 1,
        yoyo: true,
        repeat: 5,
        ease: "sine.inOut",
        onComplete: () => {
          gsap.to("#final-screen", {
            opacity: 1,
            duration: 0.8,
            ease: "power2.inOut",
          });
        },
      });
    }
  });

  // Event Listeners
  document.getElementById("bad1").addEventListener("click", (e) => {
    e.stopPropagation();
    handleBadClick();
  });

  document.getElementById("bad2").addEventListener("click", (e) => {
    e.stopPropagation();
    handleBadClick();
  });

  document.getElementById("good-product").addEventListener("click", (e) => {
    e.stopPropagation();
    handleGoodClick();
  });
};
