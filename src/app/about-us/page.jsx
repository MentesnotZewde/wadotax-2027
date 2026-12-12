import Image from "next/image";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { WHATSAPP } from "@/components/sections/hero/content";
import AboutTabs from "./AboutTabs";
import PhotoReveal from "./PhotoReveal";
import ApproachArt from "./ApproachArt";
import Milestones from "./Milestones";
import WordArt from "./WordArt";
import VideoFan from "./VideoFan";
import styles from "./about.module.css";
const FOUNDER_BLUR =
  "data:image/webp;base64,UklGRmoAAABXRUJQVlA4IF4AAAAwAgCdASoKAAsAA4BaJQBOj+ACg1sq+NFN8AD+6GZ1DN2wTj35SrZh/6o0Z8Ig+8/nPKckJ0YRUuMsU/8/DG3Yj9JN2vQFb61Qk5sQn/YhjV1qRC+29OuTkh58oAAA";

export const metadata = {
  title: "About WadoTax",
  description:
    "Meet Mustefa Wado and see how WadoTax helps newcomers, rideshare drivers and business owners file their taxes in Toronto and online.",
};
export default function AboutPage() {
  return (
    <main className={styles.page}>
      <div className={styles.hero}>
        <WordArt />
        <h1>It started at a desk at home.</h1>
        <p>
          Today, Mustefa Wado and his team help newcomers, drivers and small business owners
          understand their taxes in five languages.
        </p>
      </div>
      <AboutTabs mission={<Mission />} journey={<Story />} approach={<Approach />} />
      <section id="watch" className={styles.watch}>
        <h2>Beyond tax season.</h2>
        <p>Join Mustefa behind the mic, on the road and at our Toronto office.</p>
        <VideoFan />
        <a
          className={styles.external}
          href="https://www.tiktok.com/@wadotax"
          target="_blank"
          rel="noopener noreferrer"
        >
          See all videos <ArrowUpRight size={17} />
        </a>
      </section>
      <Milestones />
    </main>
  );
}

function Mission() {
  return (
    <div className={styles.missionGrid}>
      <PhotoReveal className={styles.founder}>
        <Image
          src="/about/founder-desk.webp"
          width={800}
          height={914}
          sizes="(max-width: 767px) 280px, 396px"
          placeholder="blur"
          blurDataURL={FOUNDER_BLUR}
          alt="Mustefa Wado at his desk in the WadoTax office"
        />
        <figcaption>
          Mustefa Wado <span>Founder</span>
        </figcaption>
      </PhotoReveal>
      <div>
        <h2>Everyone should understand their tax return.</h2>
        <p>
          Whether you’re filing for the first time in Canada or running a business, you deserve to
          know what goes on your return, how much the service costs and what to do next.
        </p>
        <p>
          We explain it in English, Amharic, Afaan Oromo, Tigrinya or French, online or at our
          Toronto office.
        </p>
        <a className={styles.textlink} href={WHATSAPP}>
          Talk to our team <ArrowDownRight size={17} />
        </a>
      </div>
    </div>
  );
}

function Story() {
  return (
    <div className={styles.wrap}>
      <h2>From Ethiopia to Toronto</h2>
      <video
        id="wt-story"
        controls
        playsInline
        preload="none"
        aria-label="Our story, instrumental music and on-screen text"
        poster="/about/story-poster.jpg"
        src="/about/story.mp4"
      >
        <track kind="chapters" src="/about/story.vtt" srcLang="en" label="Chapters" />
      </video>
      <details>
        <summary>Read the story</summary>
        <p>
          Mustefa Wado brought a background in technology and a love of solving everyday problems
          from Ethiopia to Toronto.
        </p>
        <p>
          In 2022, he learned to prepare Canadian tax returns alongside Christopher J. Hover. In
          2023, Mustefa founded WadoTax in his home office. A year later, we opened our first office
          at 2009 Danforth Avenue.
        </p>
        <p>
          By 2025, more than 500 clients had trusted us with their taxes, including rideshare and
          delivery drivers tracking mileage, receipts and deadlines. We walk clients through their
          returns so they understand what we filed and what happens next.
        </p>
        <p>
          In 2026, we moved two doors down to 2017 Danforth Avenue, 3rd Floor, Suite 300, Toronto.
        </p>
      </details>
    </div>
  );
}

function Approach() {
  return (
    <div className={styles.wrap}>
      <h2>What it’s like to work with us</h2>
      <ol className={styles.steps}>
        <li>
          <ApproachArt step={1} />
          <b>Step 01</b>
          <h3>We start by listening.</h3>
          <p>
            A new job, a move or a first year driving for Uber can change what you need to file. We
            ask what changed and explain the fee before we begin.
          </p>
        </li>
        <li>
          <ApproachArt step={2} />
          <b>Step 02</b>
          <h3>We check the details.</h3>
          <p>
            We help you gather the right documents, check your slips and receipts, and flag missing
            information before we prepare your return.
          </p>
        </li>
        <li>
          <ApproachArt step={3} />
          <b>Step 03</b>
          <h3>We review it together.</h3>
          <p>
            We explain your refund or balance owing, answer your questions and ask for your approval
            before filing. You’ll know what to keep and what comes next.
          </p>
        </li>
      </ol>
    </div>
  );
}
