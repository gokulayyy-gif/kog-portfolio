import { site, whatsappUrl } from "@/content/site";
import { BehanceIcon, GithubIcon, InstagramIcon, LinkedinIcon, MailIcon, WhatsappIcon } from "./Icons";

/** All contact/social links. Any link left empty in content/site.ts is hidden. */
export const socialLinks = [
  { label: "WhatsApp", href: whatsappUrl, Icon: WhatsappIcon },
  { label: "Email", href: `mailto:${site.contact.email}`, Icon: MailIcon },
  { label: "Behance", href: site.socials.behance, Icon: BehanceIcon },
  { label: "GitHub", href: site.socials.github, Icon: GithubIcon },
  { label: "LinkedIn", href: site.socials.linkedin, Icon: LinkedinIcon },
  { label: "Instagram", href: site.socials.instagram, Icon: InstagramIcon },
].filter((l) => l.href);

export function SocialLinks({ className = "" }: { className?: string }) {
  return (
    <ul className={`flex flex-wrap gap-2 ${className}`}>
      {socialLinks.map(({ label, href, Icon }) => (
        <li key={label}>
          <a
            href={href}
            target={href.startsWith("mailto:") ? undefined : "_blank"}
            rel="noopener noreferrer"
            aria-label={label}
            className="grid size-11 place-items-center rounded-full border border-line text-ink transition-colors duration-300 hover:border-accent hover:bg-accent hover:text-accent-ink"
          >
            <Icon />
          </a>
        </li>
      ))}
    </ul>
  );
}
