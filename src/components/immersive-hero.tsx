"use client";

import Link from "next/link";
import { ArrowRight, BookOpen, GraduationCap, Sparkles } from "lucide-react";
import { useEffect, useRef } from "react";

const heroHighlights = [
  "Fakultetler, ýolbaşçylar we akademik işgärler bir ýerde görkezilýär",
  "Her bölüm üçin jogapkär adamlar we aragatnaşyk maglumatlary aýdyň görünýär",
  "Uniwersitet gurluşyny tanyşdyrýan döwrebap we ynam dörediji giriş sahypasy",
];

const heroCards = [
  {
    Icon: GraduationCap,
    title: "Akademik ýolbaşçylar öň hatarda",
    text: "Baş panelde fakultet ýolbaşçylary, koordinasiýa topary we esasy jogapkär işgärler açyk görkezilýär.",
  },
  {
    Icon: BookOpen,
    title: "Bölümler barada düşnükli maglumat",
    text: "Her akademik ugur, onuň maksady we jogapkär topary ulanyja tiz düşüniler ýaly ýerleşdirildi.",
  },
  {
    Icon: Sparkles,
    title: "Resmi we ynamdar tanyşdyryş",
    text: "Dizaýn indi uniwersitet işgärlerini, hyzmatlaryny we içki gurluşyny has professional görkezýär.",
  },
];

function HeroScene() {
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    let disposed = false;
    let cleanup = () => {};

    void (async () => {
      const THREE = await import("three");

      if (disposed || !containerRef.current) {
        return;
      }

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 100);
      camera.position.set(0, 0, 7);

      const renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: false,
        powerPreference: "low-power",
      });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
      renderer.outputColorSpace = THREE.SRGBColorSpace;
      renderer.domElement.className = "hero-scene-canvas";
      container.appendChild(renderer.domElement);

      const group = new THREE.Group();
      scene.add(group);

      const coreGeometry = new THREE.IcosahedronGeometry(1.55, 1);
      const coreMaterial = new THREE.MeshBasicMaterial({
        color: "#38bdf8",
        wireframe: true,
        transparent: true,
        opacity: 0.42,
      });
      const coreMesh = new THREE.Mesh(coreGeometry, coreMaterial);
      group.add(coreMesh);

      const ringGeometry = new THREE.TorusGeometry(2.2, 0.03, 16, 120);
      const ringMaterial = new THREE.MeshBasicMaterial({
        color: "#a5b4fc",
        transparent: true,
        opacity: 0.5,
      });
      const ring = new THREE.Mesh(ringGeometry, ringMaterial);
      ring.rotation.x = 1.1;
      ring.rotation.y = 0.3;
      group.add(ring);

      const particleCount = 140;
      const particlePositions = new Float32Array(particleCount * 3);

      for (let index = 0; index < particleCount; index += 1) {
        const stride = index * 3;
        const radius = 2.8 + Math.random() * 1.6;
        const theta = Math.random() * Math.PI * 2;
        const phi = Math.acos(2 * Math.random() - 1);

        particlePositions[stride] = radius * Math.sin(phi) * Math.cos(theta);
        particlePositions[stride + 1] = radius * Math.sin(phi) * Math.sin(theta);
        particlePositions[stride + 2] = radius * Math.cos(phi);
      }

      const particleGeometry = new THREE.BufferGeometry();
      particleGeometry.setAttribute(
        "position",
        new THREE.BufferAttribute(particlePositions, 3)
      );
      const particleMaterial = new THREE.PointsMaterial({
        color: "#e0f2fe",
        size: 0.045,
        transparent: true,
        opacity: 0.8,
      });
      const particles = new THREE.Points(particleGeometry, particleMaterial);
      group.add(particles);

      const resize = () => {
        const { clientWidth, clientHeight } = container;
        if (!clientWidth || !clientHeight) {
          return;
        }

        camera.aspect = clientWidth / clientHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(clientWidth, clientHeight, false);
      };

      resize();

      let frameId = 0;
      let inViewport = true;

      const renderFrame = () => {
        frameId = window.requestAnimationFrame(renderFrame);

        const elapsed = performance.now() * 0.00028;
        group.rotation.y = elapsed;
        group.rotation.x = Math.sin(elapsed * 1.8) * 0.12;
        ring.rotation.z = elapsed * 0.65;
        particles.rotation.y = -elapsed * 0.35;

        renderer.render(scene, camera);
      };

      const stopLoop = () => {
        if (frameId) {
          window.cancelAnimationFrame(frameId);
          frameId = 0;
        }
      };

      const startLoop = () => {
        if (!frameId && !document.hidden && inViewport) {
          renderFrame();
        }
      };

      const observer = new IntersectionObserver(
        ([entry]) => {
          inViewport = Boolean(entry?.isIntersecting);

          if (inViewport) {
            startLoop();
          } else {
            stopLoop();
          }
        },
        { threshold: 0.12 }
      );

      observer.observe(container);

      const handleVisibility = () => {
        if (document.hidden) {
          stopLoop();
        } else {
          startLoop();
        }
      };

      window.addEventListener("resize", resize);
      document.addEventListener("visibilitychange", handleVisibility);
      startLoop();

      cleanup = () => {
        stopLoop();
        observer.disconnect();
        window.removeEventListener("resize", resize);
        document.removeEventListener("visibilitychange", handleVisibility);
        coreGeometry.dispose();
        coreMaterial.dispose();
        ringGeometry.dispose();
        ringMaterial.dispose();
        particleGeometry.dispose();
        particleMaterial.dispose();
        renderer.dispose();
        renderer.domElement.remove();
      };
    })();

    return () => {
      disposed = true;
      cleanup();
    };
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="absolute inset-0 hidden lg:block"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(56,189,248,0.14),transparent_48%)]" />
      <div className="absolute inset-x-8 bottom-10 top-8 rounded-4xl border border-white/8 bg-white/4 backdrop-blur-[2px]" />
    </div>
  );
}

