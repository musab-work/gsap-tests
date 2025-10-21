(function(){
  if (typeof window === 'undefined' || !window.gsap) { return; }

  document.addEventListener('DOMContentLoaded', function(){
    window.__FrontisTimelines = window.__FrontisTimelines || {};

    // Parent with perspective
    gsap.set(".fbi-uagb-container-5c1ygv", {
      perspective: 1500,
      transformStyle: "preserve-3d"
    });

    // Text element styling for better 3D look
    gsap.set(".fbi-uagb-container-f2jr72", {
      backfaceVisibility: "hidden",
      transformOrigin: "center center"
    });

    // Timeline
    const tl = gsap.timeline({ paused: true });

    tl.from(".fbi-uagb-container-f2jr72", {
      rotationX: -90,
      y: -150,
      opacity: 0,
      duration: 2,
      ease: "power3.inOut"
    })
    .to(".fbi-uagb-container-f2jr72", {
      rotationX: 0,
      y: 0,
      opacity: 1,
      duration: 1.5,
      ease: "power4.out"
    });

    // Play on load
    window.__FrontisTimelines["interaction_199b81e8d866a6d"] = tl;
    window.addEventListener("load", () => tl.restart());
  });
})();
