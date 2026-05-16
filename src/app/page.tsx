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
import { Award, TrendingUp, Users } from "lucide-react";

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
        {
          name: "Services",
          id: "#about",
        },
        {
          name: "Portfolio",
          id: "#features",
        },
        {
          name: "Testimonials",
          id: "#testimonials",
        },
        {
          name: "Contact",
          id: "#contact",
        },
      ]}
      brandName="UGC Creator Hub"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroBillboardScroll
      background={{
        variant: "gradient-bars",
      }}
      title="Create UGC Videos That Convert"
      description="Boost your brand presence with authentic, high-converting video content created by professional UGC creators. We deliver quality, speed, and results."
      buttons={[
        {
          text: "Start Project",
          href: "#contact",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/man-developing-photos-darkroom-side-view_23-2149893870.jpg"
    />
  </div>

  <div id="about" data-section="about">
      <TextSplitAbout
      useInvertedBackground={false}
      title="Authentic Content, Real Results"
      description={[
        "Our UGC creators craft visual stories that feel native to social platforms. We specialize in building trust between brands and communities through authentic video content.",
        "With deep understanding of trends and algorithm performance, we create assets designed to stop the scroll and drive measurable conversions.",
      ]}
    />
  </div>

  <div id="features" data-section="features">
      <FeatureCardTwentySix
      textboxLayout="default"
      useInvertedBackground={true}
      features={[
        {
          title: "Scripting & Ideation",
          description: "Custom hooks and narratives designed for engagement.",
          imageSrc: "http://img.b2bpic.net/free-photo/woman-taking-photos-her-business-with-kitchenware_23-2149060801.jpg",
          buttonIcon: "Zap",
        },
        {
          title: "Production & Filming",
          description: "Professional quality captures with mobile-first aesthetic.",
          imageSrc: "http://img.b2bpic.net/free-photo/old-woman-with-disability-holding-green-screen-digital-tablet-senior-person-sitting-wheelchair-using-blank-copy-space-with-isolated-chroma-key-mock-up-background-display_482257-39047.jpg",
          buttonIcon: "Camera",
        },
        {
          title: "Editing & Optimization",
          description: "Dynamic cuts optimized for platform algorithms.",
          imageSrc: "http://img.b2bpic.net/free-photo/worker-providing-live-chat-support-typing-keyboard-handling-clients-complaints-call-center-agent_482257-136069.jpg",
          buttonIcon: "Video",
        },
        {
          title: "Performance Strategy",
          description: "Iterative testing for consistent conversion growth.",
          imageSrc: "http://img.b2bpic.net/free-photo/still-life-cosmetics-with-lipstick_23-2149234344.jpg",
          buttonIcon: "BarChart",
        },
      ]}
      title="Our Creative Workflow"
      description="Comprehensive production pipeline to ensure high-impact results for your brand."
    />
  </div>

  <div id="social-proof" data-section="social-proof">
      <SocialProofOne
      textboxLayout="split"
      useInvertedBackground={false}
      names={[
        "InnovateLab",
        "GrowthCo",
        "StartupXYZ",
        "DigitalReach",
        "BrandFocus",
        "ScaleTech",
        "PrimeMarketing",
      ]}
      title="Trusted by Growing Brands"
      description="Collaborating with forward-thinking businesses to scale their social reach."
    />
  </div>

  <div id="metrics" data-section="metrics">
      <MetricCardThree
      animationType="depth-3d"
      textboxLayout="split"
      useInvertedBackground={true}
      metrics={[
        {
          id: "m1",
          icon: Award,
          title: "Projects Delivered",
          value: "500+",
        },
        {
          id: "m2",
          icon: TrendingUp,
          title: "Average ROAS",
          value: "4.2x",
        },
        {
          id: "m3",
          icon: Users,
          title: "Happy Brands",
          value: "85+",
        },
      ]}
      title="Proven Impact"
      description="Numbers speak for our performance-driven approach."
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardTwelve
      useInvertedBackground={false}
      testimonials={[
        {
          id: "1",
          name: "Sarah Johnson",
          imageSrc: "http://img.b2bpic.net/free-photo/close-up-successful-entrepreneur_1098-3855.jpg",
        },
        {
          id: "2",
          name: "Michael Chen",
          imageSrc: "http://img.b2bpic.net/free-photo/portrait-cute-smiling-boy-cafe_23-2148436234.jpg",
        },
        {
          id: "3",
          name: "Emily Rodriguez",
          imageSrc: "http://img.b2bpic.net/free-photo/young-man-sad-expression_1194-2827.jpg",
        },
        {
          id: "4",
          name: "David Kim",
          imageSrc: "http://img.b2bpic.net/free-photo/cheerful-woman-with-laptop-cafe-after-shopping_23-2147786876.jpg",
        },
        {
          id: "5",
          name: "Jessica Lee",
          imageSrc: "http://img.b2bpic.net/free-photo/modern-office-confident-woman-works-creatively-professionally-exuding-innovation_1258-296528.jpg",
        },
      ]}
      cardTitle="Client Stories"
      cardAnimation="slide-up"
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqBase
      textboxLayout="default"
      useInvertedBackground={true}
      faqs={[
        {
          id: "q1",
          title: "How long until delivery?",
          content: "Our typical turnaround is 3-5 business days after product arrival.",
        },
        {
          id: "q2",
          title: "Do I provide products?",
          content: "Yes, product shipping is required for authentic, hands-on video creation.",
        },
        {
          id: "q3",
          title: "Can you handle editing?",
          content: "We offer full-service production including professional editing and hook optimization.",
        },
      ]}
      title="Common Questions"
      description="Learn more about how we scale your content production."
      faqsAnimation="blur-reveal"
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactSplitForm
      useInvertedBackground={false}
      title="Ready to scale your content?"
      description="Send us your project details, and let's craft something amazing together."
      inputs={[
        {
          name: "name",
          type: "text",
          placeholder: "Your Name",
        },
        {
          name: "email",
          type: "email",
          placeholder: "Your Email",
        },
        {
          name: "brand",
          type: "text",
          placeholder: "Brand Name",
        },
      ]}
      textarea={{
        name: "message",
        placeholder: "Briefly describe your project...",
      }}
      imageSrc="http://img.b2bpic.net/free-photo/spacious-restaurant-with-wooden-details_1203-568.jpg"
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterSimple
      columns={[
        {
          title: "Company",
          items: [
            {
              label: "About",
              href: "#about",
            },
            {
              label: "Services",
              href: "#features",
            },
          ],
        },
        {
          title: "Support",
          items: [
            {
              label: "Contact",
              href: "#contact",
            },
            {
              label: "FAQ",
              href: "#faq",
            },
          ],
        },
      ]}
      bottomLeftText="© 2024 UGC Creator Hub."
      bottomRightText="All rights reserved."
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
