
import Link from "next/link";
import {
    FaLinkedinIn,
    FaInstagram,
    FaFacebookF,
    FaGithub,
} from "react-icons/fa";

const socialLinks = [
    {
        name: "LinkedIn",
        icon: FaLinkedinIn,
        url: "https://www.linkedin.com/in/YOUR-USERNAME",
    },
    {
        name: "Instagram",
        icon: FaInstagram,
        url: "https://www.instagram.com/YOUR-USERNAME",
    },
    {
        name: "Facebook",
        icon: FaFacebookF,
        url: "https://www.facebook.com/YOUR-USERNAME",
    },
    {
        name: "GitHub",
        icon: FaGithub,
        url: "https://github.com/YOUR-USERNAME",
    },
];

export default function SocialLinks() {
    return (
        <div className="flex items-center gap-4">
            {socialLinks.map((social) => {
                const Icon = social.icon;

                return (
                    <Link
                        key={social.name}
                        href={social.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={social.name}
                        title={social.name}
                        className="group flex h-11 w-11 items-center justify-center
              rounded-full border border-white/15
              bg-white/5 text-white
              backdrop-blur-md
              transition-all duration-300
              hover:-translate-y-1
              hover:border-lime-300
              hover:bg-lime-300
              hover:text-[#02242E]"
                    >
                        <Icon size={19} />
                    </Link>
                );
            })}
        </div>
    );
}
