import AboutMediaOverlay from '@/components/sections/about/AboutMediaOverlay';
import ContactCta from '@/components/sections/contact/ContactCta';
import FaqSplitMedia from '@/components/sections/faq/FaqSplitMedia';
import FeaturesRevealCards from '@/components/sections/features/FeaturesRevealCards';
import FooterSimple from '@/components/sections/footer/FooterSimple';
import HeroSplit from '@/components/sections/hero/HeroSplit';
import MetricsSimpleCards from '@/components/sections/metrics/MetricsSimpleCards';
import NavbarCentered from '@/components/ui/NavbarCentered';
import TestimonialSplitCards from '@/components/sections/testimonial/TestimonialSplitCards';

export default function App() {
  return (
    <>
  <div id="nav" data-section="nav">
      <NavbarCentered
      logo="PawsHome"
      navItems={[
        {
          name: "Home",
          href: "#hero",
        },
        {
          name: "About",
          href: "#about",
        },
        {
          name: "Services",
          href: "#features",
        },
        {
          name: "Stories",
          href: "#testimonials",
        },
      ]}
      ctaButton={{
        text: "Adopt Now",
        href: "#contact",
      }}
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroSplit
      tag="Finding Forever Homes"
      title="Give a Second Chance to a Furry Friend"
      description="Our shelter is dedicated to providing love, care, and a safe transition for pets waiting for their forever families."
      primaryButton={{
        text: "View Available Pets",
        href: "#features",
      }}
      secondaryButton={{
        text: "How to Adopt",
        href: "#about",
      }}
      imageSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/default/no-image.jpg?id=w95y5x"
    />
  </div>

  <div id="about" data-section="about">
      <AboutMediaOverlay
      tag="Our Mission"
      title="More Than Just a Shelter"
      description="At PawsHome, we believe every animal deserves a loving life. We provide veterinary care, social training, and rehabilitation services to ensure every pet is ready for its permanent home."
      primaryButton={{
        text: "Volunteer With Us",
        href: "#contact",
      }}
      imageSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/default/no-image.jpg?id=5bd7sn"
    />
  </div>

  <div id="features" data-section="features">
      <FeaturesRevealCards
      tag="Our Services"
      title="Supporting Pets Through Care"
      description="We offer comprehensive support to ensure each animal is prepared to integrate seamlessly into a loving family home."
      items={[
        {
          title: "Comprehensive Veterinary Care",
          description: "Full wellness exams, vaccinations, and spay/neuter services for every pet.",
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/default/no-image.jpg?id=vk7zvi",
        },
        {
          title: "Enrichment and Play",
          description: "Structured daily playtime and social activities to keep pets happy.",
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/default/no-image.jpg?id=xwqfn6",
        },
        {
          title: "Socialization and Training",
          description: "Positive reinforcement techniques for well-behaved, confident animals.",
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/default/no-image.jpg?id=2adq0c",
        },
      ]}
    />
  </div>

  <div id="metrics" data-section="metrics">
      <MetricsSimpleCards
      tag="Our Impact"
      title="Helping Thousands Find Love"
      description="Your support creates tangible changes in the lives of shelter animals across our community."
      metrics={[
        {
          value: "1,200+",
          description: "Pets Adopted Annually",
        },
        {
          value: "300+",
          description: "Active Volunteers",
        },
        {
          value: "98%",
          description: "Successful Adoptions",
        },
      ]}
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialSplitCards
      tag="Heartwarming Stories"
      title="Happily Ever After"
      description="Read stories from families who found their perfect companions through our adoption program."
      testimonials={[
        {
          tag: "Success",
          title: "Best Decision Ever",
          quote: "Our rescue dog changed our lives, he's so happy and loving.",
          name: "Sarah Miller",
          date: "Oct 2023",
          avatarImageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/default/no-image.jpg?id=3azzj5",
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/default/no-image.jpg?id=fq4jor",
        },
        {
          tag: "Rescue",
          title: "So Grateful",
          quote: "The team at PawsHome made the adoption process seamless and supportive.",
          name: "James Chen",
          date: "Nov 2023",
          avatarImageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/default/no-image.jpg?id=baggb9",
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/default/no-image.jpg?id=fngzkw",
        },
        {
          tag: "Companion",
          title: "Perfect Match",
          quote: "We found our best friend here, she's brought so much joy home.",
          name: "Elena Rodriguez",
          date: "Dec 2023",
          avatarImageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/default/no-image.jpg?id=epbipo",
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/default/no-image.jpg?id=t1unzp",
        },
        {
          tag: "Happy",
          title: "A Great Shelter",
          quote: "Highly recommend PawsHome for anyone looking to adopt a pet.",
          name: "Marcus Kim",
          date: "Jan 2024",
          avatarImageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/default/no-image.jpg?id=zjvzam",
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/default/no-image.jpg?id=zqlvty",
        },
        {
          tag: "Adopted",
          title: "Full of Love",
          quote: "So thankful for the care and effort provided by this wonderful shelter.",
          name: "Chloe Bennett",
          date: "Feb 2024",
          avatarImageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/default/no-image.jpg?id=e40fry",
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/default/no-image.jpg?id=dyse9j",
        },
      ]}
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqSplitMedia
      tag="Common Questions"
      title="Learn How Adoption Works"
      description="Have questions about our process? We're here to guide you through adoption."
      items={[
        {
          question: "What is the adoption fee?",
          answer: "Adoption fees cover spay/neuter, microchipping, and initial health checks.",
        },
        {
          question: "Can I return a pet?",
          answer: "We offer a lifelong support guarantee for all our adopted pets.",
        },
        {
          question: "How long is the process?",
          answer: "The application process usually takes 2-3 days for approval.",
        },
      ]}
      imageSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/default/no-image.jpg?id=y6w97v"
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactCta
      tag="Join Us"
      text="Are you ready to welcome a new member to your family? Visit us today or sign up to get notified of new arrivals."
      primaryButton={{
        text: "Contact Us",
        href: "#contact",
      }}
      secondaryButton={{
        text: "Browse Gallery",
        href: "#hero",
      }}
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterSimple
      brand="PawsHome"
      columns={[
        {
          title: "Navigation",
          items: [
            {
              label: "Adopt",
              href: "#hero",
            },
            {
              label: "About",
              href: "#about",
            },
            {
              label: "Donate",
              href: "#",
            },
          ],
        },
        {
          title: "Legal",
          items: [
            {
              label: "Privacy",
              href: "#",
            },
            {
              label: "Terms",
              href: "#",
            },
          ],
        },
      ]}
      copyright="© 2024 PawsHome Shelter. All rights reserved."
      links={[
        {
          label: "Twitter",
          href: "#",
        },
        {
          label: "Instagram",
          href: "#",
        },
      ]}
    />
  </div>
    </>
  );
}
