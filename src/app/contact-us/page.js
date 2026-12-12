import Link from "next/link";
import {
  ArrowUpRight,
  CalendarDays,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Clock3,
} from "lucide-react";
import { CONTACT } from "@/components/layout/footer/content";
import { BOOKING, WHATSAPP } from "@/components/sections/hero/content";
import PaperPlane from "@/components/ui/paper-plane";
import OfficeMap from "./OfficeMap";
import s from "./contact.module.css";

export const metadata = {
  title: "Contact us | Wado Tax Services",
  description:
    "Call, email or message WadoTax. Find our Toronto office on Danforth Avenue, view office hours or book a consultation.",
};

const channels = [
  [Phone, "Call us", CONTACT.phone, CONTACT.phoneHref],
  [Mail, "Email us", CONTACT.email, `mailto:${CONTACT.email}`],
  [MessageCircle, "WhatsApp", "Chat with our team", WHATSAPP],
];

const hours = [
  ["Monday", "10 am – 4 pm"],
  ["Tuesday & Thursday", "10 am – 6 pm"],
  ["Saturday", "1 pm – 6 pm"],
  ["Wednesday, Friday & Sunday", "Closed"],
];

export default function ContactPage() {
  return (
    <main className={s.page}>
      <section className={s.hero}>
        <div className={s.wrap}>
          <nav className={s.crumbs} aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">Contact us</span>
          </nav>
          <div className={s.grid}>
            <div>
              <h1>
                Contact <span>us</span>
              </h1>
              <p className={s.lead}>
                Have a tax question? Talk to our team in Toronto or book a call from anywhere in
                Canada.
              </p>
              <div className={s.links}>
                {channels.map(([Icon, label, value, href]) => (
                  <a href={href} key={label}>
                    <span className={s.icon}>
                      <Icon size={22} />
                    </span>
                    <span>
                      <small>{label}</small>
                      {value}
                    </span>
                    <ArrowUpRight size={19} />
                  </a>
                ))}
              </div>
              <a className={s.book} href={BOOKING}>
                <CalendarDays size={20} />
                Book a 30-minute call
              </a>
            </div>
            <PaperPlane to={CONTACT.email} />
          </div>
        </div>
      </section>
      <section className={s.visit} aria-labelledby="visit">
        <div className={s.wrap}>
          <div className={s.grid}>
            <OfficeMap>
              <iframe
                title="Wado Tax Services at 2017 Danforth Avenue, Toronto"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3042.0!2d-79.3141208!3d43.6850998!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89d4cd21d5fddf1d%3A0xb333bf515a38b2d2!2sWado%20Tax%20Services!5e0!3m2!1sen!2sca!4v1797033600000!5m2!1sen!2sca"
                loading="lazy"
                allowFullScreen
                referrerPolicy="strict-origin-when-cross-origin"
              />
            </OfficeMap>
            <div>
              <small>
                <MapPin size={17} />
                Toronto office
              </small>
              <h2 id="visit">Visit us on Danforth</h2>
              <address>
                {CONTACT.address} · 3rd floor
                <br />
                {CONTACT.addressNote} M4C 1J7
              </address>
              <a
                className={s.directions}
                href="https://www.google.com/maps/dir/?api=1&destination=Wado+Tax+Services+2017+Danforth+Ave+Toronto+ON+M4C+1J7"
              >
                Get directions in Google Maps <ArrowUpRight size={18} />
              </a>
            </div>
            <div>
              <small>
                <Clock3 size={17} />
                Office hours · Toronto time
              </small>
              <dl className={s.hours}>
                {hours.map(([day, time]) => (
                  <div key={day}>
                    <dt>{day}</dt>
                    <dd>{time}</dd>
                  </div>
                ))}
              </dl>
              <p>Holiday hours may vary. Call ahead to confirm your visit.</p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
