import HeroSectionwithPixelBackground from "@/public/components/hero";
import Image from "next/image";
import My_Hero_All from "@/public/components/My_Hero_All";
import WhatsAppIcon from "../public/assets/WhatsAppIconLogo.png";
import SocialLinks from "@/components/SocialMedia";


export default function Home() {
  return (
    <div>
      {/* <HeroSectionwithPixelBackground/> */}

      <My_Hero_All />



      <a
        href="https://wa.me/94787531134?text=Hello%20Manuri%2C%20I%E2%80%99m%20interested%20in%20your%20design%20and%20development%20services.%20I%E2%80%99d%20love%20to%20connect%20and%20discuss%20a%20project."
        target="_blank"
        rel="noreferrer"
        className="fixed bottom-6 right-6 z-[9999] flex items-center justify-center rounded-full hover:scale-110 transition-transform duration-300"
        aria-label="Open WhatsApp chat"
      >
        <Image
          src={WhatsAppIcon}
          alt="WhatsApp"
          width={64}
          height={64}
        />
      </a>



    </div>
  );
}