export function ImmersiveHero({ user }: { user: boolean }) {
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    let mounted = true;
    let revert = () => {};

    void (async () => {
      const { gsap } = await import("gsap");

      if (!mounted || !sectionRef.current) {
        return;
      }

      const context = gsap.context(() => {
        const timeline = gsap.timeline({
          defaults: { duration: 0.7, ease: "power3.out" },
        });

        timeline
          .from("[data-hero-badge]", { y: 18, opacity: 0 })
          .from("[data-hero-title]", { y: 30, opacity: 0 }, "-=0.45")
          .from("[data-hero-copy]", { y: 24, opacity: 0 }, "-=0.45")
          .from("[data-hero-actions] > *", { y: 18, opacity: 0, stagger: 0.12 }, "-=0.35")
          .from("[data-hero-highlight]", { y: 18, opacity: 0, stagger: 0.08 }, "-=0.3")
          .from("[data-hero-card]", { x: 28, opacity: 0, stagger: 0.12 }, "-=0.75");
      }, sectionRef);

      revert = () => context.revert();
    })();

    return () => {
      mounted = false;
      revert();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="hero-panel overflow-hidden rounded-4xl bg-slate-950 px-6 py-8 text-white shadow-2xl shadow-slate-950/10 sm:px-8 sm:py-10"
    >
      <HeroScene />

      <div className="absolute inset-y-0 right-0 hidden w-[44%] bg-linear-to-l from-slate-950/10 via-slate-950/15 to-transparent lg:block" />

      <div className="relative z-10 grid gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
        <div className="space-y-6">
          <span
            data-hero-badge
            className="inline-flex rounded-full border border-white/10 bg-white/10 px-4 py-2 text-sm font-medium text-sky-100"
          >
            Uniwersitet işgärleri, bölümler we akademik ýolbaşçylar üçin giriş paneli
          </span>
          <h1
            data-hero-title
            className="max-w-3xl text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl"
          >
            Uniwersitet işgärlerini we bölümlerini häzirki zaman görnüşde tanyşdyryň.
          </h1>
          <p
            data-hero-copy
            className="max-w-2xl text-base leading-8 text-slate-300 sm:text-lg"
          >
            Bu hero panel uniwersitetiň akademik toparyny, esasy bölümlerini we
            goldaw hyzmatlaryny bir bakyşda görkezmek üçin täzelendi. Netijede,
            portal diňe kurslary däl, eýsem işgärleri we institusional gurluşy hem
            professional görnüşde tanyşdyrýar.
          </p>
          <div data-hero-actions className="flex flex-wrap gap-3">
            <Link
              href="/departments"
              className="inline-flex items-center gap-2 rounded-2xl bg-sky-500 px-5 py-3 font-semibold text-white transition hover:bg-sky-400"
            >
              Bölümleri Gör
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href={user ? "/profile" : "/register"}
              className="inline-flex items-center gap-2 rounded-2xl border border-white/20 px-5 py-3 font-semibold text-white transition hover:bg-white/10"
            >
              {user ? "Meniň Profilim" : "Hasaba Dur"}
            </Link>
          </div>

          <div className="grid gap-3 sm:grid-cols-3">
            {heroHighlights.map((item) => (
              <div
                key={item}
                data-hero-highlight
                className="rounded-2xl border border-white/10 bg-white/5 px-4 py-4 text-sm leading-6 text-slate-200 backdrop-blur"
              >
                {item}
              </div>
            ))}
          </div>
        </div>

        <div className="relative grid gap-4 lg:min-h-120 lg:content-center lg:pl-8">
          <div className="hidden lg:block lg:h-16" />
          {heroCards.map(({ Icon, title, text }) => (
            <article
              key={title}
              data-hero-card
              className="relative rounded-3xl border border-white/10 bg-white/6 p-5 backdrop-blur-md"
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-sky-400/20 text-sky-100">
                <Icon className="h-5 w-5" />
              </div>
              <h2 className="mt-4 text-lg font-semibold">{title}</h2>
              <p className="mt-2 text-sm leading-7 text-slate-300">{text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
