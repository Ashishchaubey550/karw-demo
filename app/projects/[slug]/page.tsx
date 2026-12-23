import type { Metadata } from "next";
import Image from "next/image";
import Footer from "@/components/Footer";
import Gallery from "@/components/Gallery";
import Header from "@/components/Header";
import ProjectMotion from "@/components/ProjectMotion";
import Video from "@/components/Video";
import { projectList } from "@/lib/content";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export function generateStaticParams() {
  return projectList.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const p = projectList.find((x) => x.slug === slug)!;
  return { title: `${p.name} | KARW Studio`, description: p.story.lead };
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const i = projectList.findIndex((x) => x.slug === slug);
  const p = projectList[i];
  const next = projectList[(i + 1) % projectList.length];

  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <Header />
      <main id="main" className="case">
        <section className="case-hero">
          <div className="case-photo">
            <Image src={p.shots[0].src} alt={p.shots[0].caption} fill preload quality={78} sizes="100vw" />
          </div>
          <div className="case-title">
            <h1>{p.name}</h1>
            <p>{p.meta}</p>
          </div>
        </section>

        <section className="wrap case-story">
          <p className="case-lead">{p.story.lead}</p>
          <div className="case-rooms">
            {p.story.sections.map((x) => (
              <div key={x.title}>
                <h2>{x.title}</h2>
                <p>{x.text}</p>
              </div>
            ))}
          </div>
        </section>

        {p.video && <Video {...p.video} poster="/img/nvt-lounge.webp" />}

        <section className="wrap case-grid" aria-label={p.kind === "photos" ? "Photographs" : "3D design views"}>
          {p.shots.slice(1).map((shot, n) => (
            <figure key={shot.src}>
              <Gallery project={p} start={n + 1} className="shot">
                <Image src={shot.src} alt={shot.caption} width={shot.w} height={shot.h} quality={78} sizes="(max-width: 700px) 100vw, 48vw" />
              </Gallery>
              <figcaption>{shot.caption}</figcaption>
            </figure>
          ))}
        </section>

        <a className="case-next" href={`/projects/${next.slug}`}>
          <Image src={next.shots[0].src} alt="" fill quality={78} sizes="100vw" />
          <span>
            Next project
            <strong>{next.name}</strong>
          </span>
        </a>
      </main>
      <Footer />
      <ProjectMotion />
    </>
  );
}
