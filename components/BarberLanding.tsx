"use client";

import Image from "next/image";
import { useEffect } from "react";

const services = [
  {
    name: "Degradado",
    price: "\u20AC10",
    image: "/degradao.webp",
    alt: "Servicio de degradado",
  },
  {
    name: "Corte + tinte",
    price: "\u20AC50",
    image: "/tinte.jpg",
    alt: "Servicio de corte con tinte",
  },
  {
    name: "Lavado",
    price: "\u20AC15",
    image: "/lavado.webp",
    alt: "Servicio de lavado",
  },
  {
    name: "Corte + barba",
    price: "\u20AC15",
    image: "/degradaobarba.jpg",
    alt: "Servicio de corte con barba",
  },
  {
    name: "Corte + facial",
    price: "\u20AC20",
    image: "/facial.webp",
    alt: "Servicio de corte con facial",
  },
  {
    name: "Ninos",
    price: "\u20AC7",
    image: "/ninos.jpg",
    alt: "Corte para ninos",
  },
];

const socials = [
  {
    label: "Instagram",
    href: "https://instagram.com",
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true" className="h-5 w-5 fill-current">
        <path d="M7.5 2h9A5.5 5.5 0 0 1 22 7.5v9A5.5 5.5 0 0 1 16.5 22h-9A5.5 5.5 0 0 1 2 16.5v-9A5.5 5.5 0 0 1 7.5 2Zm4.5 5A5 5 0 1 0 17 12a5 5 0 0 0-5-5Zm0 1.7A3.3 3.3 0 1 1 8.7 12 3.3 3.3 0 0 1 12 8.7Zm5.4-2a1.2 1.2 0 1 0 1.2 1.2 1.2 1.2 0 0 0-1.2-1.2Z" />
      </svg>
    ),
  },
  {
    label: "Facebook",
    href: "https://facebook.com",
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true" className="h-5 w-5 fill-current">
        <path d="M13.5 22v-8h2.9l.4-3.4h-3.3V8.4c0-1 .3-1.7 1.8-1.7H17V3.8c-.5-.1-1.5-.2-2.9-.2-2.9 0-4.8 1.8-4.8 5v2H6.5V14h2.8v8h4.2Z" />
      </svg>
    ),
  },
  {
    label: "WhatsApp",
    href: "https://wa.me/34600000000",
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true" className="h-5 w-5 fill-current">
        <path d="M20 11.8A8.8 8.8 0 0 1 7 19.5L3 21l1.6-3.8A8.8 8.8 0 1 1 20 11.8Zm-5.1 2.5-.7-.3c-.2-.1-.4-.1-.5.1l-.6.8c-.1.1-.3.2-.5.1A7.1 7.1 0 0 1 9 11.6c-.1-.2 0-.4.1-.5l.6-.6c.1-.1.2-.3.1-.5l-.3-.8c-.1-.2-.2-.4-.5-.4h-.8c-.2 0-.4.1-.6.3-.6.6-.9 1.5-.8 2.4.2 1.6 1 3.1 2.2 4.3 1.4 1.4 3.2 2.3 5.2 2.4.8.1 1.6-.2 2.2-.8.2-.2.3-.4.3-.6v-.7c0-.2-.2-.4-.4-.5Z" />
      </svg>
    ),
  },
];

function ScissorsIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="h-6 w-6 stroke-current" fill="none" strokeWidth="1.8">
      <circle cx="6.5" cy="7.5" r="2.5" />
      <circle cx="6.5" cy="16.5" r="2.5" />
      <path
        d="M9 9.2 20 3M9 14.8 20 21M8.3 9.4l6.4 4.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function ArrowDownIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="mt-2 h-7 w-7 stroke-current" fill="none" strokeWidth="1.7">
      <path d="M12 4v15" strokeLinecap="round" />
      <path d="m6 14 6 6 6-6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export default function BarberLanding() {
  useEffect(() => {
    void import("@google/model-viewer");

    const nodes = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"));

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) {
            return;
          }

          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.2, rootMargin: "0px 0px -10% 0px" },
    );

    nodes.forEach((node) => observer.observe(node));

    return () => observer.disconnect();
  }, []);

  return (
    <main className="overflow-x-hidden bg-[#0a0a0a] text-white">
      <section id="inicio" className="relative flex min-h-screen items-center justify-center overflow-hidden">
        <video
          className="absolute inset-0 h-full w-full object-cover"
          autoPlay
          muted
          loop
          playsInline
          poster="https://images.unsplash.com/photo-1512690459411-b0fdacec10fd?auto=format&fit=crop&w=1600&q=80"
        >
          <source src="/barbero.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-[linear-gradient(to_top,rgba(0,0,0,0.92),rgba(0,0,0,0.35),rgba(0,0,0,0.7))]" />

        <div className="absolute left-4 top-4 z-20 md:left-8 md:top-7">
          <a href="#inicio" aria-label="HH Barber" className="inline-flex">
            <Image
              src="/logoHH.png"
              alt="Logo HH Barber"
              width={220}
              height={96}
              priority
              className="h-auto w-[145px] brightness-0 invert md:w-[210px]"
            />
          </a>
        </div>

        <div className="hero-copy relative z-10 mx-auto flex w-[min(92%,900px)] -translate-y-8 flex-col items-center px-4 text-center md:-translate-y-14">
          <p className="font-sans text-xs uppercase tracking-[0.3em] text-white/80 sm:text-sm">
            Barberia premium para hombre
          </p>
          <h1 className="mt-5 font-display text-6xl uppercase leading-[0.88] tracking-[0.08em] text-[#C9A84C] sm:text-7xl md:text-8xl">
            El Arte Del
            <br />
            Corte
          </h1>
          <a
            href="#services"
            className="mt-10 inline-flex min-h-14 items-center justify-center rounded-full border border-[#C9A84C] bg-[#C9A84C] px-8 text-sm font-semibold uppercase tracking-[0.24em] text-black transition duration-300 hover:-translate-y-1 hover:shadow-[0_0_35px_rgba(201,168,76,0.45)]"
          >
            Reserva Tu Corte
          </a>
        </div>

        <a
          href="#about"
          aria-label="Ir a la seccion sobre nosotros"
          className="absolute bottom-8 left-1/2 z-10 flex -translate-x-1/2 animate-bounce flex-col items-center text-[#C9A84C]"
        >
          <span className="text-[10px] uppercase tracking-[0.35em] text-white/70">Baja</span>
          <ArrowDownIcon />
        </a>
      </section>

      <section
        id="about"
        className="relative flex min-h-[112vh] items-start overflow-hidden py-6 md:py-8"
      >
        <video
          className="absolute inset-0 h-full w-full object-cover"
          autoPlay
          muted
          loop
          playsInline
          poster="https://images.unsplash.com/photo-1503951914875-452162b0f3f1?auto=format&fit=crop&w=1600&q=80"
        >
          <source src="/pelu.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(0,0,0,0.72),rgba(0,0,0,0.66),rgba(0,0,0,0.78))]" />

        <div
          data-reveal
          className="reveal-block relative z-10 mx-auto flex w-[min(92%,1200px)] justify-center md:justify-start"
        >
          <div className="grid w-full gap-10 lg:grid-cols-[0.82fr_1.18fr] lg:items-start">
            <div className="max-w-xl text-center md:text-left">
              <div className="mb-5 flex justify-center md:-ml-8 md:justify-start">
                <Image
                  src="/logoHH.png"
                  alt="HH Barber"
                  width={320}
                  height={148}
                  className="h-auto w-[180px] brightness-0 invert opacity-90 md:w-[235px]"
                />
              </div>
              <p className="text-xs uppercase tracking-[0.34em] text-[#C9A84C]">Quienes Somos</p>
              <h2 className="mt-5 font-display text-5xl leading-[0.95] text-white sm:text-6xl">
                Donde La Precision
                <br />
                Se Encuentra Con El Estilo
              </h2>
              <p className="mt-6 text-lg leading-8 text-white/82">
                Mas que un corte de pelo. Un ritual. Entra, relajate y sal viendo y sintiendote mejor.
              </p>
              <span className="mt-8 block h-px w-28 bg-[#C9A84C] md:w-36" />
            </div>

            <div className="hidden lg:flex lg:min-h-[34rem] lg:items-start lg:justify-end">
              <div className="chair-model-shell mt-28 mr-[-220px] xl:mr-[-360px] 2xl:mr-[-440px]">
                <model-viewer
                  src="/barber_chair.glb"
                  alt="Silla de barberia 3D"
                  auto-rotate
                  camera-controls
                  disable-pan
                  touch-action="pan-y"
                  interaction-prompt="none"
                  shadow-intensity="1.1"
                  shadow-softness="0.9"
                  exposure="1"
                  environment-image="neutral"
                  camera-orbit="25deg 78deg 115%"
                  min-camera-orbit="auto auto 90%"
                  max-camera-orbit="auto auto 140%"
                  field-of-view="26deg"
                  auto-rotate-delay="0"
                  rotation-per-second="18deg"
                  className="chair-model-viewer"
                />
                <div className="chair-model-shadow" />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="services" className="flex min-h-screen items-center py-20">
        <div className="mx-auto w-[min(92%,1180px)]">
            <div data-reveal className="reveal-block -translate-y-10 text-center">
              <div className="mb-6 flex justify-center">
              <Image
                src="/logoHH.png"
                alt="Marca HH Barber"
                width={240}
                height={110}
                className="h-auto w-[165px] brightness-0 invert opacity-85 md:w-[210px]"
              />
            </div>
              <p className="-mt-4 text-xs uppercase tracking-[0.34em] text-white/60">Precios</p>
              <h2 className="mt-1 font-display text-5xl text-[#C9A84C] sm:text-6xl">
                Nuestros Cortes Y Servicios
              </h2>
            </div>

          <div className="mt-6 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {services.map((service, index) => (
              <article
                key={service.name}
                data-reveal
                className="service-card reveal-block group relative overflow-hidden rounded-[1.75rem] border border-[#C9A84C] bg-black/80 opacity-0 transition duration-300 hover:-translate-y-1 hover:shadow-[0_0_30px_rgba(201,168,76,0.22)]"
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                <div className="relative aspect-[4/5]">
                  <Image
                    src={service.image}
                    alt={service.alt}
                    fill
                    sizes="(min-width: 1280px) 30vw, (min-width: 768px) 45vw, 92vw"
                    className="object-cover transition duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(0,0,0,0.18)_0%,rgba(0,0,0,0.18)_34%,rgba(0,0,0,0.9)_100%)]" />

                  <div className="absolute right-4 top-4 rounded-full border border-[#C9A84C]/50 bg-black/70 px-4 py-2 backdrop-blur-sm">
                    <p className="font-display text-2xl leading-none text-[#C9A84C] sm:text-3xl">
                      {service.price}
                    </p>
                  </div>

                  <div className="absolute inset-x-0 bottom-0 p-5">
                    <div className="rounded-[1.25rem] border border-[#C9A84C]/30 bg-black/45 p-4 backdrop-blur-sm">
                      <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-full border border-[#C9A84C]/40 bg-[#C9A84C]/10 text-[#C9A84C]">
                        <ScissorsIcon />
                      </div>
                      <h3 className="font-display text-3xl leading-none text-[#C9A84C] sm:text-4xl">
                        {service.name}
                      </h3>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <footer className="flex min-h-[42vh] items-center justify-center border-t border-[#C9A84C]/20 bg-black px-6 py-10">
        <div className="text-center">
          <div className="flex justify-center">
            <Image
              src="/logoHH.png"
              alt="Logo HH Barber"
              width={340}
              height={156}
              className="h-auto w-[180px] brightness-0 invert sm:w-[230px]"
            />
          </div>
          <p className="mt-4 text-sm uppercase tracking-[0.24em] text-white/60">
            2025 HH Barber. Todos los derechos reservados.
          </p>
          <div className="mt-5 flex items-center justify-center gap-5">
            {socials.map((social) => (
              <a
                key={social.label}
                href={social.href}
                aria-label={social.label}
                target="_blank"
                rel="noreferrer"
                className="text-[#C9A84C] transition duration-300 hover:-translate-y-1 hover:text-white"
              >
                {social.icon}
              </a>
            ))}
          </div>
        </div>
      </footer>
    </main>
  );
}
