import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export const useSpatialScroll = () => {
  useEffect(() => {
    // Animate all spatial elements
    const elements = gsap.utils.toArray<HTMLElement>(
      ".node-item, .lucid-card, .glass-widget, .service-panel, .intelligence-panel"
    );

    elements.forEach((el) => {
      // Entry animation
      gsap.fromTo(
        el,
        {
          opacity: 0,
          y: 60,
          scale: 0.96,
        },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: {
            trigger: el,
            start: "top 85%",
            end: "top 60%",
            scrub: true,
          },
        }
      );

      // Exit animation
      gsap.to(el, {
        opacity: 0,
        y: -40,
        scrollTrigger: {
          trigger: el,
          start: "bottom 30%",
          end: "bottom 0%",
          scrub: true,
        },
      });
    });

    // Background parallax
    gsap.to(".bg-scene", {
      y: "-10%",
      ease: "none",
      scrollTrigger: {
        trigger: ".vision-portal",
        start: "top top",
        end: "bottom bottom",
        scrub: true,
      },
    });

    // Cleanup
    return () => {
      ScrollTrigger.getAll().forEach(t => t.kill());
    };
  }, []);
};
