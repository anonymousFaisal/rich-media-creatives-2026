
window.onload = () => {
  const tl = gsap.timeline({
    onComplete: () => {
      startIdle();
      enableInteraction();
    }
  });

  // Step 1: Chairs and glows slide in from both sides
  tl.from(["#chair-left", "#bg-glow-left"], { x: -280, opacity: 0, duration: 1.1, ease: "expo.out" }, "step1")
    .from(["#chair-right", "#bg-glow-right"], { x: 280, opacity: 0, duration: 1.1, ease: "expo.out" }, "step1");

  // Step 2: Top text slides down, ballot boxes and labels rise up
  tl.from(["#text-top-1", "#text-top-2"], { y: -80, opacity: 0, duration: 0.9, ease: "back.out(1.4)", stagger: 0.12 }, "step2")
    .from(["#box-left", "#box-right"], { y: 120, opacity: 0, duration: 1, ease: "expo.out" }, "step2")
    .from(["#label-left", "#label-right"], { y: 120, opacity: 0, duration: 1, ease: "expo.out", stagger: 0.08 }, "step2+=0.1");

  // Step 3: Left hand intro drop
  tl.from(["#hands-left", "#vote-left", "#hands-left-cut"], { x: -220, opacity: 0, duration: 0.9, ease: "expo.out" }, "step3_in")
    .to(["#hands-left", "#vote-left", "#hands-left-cut"], { y: "+=18", rotation: 4, duration: 0.65, ease: "power2.inOut", transformOrigin: "bottom center" }, "step3_down")
    .to("#chair-left", { scale: 1.1, duration: 1.05, yoyo: true, repeat: 1, ease: "sine.inOut", transformOrigin: "bottom center" }, "step3_down")
    .to("#vote-left", { y: "+=40", rotation: 2, duration: 0.55, ease: "power3.in" }, "step3_down+=0.45")
    .to(["#hands-left", "#hands-left-cut"], { x: -220, opacity: 0, rotation: 6, duration: 0.75, ease: "power2.inOut", transformOrigin: "bottom center" }, "step3_down+=1.1");

  // Step 4: Right hand intro drop
  tl.from(["#hands-right", "#vote-right", "#hands-right-cut"], { x: 220, opacity: 0, duration: 0.9, ease: "expo.out" }, "step4_in")
    .to(["#hands-right", "#vote-right", "#hands-right-cut"], { y: "+=18", rotation: -4, duration: 0.65, ease: "power2.inOut", transformOrigin: "bottom center" }, "step4_down")
    .to("#chair-right", { scale: 1.1, duration: 1.05, yoyo: true, repeat: 1, ease: "sine.inOut", transformOrigin: "bottom center" }, "step4_down")
    .to("#vote-right", { y: "+=40", rotation: -2, duration: 0.55, ease: "power3.in" }, "step4_down+=0.45")
    .to(["#hands-right", "#hands-right-cut"], { x: 220, opacity: 0, rotation: -6, duration: 0.75, ease: "power2.inOut", transformOrigin: "bottom center" }, "step4_down+=1.1");

  let idleTl;

  function startIdle() {
    idleTl = gsap.timeline();
    
    // Reveal hands and click buttons
    idleTl.set(["#hands-left", "#hands-left-cut", "#vote-left"], { x: -220, y: 0, rotation: 0, opacity: 0 })
      .set(["#hands-right", "#hands-right-cut", "#vote-right"], { x: 220, y: 0, rotation: 0, opacity: 0 })
      .fromTo(["#click-left", "#click-right", "#bottom-text-1"], { opacity: 0, scale: 0.75 }, { opacity: 1, scale: 1, duration: 0.7, ease: "back.out(1.7)" }, "idle_start")
      .to(["#hands-left", "#hands-left-cut", "#vote-left"], { x: 0, opacity: 1, duration: 0.85, ease: "expo.out" }, "idle_start")
      .to(["#hands-right", "#hands-right-cut", "#vote-right"], { x: 0, opacity: 1, duration: 0.85, ease: "expo.out" }, "idle_start");

    // Infinite loops
    idleTl.to(["#hands-left", "#hands-left-cut", "#vote-left", "#hands-right", "#hands-right-cut", "#vote-right"], {
      y: "-=7", duration: 1.0, yoyo: true, repeat: -1, ease: "sine.inOut"
    }, "idle_start+=0.85")
    .to("#click-left", { rotation: -7, duration: 1.0, yoyo: true, repeat: -1, ease: "sine.inOut", transformOrigin: "bottom right" }, "idle_start+=0.85")
    .to("#click-right", { rotation: 7, duration: 1.0, yoyo: true, repeat: -1, ease: "sine.inOut", transformOrigin: "bottom left" }, "idle_start+=0.85");
  }

  function enableInteraction() {
    document.getElementById("box-left").onclick = () => handleBoxClick("left");
    document.getElementById("box-right").onclick = () => handleBoxClick("right");
  }

  function handleBoxClick(side) {
    // Disable further clicks
    document.getElementById("box-left").onclick = null;
    document.getElementById("box-right").onclick = null;

    // Stop idle
    if (idleTl) idleTl.kill();

    // Hide click icons and bottom text
    gsap.to(["#click-left", "#click-right", "#bottom-text-1"], { opacity: 0, duration: 0.5, ease: "power2.out" });

    // Play vote drop
    playVoteDrop(side);
  }

  function playVoteDrop(side) {
    const isLeft = side === "left";
    const handGroup = isLeft ? ["#hands-left", "#vote-left", "#hands-left-cut"] : ["#hands-right", "#vote-right", "#hands-right-cut"];
    const vote = isLeft ? "#vote-left" : "#vote-right";
    const chair = isLeft ? "#chair-left" : "#chair-right";
    const handOnly = isLeft ? ["#hands-left", "#hands-left-cut"] : ["#hands-right", "#hands-right-cut"];
    
    // Identifiers for the other hand that needs to disappear
    const otherHand = isLeft ? ["#hands-right", "#vote-right", "#hands-right-cut"] : ["#hands-left", "#vote-left", "#hands-left-cut"];
    const otherXDist = isLeft ? 220 : -220;

    const xDist = isLeft ? -220 : 220;
    const rot = isLeft ? 4 : -4;
    const voteRot = isLeft ? 2 : -2;
    const finalRot = isLeft ? 6 : -6;

    const vtl = gsap.timeline();

    // Quickly slide out the non-clicked hand
    vtl.to(otherHand, { x: otherXDist, opacity: 0, duration: 0.6, ease: "power2.in" }, 0);

    // Continue with the active vote drop animation
    vtl.to(handGroup, { y: "+=18", rotation: rot, duration: 0.65, ease: "power2.inOut", transformOrigin: "bottom center" }, 0)
       .to(chair, { scale: 1.1, duration: 1.05, yoyo: true, repeat: 1, ease: "sine.inOut", transformOrigin: "bottom center" }, 0)
       .to(vote, { y: "+=40", rotation: voteRot, duration: 0.55, ease: "power3.in" }, 0.45)
       .to(handOnly, { x: xDist, opacity: 0, rotation: finalRot, duration: 0.75, ease: "power2.inOut", transformOrigin: "bottom center" }, 1.1)
       .to("#bar-gif", { bottom: -10, opacity: 1, duration: 0.8, ease: "back.out(1.2)" }, "+=0.3")
       .add(() => {
         gsap.delayedCall(2, showFinalSequence);
       });
  }

  function showFinalSequence() {
    gsap.killTweensOf("*");
    if (idleTl) idleTl.kill();

    const toHide = [
      "#text-top-1", "#text-top-2", "#box-left", "#box-right", 
      "#label-left", "#label-right", "#bottom-text-1", 
      "#hands-left", "#hands-left-cut", "#vote-left", 
      "#hands-right", "#hands-right-cut", "#vote-right", 
      "#click-left", "#click-right", "#bar-gif", "#chair-right",
      "#bg-glow-right"
    ];

    gsap.to(toHide, { opacity: 0, duration: 0.6, ease: "power2.inOut" });

    // Center one glow behind the chair (using px)
    gsap.set("#bg-glow-left", {
      left: 150,
      top: 110,
      xPercent: -50,
      yPercent: -50,
      opacity: 0, // Start hidden
      zIndex: 50
    });

    gsap.to("#bg-glow-left", {
      opacity: 1,
      duration: 0.8,
      delay: 0.6, 
      ease: "power2.out"
    });

    // Reposition chair to center and scale in with bounce (using px)
    gsap.set("#chair-left", { 
      left: 150, 
      top: 140, 
      xPercent: -50, 
      yPercent: -50, 
      scale: 0, 
      opacity: 1,
      zIndex: 200 
    });

    // Use dedicated canvas for confetti (confined to banner)
    const canvas = document.getElementById("confetti-canvas");
    const myConfetti = confetti.create(canvas, {
      resize: true,
      useWorker: true
    });

    gsap.to("#chair-left", { 
      scale: 1.5, 
      duration: 1.2, 
      ease: "back.out(1.7)",
      delay: 0.6,
      onStart: () => {
        // Confetti explosion behind the chair
        myConfetti({
          particleCount: 150,
          spread: 70,
          origin: { y: 0.6 }
        });
      }
    });

    // Reveal final winning texts
    gsap.to(["#final-text-1", "#final-text-2"], {
      opacity: 1,
      duration: 0.8,
      stagger: 0.2,
      ease: "power2.out",
      delay: 1.2,
      onComplete: () => {
        // Final Brand Transition: winner texts fade, chair slides left, logo/mnemonic appear
        gsap.timeline({ delay: 1.5 })
          .to(["#final-text-1", "#final-text-2"], { opacity: 0, duration: 0.6, ease: "power2.inOut" })
          .to(["#chair-left", "#bg-glow-left"], { left: 80, duration: 1.2, ease: "power3.inOut" }, 0)
          .to(["#logo", "#mnemonic"], { opacity: 1, duration: 1, stagger: 0.3, ease: "power2.out" }, "-=0.4");
      }
    });
  }
};
