"use client";

import { gsap } from "gsap";
import { Flip } from "gsap/Flip";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { useEffect } from "react";
import { motion } from "@/lib/motion";

/**
 * Animaciones globales de la página (GSAP + ScrollTrigger + Lenis).
 * Secuencias y duraciones: docs/contexto/03-especificacion-prototipo.md
 * Regla: nada sigue al puntero. Con "reducir movimiento" no se anima nada.
 */
export function Animaciones() {
  useEffect(() => {
    const loader = document.querySelector<HTMLElement>("[data-loader]");
    if (!motion.activo()) {
      if (loader) loader.style.display = "none";
      return;
    }
    gsap.registerPlugin(ScrollTrigger, Flip);
    if (loader) loader.style.animation = "none";

    /* ---- Scroll suave ---- */
    const lenis = new Lenis({ lerp: 0.085, smoothWheel: true, wheelMultiplier: 0.95 });
    motion.setLenis(lenis);
    lenis.on("scroll", ScrollTrigger.update);
    const raf = (t: number) => lenis.raf(t * 1000);
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);
    lenis.stop();

    /* ---- Anclas internas con desplazamiento suave ---- */
    const onClick = (e: MouseEvent) => {
      const a = (e.target as HTMLElement).closest?.('a[href^="#"]');
      const id = a?.getAttribute("href");
      const destino = id && id.length > 1 ? document.querySelector<HTMLElement>(id) : null;
      if (!destino) return;
      e.preventDefault();
      lenis.scrollTo(destino, { offset: id === "#top" ? 0 : -70, duration: 1.6, force: true });
    };
    document.addEventListener("click", onClick);

    const all = <T extends Element = HTMLElement>(sel: string) => gsap.utils.toArray<T>(sel);

    const ctx = gsap.context(() => {
      /* ---- Entrada: el logotipo se dibuja ---- */
      const prep = (sel: string) =>
        all<SVGGeometryElement>(sel).forEach((p) => {
          const len = p.getTotalLength();
          gsap.set(p, { strokeDasharray: len, strokeDashoffset: len });
        });
      ["[data-l1]", "[data-l2]", "[data-l3]", "[data-l4]", "[data-l5]", "[data-l6]"].forEach(prep);
      gsap.set("[data-lname]", { yPercent: 110 });
      gsap.set("[data-ltag]", { opacity: 0, letterSpacing: "0.9em" });
      gsap.set("[data-word]", { yPercent: 115 });
      gsap.set("[data-hero-fade]", { opacity: 0, y: 26 });
      gsap.set("[data-hero-img]", { scale: 1.2 });
      gsap.set("[data-bookbar]", { opacity: 0, y: 50 });
      gsap.set("[data-fixnav]", { yPercent: -100 });

      const trazo = (d: number, ease = "power2.inOut") => ({ strokeDashoffset: 0, duration: d, ease });
      gsap
        .timeline({ defaults: { ease: "expo.out" } })
        .to("[data-l1]", trazo(0.8)) // techo: nace en la cumbrera
        .to("[data-l2]", trazo(0.45), "-=0.15") // argolla
        .to("[data-l3]", trazo(0.55), "-=0.1") // caña
        .to("[data-l4]", trazo(0.35), "-=0.25") // cepo
        .to("[data-l5]", trazo(0.6), "-=0.15") // brazos desde el centro
        .to("[data-l6]", trazo(0.8, "power1.inOut"), "-=0.25") // agua
        .to("[data-lmark]", { attr: { "stroke-width": 2.4 }, duration: 0.6, ease: "power2.out" }, "-=0.4")
        .to("[data-lname]", { yPercent: 0, duration: 1 }, "-=0.5")
        .to("[data-ltag]", { opacity: 1, letterSpacing: "0.42em", duration: 1.1, ease: "power3.out" }, "-=0.8")
        .to("[data-l6]", { x: -9, duration: 1.2, ease: "sine.inOut", yoyo: true, repeat: 1 }, "-=1")
        .to("[data-lmark]", { y: -18, opacity: 0, duration: 0.7, ease: "power3.in" }, "+=0.05")
        .to(
          "[data-lname], [data-ltag]",
          { y: -18, opacity: 0, duration: 0.6, ease: "power3.in", stagger: 0.05 },
          "<0.05",
        )
        .to(loader, { yPercent: -100, duration: 1.15, ease: "expo.inOut" }, "-=0.25")
        .set(loader, { display: "none" })
        .to("[data-hero-img]", { scale: 1, duration: 2.4 }, "-=0.95")
        .to("[data-word]", { yPercent: 0, duration: 1.3, stagger: 0.07 }, "-=2.1")
        .to("[data-hero-fade]", { opacity: 1, y: 0, duration: 1.1, stagger: 0.12 }, "-=1.1")
        .to("[data-fixnav]", { yPercent: 0, duration: 1 }, "-=1.1")
        .to("[data-bookbar]", { opacity: 1, y: 0, duration: 1.2 }, "-=1")
        .add(() => lenis.start(), "-=1.2")
        .add(() => window.dispatchEvent(new Event("ancla:intro-fin")), "-=1.6");

      gsap.to("[data-scrollhint]", { y: 12, opacity: 0, duration: 1.3, repeat: -1, ease: "power2.in" });

      /* ---- Hero: parallax y salida del texto ---- */
      gsap.to("[data-hero-par]", {
        yPercent: 16,
        ease: "none",
        scrollTrigger: { trigger: "[data-hero]", start: "top top", end: "bottom top", scrub: true },
      });
      gsap.to("[data-hero-copy]", {
        yPercent: -35,
        opacity: 0,
        ease: "none",
        scrollTrigger: { trigger: "[data-hero]", start: "top top", end: "65% top", scrub: true },
      });

      /* ---- Nav: fondo, ocultar al bajar, progreso ---- */
      ScrollTrigger.create({
        start: 80,
        end: "max",
        onToggle: (s) => gsap.to("[data-navbg]", { opacity: s.isActive ? 1 : 0, duration: 0.4 }),
        onUpdate: (s) => {
          const panel = document.querySelector(".shell.split");
          gsap.to("[data-fixnav]", {
            yPercent: s.direction === 1 && s.scroll() > 700 && !panel ? -100 : 0,
            duration: 0.5,
            ease: "power3.out",
            overwrite: "auto",
          });
        },
      });
      gsap.to("[data-progress]", { scaleX: 1, ease: "none", scrollTrigger: { start: 0, end: "max", scrub: 0.3 } });

      /* ---- Revelados ---- */
      gsap.set("[data-reveal]", { opacity: 0, y: 50 });
      ScrollTrigger.batch("[data-reveal]", {
        start: "top 90%",
        onEnter: (b) =>
          gsap.to(b, { opacity: 1, y: 0, duration: 1.2, ease: "expo.out", stagger: 0.1, overwrite: true }),
      });
      all("[data-line]").forEach((l, i) =>
        gsap.fromTo(
          l,
          { scaleX: 0 },
          {
            scaleX: 1,
            duration: 1.6,
            delay: (i % 4) * 0.12,
            ease: "expo.out",
            scrollTrigger: { trigger: l, start: "top 92%" },
          },
        ),
      );

      /* ---- Galería: entrada escalonada (solo las visibles) ---- */
      const visibles = all("[data-gitem]").filter((el) => el.style.display !== "none");
      gsap.set(visibles, { opacity: 0, y: 60, scale: 0.96 });
      ScrollTrigger.batch(visibles, {
        start: "top 92%",
        onEnter: (b) =>
          gsap.to(b, { opacity: 1, y: 0, scale: 1, duration: 1.1, ease: "expo.out", stagger: 0.08, overwrite: true }),
      });

      /* ---- Cinta: velocidad y dirección según el scroll ---- */
      const cinta = document.querySelector("[data-marquee]");
      if (cinta) {
        const tw = gsap.to(cinta, { xPercent: -50, repeat: -1, duration: 38, ease: "none" });
        ScrollTrigger.create({
          start: 0,
          end: "max",
          onUpdate: (s) => {
            const v = Math.min(5, Math.abs(s.getVelocity()) / 400);
            const signo = s.direction === 1 ? 1 : -1;
            gsap.to(tw, { timeScale: signo * (1 + v), duration: 0.25, overwrite: true });
            gsap.to(tw, { timeScale: signo, duration: 1.4, delay: 0.25 });
          },
        });
      }

      /* ---- Mosaico: cortina + parallax interno ---- */
      all("[data-clip]").forEach((el, i) => {
        gsap.fromTo(
          el,
          { clipPath: "inset(100% 0% 0% 0%)" },
          {
            clipPath: "inset(0% 0% 0% 0%)",
            duration: 1.6,
            delay: i * 0.14,
            ease: "expo.inOut",
            scrollTrigger: { trigger: el, start: "top 88%" },
          },
        );
        const img = el.querySelector("img");
        if (img)
          gsap.fromTo(
            img,
            { scale: 1.22, yPercent: -7 },
            {
              scale: 1.08,
              yPercent: 7,
              ease: "none",
              scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true },
            },
          );
      });

      /* ---- Contadores ---- */
      all("[data-count]").forEach((el) => {
        const hasta = Number(el.dataset.count);
        const o = { v: 0 };
        el.textContent = "0";
        gsap.to(o, {
          v: hasta,
          duration: 2,
          ease: "power2.out",
          scrollTrigger: { trigger: el, start: "top 92%" },
          onUpdate: () => (el.textContent = String(Math.round(o.v))),
        });
      });

      /* ---- Ruta dibujada ---- */
      const ruta = document.querySelector<SVGPathElement>("[data-route]");
      if (ruta) {
        const len = ruta.getTotalLength();
        gsap.set(ruta, { strokeDasharray: len, strokeDashoffset: len });
        gsap.to(ruta, {
          strokeDashoffset: 0,
          duration: 2.2,
          ease: "power2.inOut",
          scrollTrigger: { trigger: ruta, start: "top 82%" },
        });
        gsap.from("[data-pin]", {
          scale: 0,
          transformOrigin: "50% 50%",
          duration: 0.8,
          ease: "back.out(2.2)",
          stagger: 0.55,
          scrollTrigger: { trigger: ruta, start: "top 82%" },
        });
      }

      /* ---- Tarifas: filas y precios que cuentan ---- */
      gsap.from("[data-rate]", {
        opacity: 0,
        x: -30,
        duration: 0.9,
        stagger: 0.12,
        ease: "expo.out",
        scrollTrigger: { trigger: "#tarifas", start: "top 75%" },
      });
      all("[data-price]").forEach((el) => {
        const hasta = Number(el.dataset.price);
        const o = { v: 0 };
        el.textContent = "$0";
        gsap.to(o, {
          v: hasta,
          duration: 1.8,
          ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 92%" },
          onUpdate: () => (el.textContent = "$" + (Math.round(o.v / 1000) * 1000).toLocaleString("es-CO")),
        });
      });

      /* ---- Llamado final: zoom ---- */
      gsap.fromTo(
        "[data-zoom]",
        { scale: 1.3 },
        {
          scale: 1,
          ease: "none",
          scrollTrigger: { trigger: "[data-zoom]", start: "top bottom", end: "bottom top", scrub: true },
        },
      );
    });

    /* ---- Experiencias: galería horizontal fijada (solo escritorio) ---- */
    const mm = gsap.matchMedia();
    mm.add("(min-width: 961px)", () => {
      const sec = document.querySelector<HTMLElement>("[data-hscroll]");
      const pista = document.querySelector<HTMLElement>("[data-htrack]");
      if (!sec || !pista) return;
      const distancia = () => Math.max(0, pista.scrollWidth - sec.clientWidth);
      const tween = gsap.to(pista, {
        x: () => -distancia(),
        ease: "none",
        scrollTrigger: {
          trigger: sec,
          start: "center center",
          end: () => "+=" + distancia(),
          pin: true,
          scrub: 1,
          invalidateOnRefresh: true,
          anticipatePin: 1,
        },
      });
      all("[data-hcard]").forEach((card) => {
        const img = card.querySelector("img");
        if (img)
          gsap.fromTo(
            img,
            { scale: 1.3, xPercent: 8 },
            {
              scale: 1.05,
              xPercent: -8,
              ease: "none",
              scrollTrigger: {
                trigger: card,
                containerAnimation: tween,
                start: "left right",
                end: "right left",
                scrub: true,
              },
            },
          );
        gsap.from(card, {
          opacity: 0.25,
          y: 40,
          ease: "none",
          scrollTrigger: { trigger: card, containerAnimation: tween, start: "left 95%", end: "left 60%", scrub: true },
        });
      });
    });

    return () => {
      document.removeEventListener("click", onClick);
      mm.revert();
      ctx.revert();
      gsap.ticker.remove(raf);
      lenis.destroy();
      motion.setLenis(null);
    };
  }, []);

  return null;
}
