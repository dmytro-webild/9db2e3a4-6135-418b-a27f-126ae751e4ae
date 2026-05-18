"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactSplitForm from '@/components/sections/contact/ContactSplitForm';
import FaqSplitText from '@/components/sections/faq/FaqSplitText';
import FeatureCardSix from '@/components/sections/feature/FeatureCardSix';
import FooterLogoReveal from '@/components/sections/footer/FooterLogoReveal';
import HeroLogoBillboard from '@/components/sections/hero/HeroLogoBillboard';
import MetricCardThree from '@/components/sections/metrics/MetricCardThree';
import NavbarLayoutFloatingOverlay from '@/components/navbar/NavbarLayoutFloatingOverlay/NavbarLayoutFloatingOverlay';
import SocialProofOne from '@/components/sections/socialProof/SocialProofOne';
import TestimonialAboutCard from '@/components/sections/about/TestimonialAboutCard';
import TestimonialCardSix from '@/components/sections/testimonial/TestimonialCardSix';
import { Briefcase, Clock, Smartphone, TrendingUp } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="bounce-effect"
        defaultTextAnimation="reveal-blur"
        borderRadius="soft"
        contentWidth="mediumSmall"
        sizing="largeSizeMediumTitles"
        background="circleGradient"
        cardStyle="inset"
        primaryButtonStyle="flat"
        secondaryButtonStyle="solid"
        headingFontWeight="light"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarLayoutFloatingOverlay
      navItems={[
        {
          name: "Hem",
          id: "#hero",
        },
        {
          name: "Om Oss",
          id: "#about",
        },
        {
          name: "Tjänster",
          id: "#features",
        },
        {
          name: "Kontakt",
          id: "#contact",
        },
      ]}
      brandName="Lindkvist Services"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroLogoBillboard
      background={{
        variant: "plain",
      }}
      logoText="Lindkvist Services"
      description="Vi skapar moderna hemsidor för lokala företag. Testa vår riskfria tjänst med en gratis demo innan du bestämmer dig."
      buttons={[
        {
          text: "Boka din demo",
          href: "#contact",
        },
        {
          text: "Läs mer",
          href: "#about",
        },
      ]}
      imageSrc="https://img.b2bpic.net/premium-photo/laptop-screen-solar-panel-business-strategy-empty-office-building-startup-company-workplace-financial-growth-computer-desk-pc-online-website-information-ui-data-internet_590464-157382.jpg?id=43063384"
      mediaAnimation="slide-up"
    />
  </div>

  <div id="about" data-section="about">
      <TestimonialAboutCard
      useInvertedBackground={true}
      tag="Webbyrå i Karlshamn"
      title="Vi hjälper lokala företag växa digitalt"
      description="Lindkvist Services specialiserar sig på att bygga skräddarsydda, snabba och säljande hemsidor för företag i Sverige. Med bas i Karlshamn förstår vi behoven hos lokala verksamheter."
      subdescription="Vår filosofi bygger på transparens och kvalitet. Därför erbjuder vi alltid en gratis demo – du ser resultatet innan du betalar."
      icon={Briefcase}
      imageSrc="https://img.b2bpic.net/free-photo/businessman-working-laptop_1098-21110.jpg?id=6766229"
      mediaAnimation="slide-up"
    />
  </div>

  <div id="features" data-section="features">
      <FeatureCardSix
      textboxLayout="split"
      useInvertedBackground={false}
      features={[
        {
          title: "Gratis demo",
          description: "Vi visar ett utkast på din nya hemsida helt gratis. Inga förpliktelser.",
          imageSrc: "https://img.b2bpic.net/premium-photo/business-team-working-with-new-startup-project-plan-discussion-information-financial-strategy-with-laptop-digital-tablet-modern-business-lounge_265022-76992.jpg?id=151418485",
        },
        {
          title: "Lokal förankring",
          description: "Baserade i Karlshamn, vi förstår den lokala marknaden.",
          imageSrc: "https://img.b2bpic.net/premium-photo/stockholm-old-town-city-skyline-cityscape-sweden_255553-3801.jpg?id=31322123",
        },
        {
          title: "Modern design",
          description: "Snabba och mobilvänliga hemsidor som konverterar besökare.",
          imageSrc: "https://img.b2bpic.net/premium-photo/big-data-analytics-visualization-technology-with-scientist-analyzing-information-business_488220-55727.jpg?id=34322050",
        },
      ]}
      title="Varför välja oss?"
      description="Vi gör resan till en modern webbnärvaro enkel och trygg."
    />
  </div>

  <div id="social-proof" data-section="social-proof">
      <SocialProofOne
      textboxLayout="default"
      useInvertedBackground={true}
      names={[
        "Lokalbutiken",
        "Serviceföretaget",
        "Karlshamns Bygg",
        "Restaurang Smak",
        "Bilverkstaden",
        "Konsultgruppen",
        "Eventmakarna",
      ]}
      title="Vi arbetar med lokala företag"
      description="Våra kunder sträcker sig över flera branscher i hela Sverige."
    />
  </div>

  <div id="metrics" data-section="metrics">
      <MetricCardThree
      animationType="slide-up"
      textboxLayout="split"
      useInvertedBackground={false}
      metrics={[
        {
          id: "m1",
          icon: TrendingUp,
          title: "Ökad trafik",
          value: "150%",
        },
        {
          id: "m2",
          icon: Smartphone,
          title: "Mobilvänlighet",
          value: "100%",
        },
        {
          id: "m3",
          icon: Clock,
          title: "Leveranstid",
          value: "1-3 dagar",
        },
      ]}
      title="Resultat som räknas"
      description="Vi hjälper företag att synas bättre och sälja mer."
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardSix
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      testimonials={[
        {
          id: "1",
          name: "Anna Svensson",
          handle: "Butiksägare",
          testimonial: "Fantastisk service och ett resultat som verkligen hjälpt min butik att synas.",
          imageSrc: "http://img.b2bpic.net/free-photo/happy-female-office-workers-thumbing-up-smiling-two-cheerful-professional-businesswomen-standing-together-posing-meeting-room-teamwork-business-success-cooperation-concept_74855-7378.jpg",
        },
        {
          id: "2",
          name: "Erik Larsson",
          handle: "Entreprenör",
          testimonial: "Demot var en gamechanger. Jag visste precis vad jag fick innan jag köpte.",
          imageSrc: "http://img.b2bpic.net/free-photo/happy-mature-businessman-showing-thumb-up_1262-3024.jpg",
        },
        {
          id: "3",
          name: "Maria Olsson",
          handle: "Restaurangchef",
          testimonial: "Snabba, proffsiga och lätta att kommunicera med. Rekommenderas varmt!",
          imageSrc: "http://img.b2bpic.net/free-photo/medium-shot-woman-paying-store_23-2149241399.jpg",
        },
        {
          id: "4",
          name: "Johan Karlsson",
          handle: "Byggmästare",
          testimonial: "Hemsidan fungerar felfritt på alla enheter, precis som lovat.",
          imageSrc: "http://img.b2bpic.net/free-photo/man-working-laptop_23-2148479519.jpg",
        },
        {
          id: "5",
          name: "Sara Nilsson",
          handle: "Konsult",
          testimonial: "Proffsigt bemötande och mycket hög kvalitet på designen.",
          imageSrc: "http://img.b2bpic.net/free-photo/african-american-doctor-shaking-hands-with-her-female-patient-while-meeting-clinic-focus-is-happy-woman_637285-1785.jpg",
        },
      ]}
      title="Vad våra kunder säger"
      description="Förtroende är grunden i allt vi gör."
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqSplitText
      useInvertedBackground={true}
      faqs={[
        {
          id: "f1",
          title: "Vad kostar det?",
          content: "Priset varierar beroende på projektets omfattning, men vi börjar alltid med ett gratis demo så att du vet vad du får.",
        },
        {
          id: "f2",
          title: "Vad ingår i demon?",
          content: "I demon ingår en visuell skiss av din hemsida, så att du ser design och struktur innan du bestämmer dig.",
        },
        {
          id: "f3",
          title: "Hur lång tid tar det?",
          content: "Vi levererar vanligtvis en fullständig publicerad hemsida inom 1-3 arbetsdagar efter full betalning.",
        },
      ]}
      sideTitle="Vanliga frågor"
      faqsAnimation="slide-up"
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactSplitForm
      useInvertedBackground={false}
      title="Boka din gratis demo"
      description="Kontakta oss idag för att komma igång med din nya hemsida. Inga förpliktelser – vi visar demot först."
      inputs={[
        {
          name: "name",
          type: "text",
          placeholder: "Ditt namn",
          required: true,
        },
        {
          name: "email",
          type: "email",
          placeholder: "Din e-post",
          required: true,
        },
        {
          name: "company",
          type: "text",
          placeholder: "Företagsnamn",
        },
      ]}
      textarea={{
        name: "message",
        placeholder: "Beskriv vad du vill ha hjälp med",
        rows: 4,
      }}
      imageSrc="https://img.b2bpic.net/free-photo/successful-business-peolple-handshaking-after-good-deal_1421-35.jpg?id=1211530"
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterLogoReveal
      logoText="Lindkvist Services"
      leftLink={{
        text: "Elvsbergsvägen 2D, Bv, 374 41 Karlshamn",
        href: "#",
      }}
      rightLink={{
        text: "0733-505137",
        href: "tel:0733505137",
      }}
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
