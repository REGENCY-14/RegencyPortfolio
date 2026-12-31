import Link from "next/link";
import { ArrowOut } from "@/components/icons/ArrowOut";
import { CONTACT_EMAIL, SOCIAL_LINKS } from "@/data/footer";
export function FooterCta() {
  return (
    <footer id="contact">
      <a href={"mailto:" + CONTACT_EMAIL}>
        Let’s talk <ArrowOut />
      </a>
      <p>{CONTACT_EMAIL}</p>
      <div className="flex flex-wrap justify-center gap-6">
        {SOCIAL_LINKS.slice(0, 2).map((link) => (
          <a key={link.label} href={link.href}>
            {link.label} <ArrowOut />
          </a>
        ))}
        <Link href="/resume">Resume</Link>
        <a href="#top">Back to top ↑</a>
      </div>
    </footer>
  );
}
