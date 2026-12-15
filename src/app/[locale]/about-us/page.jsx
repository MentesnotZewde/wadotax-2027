import { Decor } from "@/components/seasonal/Seasonal";
import { seo } from "@/i18n/routes";
import { setRequestLocale } from "next-intl/server";
import { useCopy } from "@/i18n/copy";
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
  "data:image/webp;base64,UklGRmgAAABXRUJQVlA4IFwAAADwAQCdASoKAAsAAsBMJYwCw7DbpBGyswAA/sp34JBwH6WlNph2/b399yLGimwhXGyHvL59IxGIffrctvQht4XVnRSfc2oufwt0yI6vu4QN6U2v84MDtcZXZgAAAA==";

const english = {
  title: "About Us | Wado Tax Services",
  description:
    "Learn about Wado Tax Services, a Toronto tax preparation and bookkeeping firm helping individuals and businesses across Canada file accurately and on time.",
};
export async function generateMetadata({ params }) {
  const { locale } = await params;
  return seo(
    "/about-us",
    locale,
    ...(locale === "fr"
      ? [
          "À propos de WadoTax",
          "Découvrez Mustefa Wado, notre équipe et nos services fiscaux à Toronto et en ligne.",
        ]
      : [english.title, english.description]),
  );
}
export default async function Page({ params }) {
  setRequestLocale((await params).locale);
  return <AboutPage />;
}
function AboutPage() {
  const copy = useCopy();

  return (
    <main className={styles.page}>
      <div className={styles.hero}>
        <WordArt />
        <Decor slot="about.wordmark" />
        <h1>{copy("It started at a desk at home.")}</h1>
        <p>
          {copy(
            "Today, Mustefa Wado and his team help newcomers, drivers and small business owners understand their taxes in five languages.",
          )}
        </p>
      </div>
      <AboutTabs mission={<Mission />} journey={<Story />} approach={<Approach />} />
      <section id="watch" className={styles.watch}>
        <Decor slot="about.snowman" />
        <h2>{copy("Beyond tax season.")}</h2>
        <p>{copy("Join Mustefa behind the mic, on the road and at our Toronto office.")}</p>
        <VideoFan />
        <a
          className={styles.external}
          href="https://www.tiktok.com/@wadotax"
          target="_blank"
          rel="noopener noreferrer"
        >
          {copy("See all videos")} <ArrowUpRight size={17} />
          <Decor slot="about.link" />
        </a>
      </section>
      <Milestones />
    </main>
  );
}

function Mission() {
  const copy = useCopy();

  return (
    <div className={styles.missionGrid}>
      <PhotoReveal className={styles.founder}>
        <Decor slot="about.frame" />
        <Image
          src="/about/founder-portrait.webp"
          width={800}
          height={914}
          sizes="(max-width: 767px) 280px, 396px"
          placeholder="blur"
          blurDataURL={FOUNDER_BLUR}
          alt={copy("Mustefa Wado in a navy suit and tie")}
        />
        <figcaption>
          Mustefa Wado <span>{copy("Founder")}</span>
        </figcaption>
      </PhotoReveal>
      <div>
        <h2>{copy("Everyone should understand their tax return.")}</h2>
        <p>
          {copy(
            "Whether you’re filing for the first time in Canada or running a business, you deserve to know what goes on your return, how much the service costs and what to do next.",
          )}
        </p>
        <p>
          {copy(
            "We explain it in English, Amharic, Afaan Oromo, Tigrinya or French, online or at our Toronto office.",
          )}
        </p>
        <a className={styles.textlink} href={WHATSAPP}>
          {copy("Talk to our team")} <ArrowDownRight size={17} />
        </a>
      </div>
    </div>
  );
}

function Story() {
  const copy = useCopy();

  return (
    <div className={styles.wrap}>
      <h2>{copy("From Ethiopia to Toronto")}</h2>
      <video
        id="wt-story"
        controls
        playsInline
        preload="none"
        aria-label={copy("Our story, instrumental music and on-screen text")}
        poster="/about/story-poster.jpg"
        src="/about/story.mp4"
      >
        <track kind="chapters" src="/about/story.vtt" srcLang="en" label="Chapters" />
      </video>
      <details>
        <summary>{copy("Read the story")}</summary>
        <p>
          {copy(
            "Mustefa Wado brought a background in technology and a love of solving everyday problems from Ethiopia to Toronto.",
          )}
        </p>
        <p>
          {copy(
            "In 2022, he learned to prepare Canadian tax returns alongside Christopher J. Hover. In 2023, Mustefa founded WadoTax in his home office. A year later, we opened our first office at 2009 Danforth Avenue.",
          )}
        </p>
        <p>
          {copy(
            "By 2025, more than 500 clients had trusted us with their taxes, including rideshare and delivery drivers tracking mileage, receipts and deadlines. We walk clients through their returns so they understand what we filed and what happens next.",
          )}
        </p>
        <p>
          {copy(
            "In 2026, we moved two doors down to 2017 Danforth Avenue, 3rd Floor, Suite 300, Toronto.",
          )}
        </p>
      </details>
    </div>
  );
}

function Approach() {
  const copy = useCopy();

  return (
    <div className={styles.wrap}>
      <h2>{copy("What it’s like to work with us")}</h2>
      <ol className={styles.steps}>
        <li>
          <ApproachArt step={1} />
          <b>{copy("Step 01")}</b>
          <h3>{copy("We start by listening.")}</h3>
          <p>
            {copy(
              "A new job, a move or a first year driving for Uber can change what you need to file. We ask what changed and explain the fee before we begin.",
            )}
          </p>
        </li>
        <li>
          <ApproachArt step={2} />
          <b>{copy("Step 02")}</b>
          <h3>{copy("We check the details.")}</h3>
          <p>
            {copy(
              "We help you gather the right documents, check your slips and receipts, and flag missing information before we prepare your return.",
            )}
          </p>
        </li>
        <li>
          <ApproachArt step={3} />
          <b>{copy("Step 03")}</b>
          <h3>{copy("We review it together.")}</h3>
          <p>
            {copy(
              "We explain your refund or balance owing, answer your questions and ask for your approval before filing. You’ll know what to keep and what comes next.",
            )}
          </p>
        </li>
      </ol>
    </div>
  );
}
