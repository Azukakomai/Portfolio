"use client";

import { ArrowUpRight } from "lucide-react";
import { Autoplay, Pagination } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import Reveal from "@/components/Reveal";
import { projects } from "@/lib/content";

export default function Projects() {
  return (
    <section id="projects" className="projects section">
      <h2 className="section__title">
        <span>Projects</span>
        <br />
        I Have Built
      </h2>

      <Reveal className="projects__container container-portfolio grid">
        <Swiper
          modules={[Autoplay, Pagination]}
          loop
          spaceBetween={24}
          slidesPerView="auto"
          grabCursor
          speed={600}
          autoplay={{ delay: 3000, disableOnInteraction: false }}
          pagination={{ clickable: true }}
          className="projects__swiper"
          aria-label="Selected projects"
        >
          {projects.map((project) => (
            <SwiperSlide
              key={project.number}
              tag="article"
              className="projects__card"
            >
              <div className="blob" />

              <div className="projects__number">
                <h1>{project.number}</h1>
                <h3>{project.category}</h3>
              </div>

              <div className="projects__data">
                <h1 className="projects__title">{project.title}</h1>
                <p className="projects__subtitle">{project.subtitle}</p>
                <p className="projects__description">{project.description}</p>
              </div>

              <div className="projects__image">
                <img
                  src={project.image}
                  alt={project.imageAlt}
                  className="projects__img"
                />
                <a
                  href={project.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`Open ${project.title} project`}
                  className="projects__button focus-ring"
                >
                  <ArrowUpRight size="1em" strokeWidth={1.5} aria-hidden="true" />
                </a>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </Reveal>
    </section>
  );
}
