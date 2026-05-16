"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactSplitForm from '@/components/sections/contact/ContactSplitForm';
import FaqBase from '@/components/sections/faq/FaqBase';
import FeatureCardTwentySix from '@/components/sections/feature/FeatureCardTwentySix';
import FooterSimple from '@/components/sections/footer/FooterSimple';
import HeroBillboardScroll from '@/components/sections/hero/HeroBillboardScroll';
import MetricCardThree from '@/components/sections/metrics/MetricCardThree';
import NavbarStyleFullscreen from '@/components/navbar/NavbarStyleFullscreen/NavbarStyleFullscreen';
import SocialProofOne from '@/components/sections/socialProof/SocialProofOne';
import TestimonialCardTwelve from '@/components/sections/testimonial/TestimonialCardTwelve';
import TextSplitAbout from '@/components/sections/about/TextSplitAbout';
import { Award, TrendingUp, Users, Zap, Camera, Video, BarChart, Bot, Sparkles, Wand2 } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="directional-hover"
        defaultTextAnimation="reveal-blur"
        borderRadius="soft"
        contentWidth="medium"
        sizing="largeSmallSizeLargeTitles"
        background="blurBottom"
        cardStyle="inset"
        primaryButtonStyle="gradient"
        secondaryButtonStyle="layered"
        headingFontWeight="light"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarStyleFullscreen
      navItems={[
        { name: "Services", id: "#about" },
        { name: "Portfolio", id: "#features" },
        { name: "Testimonials", id: "#testimonials" },
        { name: "Contact", id: "#contact" },
      ]}
      brandName="UGC Creator Hub"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroBillboardScroll
      background={{ variant: "gradient-bars" }}
      title="Générateur de vidéos UGC IA illimité"
      description="Créez des vidéos UGC authentiques à volonté avec notre IA de pointe. Qualité professionnelle, résultats garantis et rapidité de production inégalée pour votre marque."
      buttons={[
        { text: "Essayer le générateur", href: "#contact" },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/man-developing-photos-darkroom-side-view_23-2149893870.jpg"
    />
  </div>

  <div id="about" data-section="about">
      <TextSplitAbout
      useInvertedBackground={false}
      title="La révolution de la création UGC"
      description={[
        "Oubliez les contraintes logistiques. Notre IA génère des concepts et des scripts UGC sur mesure, conçus pour engager votre audience et booster vos ventes.",        "Adaptez votre stratégie de contenu en temps réel grâce à notre solution de création illimitée."
      ]}
    />
  </div>

  <div id="features" data-section="features">
      <FeatureCardTwentySix
      textboxLayout="default"
      useInvertedBackground={true}
      features={[
        { title: "Génération IA Illimitée", description: "Produisez autant de vidéos que nécessaire sans friction.", buttonIcon: Bot },
        { title: "Scripts Optimisés", description: "Des hooks créés pour captiver dès la première seconde.", buttonIcon: Wand2 },
        { title: "Authenticité UGC", description: "Un rendu naturel qui semble fait par un vrai humain.", buttonIcon: Sparkles },
        { title: "Performance Analytique", description: "Mesurez l'impact et itérez instantanément.", buttonIcon: BarChart },
      ]}
      title="Technologie UGC"
      description="Une suite complète pour automatiser et scaler votre production vidéo."
    />
  </div>

  <div id="social-proof" data-section="social-proof">
      <SocialProofOne
      textboxLayout="split"
      useInvertedBackground={false}
      names={["InnovateLab", "GrowthCo", "StartupXYZ", "DigitalReach", "BrandFocus", "ScaleTech", "PrimeMarketing"]}
      title="Propulsé par la donnée"
      description="Collaborant avec des marques leaders pour transformer leur présence sur les réseaux."
    />
  </div>

  <div id="metrics" data-section="metrics">
      <MetricCardThree
      animationType="depth-3d"
      textboxLayout="split"
      useInvertedBackground={true}
      metrics={[
        { id: "m1", icon: Award, title: "Vidéos Créées", value: "5000+" },
        { id: "m2", icon: TrendingUp, title: "Gain Productivité", value: "80%" },
        { id: "m3", icon: Users, title: "Marques Satisfaites", value: "200+" },
      ]}
      title="Impact mesurable"
      description="Augmentez votre volume de production sans augmenter vos ressources."
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardTwelve
      useInvertedBackground={false}
      cardTag="Clients"
      testimonials={[
        { id: "1", name: "Sarah Johnson", imageSrc: "http://img.b2bpic.net/free-photo/close-up-successful-entrepreneur_1098-3855.jpg" },
        { id: "2", name: "Michael Chen", imageSrc: "http://img.b2bpic.net/free-photo/portrait-cute-smiling-boy-cafe_23-2148436234.jpg" },
        { id: "3", name: "Emily Rodriguez", imageSrc: "http://img.b2bpic.net/free-photo/young-man-sad-expression_1194-2827.jpg" },
        { id: "4", name: "David Kim", imageSrc: "http://img.b2bpic.net/free-photo/cheerful-woman-with-laptop-cafe-after-shopping_23-2147786876.jpg" },
        { id: "5", name: "Jessica Lee", imageSrc: "http://img.b2bpic.net/free-photo/modern-office-confident-woman-works-creatively-professionally-exuding-innovation_1258-296528.jpg" },
      ]}
      cardTitle="Témoignages"
      cardAnimation="slide-up"
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqBase
      textboxLayout="default"
      useInvertedBackground={true}
      faqs={[
        { id: "q1", title: "C'est vraiment illimité ?", content: "Absolument, générez autant de vidéos que votre stratégie l'exige." },
        { id: "q2", title: "Quelle qualité ?", content: "Qualité 4K avec optimisation spécifique pour Instagram et TikTok." },
        { id: "q3", title: "Besoin de compétences techniques ?", content: "Aucune, notre plateforme est conçue pour une utilisation intuitive." },
      ]}
      title="Questions Fréquentes"
      description="Tout savoir sur le générateur UGC IA."
      faqsAnimation="blur-reveal"
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactSplitForm
      useInvertedBackground={false}
      title="Prêt à scaler votre vidéo ?"
      description="Contactez-nous pour une démonstration personnalisée de l'outil."
      inputs={[
        { name: "name", type: "text", placeholder: "Votre Nom" },
        { name: "email", type: "email", placeholder: "Votre Email" },
      ]}
      textarea={{ name: "message", placeholder: "Votre projet..." }}
      imageSrc="http://img.b2bpic.net/free-photo/spacious-restaurant-with-wooden-details_1203-568.jpg"
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterSimple
      columns={[
        { title: "Solution", items: [{ label: "Fonctionnalités", href: "#features" }, { label: "Tarifs", href: "#contact" }] },
        { title: "Support", items: [{ label: "FAQ", href: "#faq" }, { label: "Contact", href: "#contact" }] },
      ]}
      bottomLeftText="© 2025 UGC IA Generator."
      bottomRightText="Tous droits réservés."
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
