import Hero from "../sections/Hero";
import Services from "../sections/Services";
import About from "../sections/About";
import Portfolio from "../sections/Portfolio";
import Guarantees from "../sections/Guarantees";
import Contact from "../sections/Contact";
import Zone from "../sections/Zone";
import Faq from "../sections/Faq";
import Testimonials from "../sections/Testimonials";
import Hours from "../sections/Hours";
import Pricing from "../sections/Pricing";
import Demos from "../sections/Demos";
import Steps from "../sections/Steps";
import Offer from "../sections/Offer";

// Correspondance entre les `id` de `sections` (config) et les composants
export const sectionComponents = {
  hero: Hero,
  about: About,
  services: Services,
  pricing: Pricing,
  portfolio: Portfolio,
  guarantees: Guarantees,
  testimonials: Testimonials,
  hours: Hours,
  zone: Zone,
  faq: Faq,
  contact: Contact,
  demos: Demos,
  steps: Steps,
  offer: Offer,
};
