import { memo } from "react";
import SocialGithub from "../pages/icons/Github";
import TwitterX from "../pages/icons/Twitterx";
import Linkedin from "../pages/icons/Linkedin";
import Medium from "../pages/icons/Medium";
import Facebook from "../pages/icons/Facebook";

const SOCIALS = [
  {
    icon: "email",
    label: "Email",
    handle: "sameer@hashtagweb.com.np",
    href: "mailto:sameer@hashtagweb.com.np",
    cursor: "email",
  },
  {
    icon: "github",
    label: "GitHub",
    handle: "@sameer292",
    href: "https://github.com/Sameer292",
    cursor: "github",
  },
  {
    icon: "linkedin",
    label: "LinkedIn",
    handle: "/in/strangesam",
    href: "https://www.linkedin.com/in/strangesam/",
    cursor: "linkedin",
  },
  {
    icon: "x",
    label: "X (Twitter)",
    handle: "@itsstrange_sam",
    href: "https://x.com/itsstrange_sam",
    cursor: "twitter / x",
  },
  {
    icon: "facebook",
    label: "Facebook",
    handle: "@sameer8848",
    href: "https://www.facebook.com/sameer8848",
    cursor: "facebook",
  }

];


function Socials() {
  return (
    <>
      {" "}
      {SOCIALS.map((s) => (
        <a
          key={s.label}
          href={s.href}
          target={s.icon === "email" ? "_self" : "_blank"}
          rel="noopener noreferrer"
          data-cursor={s.cursor}
          className="flex items-center gap-2 py-0.5 xs:py-1 text-black/80 dark:text-white/80 hover:text-black dark:hover:text-white transition-colors group"
        >
          <SocialIconBox name={s.icon} />
        </a>
      ))}
    </>
  );
}

export default memo(Socials);

function SocialIconBox({ name }: { name: string }) {
  const cls =
    "w-5 h-5 xs:w-4 xs:h-4 mr-1 xs:mr-0 flex items-center justify-center shrink-0 text-black dark:text-white";
  if (name === "github") return <SocialGithub className={cls} />;
  if (name === "linkedin") return <Linkedin className={cls} />;
  if (name === "x") return <TwitterX className={cls} />;
  if (name === "medium") return <Medium className={cls} />;
  if (name === "facebook") return <Facebook className={cls} />;
  return (
    <svg
      className={cls}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect x="2" y="4" width="20" height="16" rx="2" />
      <path d="m2 7 10 7 10-7" />
    </svg>
  );
}