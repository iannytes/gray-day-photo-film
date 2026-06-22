import Image from "next/image";
import { CinematicLoader } from "@/components/CinematicLoader";
import { EditorialCursor } from "@/components/EditorialCursor";
import { InquiryForm } from "@/components/InquiryForm";
import { ImageReveal, Reveal } from "@/components/Reveal";
import { PortfolioExperience } from "@/components/PortfolioExperience";
import { finalImage, heroImage, jacquelynImage, moments, testimonials, weddings } from "@/lib/content";

const experience = [
  {
    number: "01",
    title: "Discovery",
    copy: "We learn your story, your people, your pace, and the emotional architecture of the weekend.",
  },
  {
    number: "02",
    title: "Documentation",
    copy: "Your day unfolds naturally while we guide only when needed, protecting the feeling of the room.",
  },
  {
    number: "03",
    title: "Preservation",
    copy: "Photographs and films are crafted to feel timeless for decades, not styled for a passing trend.",
  },
];

export default function Home() {
  return (
    <main>
      <CinematicLoader />
      <EditorialCursor />

      <nav className="site-nav" aria-label="Primary navigation">
        <a className="brand" href="#top">Gray Day</a>
        <div>
          <a href="#portfolio">Portfolio</a>
          <a href="#experience">Experience</a>
          <a href="#inquire">Inquire</a>
        </div>
      </nav>

      <section id="top" className="hero">
        <Image src={heroImage} alt="Elegant wedding couple in a cinematic outdoor portrait" fill priority sizes="100vw" />
        <div className="hero-copy">
          <span>Gray Day Photo & Film</span>
          <h1>Wedding Photography That Feels Like A Memory</h1>
          <p>Documentary storytelling with an editorial eye for couples who value presence over perfection.</p>
          <div className="hero-actions">
            <a href="#portfolio">View Portfolio</a>
            <a href="#inquire">Begin Your Experience</a>
          </div>
        </div>
      </section>

      <section className="moments section-pad" aria-labelledby="moments-title">
        <Reveal className="section-heading">
          <span>Featured Moments</span>
          <h2 id="moments-title">The art is already happening. We simply notice.</h2>
        </Reveal>
        <div className="masonry">
          {moments.map((moment, index) => (
            <ImageReveal className={"moment " + moment.size} key={moment.src} delay={index * 0.04}>
              <Image src={moment.src} alt={moment.alt} fill sizes="(max-width: 760px) 92vw, 32vw" />
            </ImageReveal>
          ))}
        </div>
      </section>

      <section className="statement section-pad">
        <Reveal>
          <p>
            We believe the most beautiful photographs are not posed.
            <br />
            They are felt.
          </p>
        </Reveal>
        <Reveal delay={0.1}>
          <div>
            The glance across a crowded room. The nervous breath before walking down the aisle. The people who love you most gathered in one place.
            <br />
            <br />
            Those are the moments worth preserving.
          </div>
        </Reveal>
      </section>

      <section id="experience" className="experience section-pad" aria-labelledby="experience-title">
        <Reveal className="section-heading centered">
          <span>Signature Experience</span>
          <h2 id="experience-title">Intentional from first conversation to final archive.</h2>
        </Reveal>
        <div className="experience-grid">
          {experience.map((item) => (
            <Reveal className="experience-card" key={item.number}>
              <span>{item.number}</span>
              <h3>{item.title}</h3>
              <p>{item.copy}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section id="portfolio" className="featured section-pad" aria-labelledby="portfolio-title">
        <Reveal className="section-heading">
          <span>Featured Weddings</span>
          <h2 id="portfolio-title">Stories with atmosphere, restraint, and a point of view.</h2>
        </Reveal>
        <PortfolioExperience weddings={weddings} />
      </section>

      <section className="testimonials section-pad" aria-labelledby="testimonials-title">
        <Reveal className="section-heading centered">
          <span>Testimonials</span>
          <h2 id="testimonials-title">What remains after the weekend ends.</h2>
        </Reveal>
        <div className="quote-stack">
          {testimonials.map((testimonial, index) => (
            <Reveal className={"quote quote-" + (index + 1)} key={testimonial.name}>
              <blockquote>{testimonial.quote}</blockquote>
              <cite>
                {testimonial.name}
                <span>{testimonial.detail}</span>
              </cite>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="investment section-pad" aria-labelledby="investment-title">
        <Reveal>
          <span>Investment</span>
          <h2 id="investment-title">An Investment In How It Felt</h2>
        </Reveal>
        <Reveal delay={0.1}>
          <p>
            Collections are built for couples who want the full emotional record: quiet preparation, family gravity, layered celebration, and the unscripted in-between. The work is designed to become part of your family archive, not just your wedding weekend.
          </p>
          <a href="#inquire">Request Detailed Collections</a>
        </Reveal>
      </section>

      <section className="about section-pad" aria-labelledby="about-title">
        <ImageReveal className="about-image">
          <Image src={jacquelynImage} alt="Portrait of Jacquelyn, founder of Gray Day Photo and Film" fill sizes="(max-width: 900px) 92vw, 44vw" />
        </ImageReveal>
        <Reveal className="about-copy">
          <span>About Jacquelyn</span>
          <h2 id="about-title">I Believe The Best Images Begin With Trust</h2>
          <p>
            My work starts before the camera is raised. I listen for what matters, learn the people who shaped you, and move through the day with calm attention. The result is imagery that feels composed without feeling controlled.
          </p>
        </Reveal>
      </section>

      <section id="inquire" className="inquire section-pad" aria-labelledby="inquire-title">
        <Reveal className="section-heading centered">
          <span>Begin</span>
          <h2 id="inquire-title">Tell us where the story begins.</h2>
        </Reveal>
        <InquiryForm />
      </section>

      <section className="final-cta">
        <Image src={finalImage} alt="Newlyweds embracing at golden hour" fill sizes="100vw" />
        <Reveal className="final-copy">
          <span>Gray Day Photo & Film</span>
          <h2>Let&apos;s Create Something Worth Remembering</h2>
          <a href="#inquire">Inquire Now</a>
        </Reveal>
      </section>
    </main>
  );
}
