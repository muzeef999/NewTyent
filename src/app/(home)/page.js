import WhatsInside from "./(main_home_content)/WhatsInside";
import Why_People_choose_Tyent_Water from "./(main_home_content)/Why_People_choose_Tyent_Water";
import RealScience from "./(main_home_content)/RealScience";
import HumanRight from "./(main_home_content)/HumanRight";
import Smarter_Upgrade from "./(main_home_content)/Smarter_Upgrade";
import Explore from "./(main_home_content)/Explore";
import Slider from "./compoents/Slider";
import { DeferredProductCarousel, DeferredClientLogos, DeferredVideo, DeferredTyentvsKAngan, DeferredTrustedbyExperts, DeferredNeedhelp, DeferredTyentFaqSection } from "./(main_home_content)/DeferredCarousels";
import Shop_by_category from "./(main_home_content)/Shop_by_category";

import Certifications from "./compoents/Certifications";

export const metadata = {
  title: "Tyent Water Ionizer - Best Alkaline Water Machine in India",
  description:
    "Explore Tyent water ionizers in India. Japanese technology, hydrogen-rich alkaline water. Find your model today.",
};

const Home = () => {
  return (
    <div className="tyent-homepage" style={{ width: "100%", overflow: "hidden", position: "relative" }}>
      <h1 className="visually-hidden">
        Tyent – Best Alkaline Water Ionizer Machine in India | Hydrogen-Rich Water Purifier
      </h1>
      <Slider />

      <div className="section-spacing">
        <Shop_by_category />
      </div>

      <div className="section-spacing">
        <Explore />
      </div>

      <div className="section-spacing">
        <WhatsInside />
      </div>

      <div className="section-spacing">
        <DeferredProductCarousel />
      </div>

      <div className="section-spacing">
        <Smarter_Upgrade />
      </div>

      <div className="section-spacing">
        <h2 className="fw-bold subtitle-tight" style={{textAlign: "center"}}>
            Technical excellence with global availability
          </h2>
        <DeferredVideo />
      </div>

      <div className="section-spacing">
        <DeferredTyentvsKAngan />
      </div>

      <div className="section-spacing">
        <HumanRight />
      </div>

      <div className="section-spacing">
        <RealScience />
      </div>

      <div className="section-spacing">
        <Why_People_choose_Tyent_Water />
      </div>

      <div className="">
        <DeferredTrustedbyExperts />
      </div>

      <div className="section-spacing">
        <Certifications />
      </div>

      <div className="section-spacing">
        <DeferredNeedhelp />
      </div>

      <div className="section-spacing">
        <h2 className="fw-bold subtitle-tight" style={{textAlign: "center"}}>Our Valued Clients</h2>
        <br />
        <DeferredClientLogos />
      </div>
      <div className="section-spacing">
        <DeferredTyentFaqSection />
      </div>

      {/* SEO Content Section — server-rendered for crawlers */}
      <section className="section-spacing" style={{ padding: "40px 20px", maxWidth: "1200px", margin: "0 auto" }}>
        <h2 className="fw-bold" style={{ color: "#291495", fontSize: "clamp(20px, 3vw, 28px)", marginBottom: "16px", textAlign: "center" }}>
          Why Tyent Is India&#39;s Most Trusted Water Ionizer Brand
        </h2>
        <div style={{ color: "#444", fontSize: "15px", lineHeight: "1.8" }}>
          <p>
            Tyent water ionizers bring over 40 years of Japanese electrolysis technology to Indian homes. Every Tyent machine uses 99.9% pure platinum-coated solid hybrid mesh plates, manufactured by Permelac, Japan, to deliver hydrogen-rich alkaline water with superior ORP levels, stable pH from 2.5 to 11.5, and 7 distinct water types for drinking, cooking, cleaning and beauty use.
          </p>
          <p>
            Trusted in 123+ countries, Tyent is certified by NSF, EPA, ANSI, KFDA, ISO, CE and GMP. The patented SMPS PLUS power supply ensures consistent ionization at every flow rate, producing molecular hydrogen concentrations that surpass conventional water ionizers. Tyent India offers the NMP countertop series (NMP-5, NMP-7, NMP-9, NMP-11) and the UCE under-counter series (UCE-9 Plus, UCE-11 Plus, UCE-13 Plus), along with the advanced H2-Hybrid hydrogen water generator.
          </p>
          <p>
            Unlike RO purifiers that strip essential minerals and leave water acidic, Tyent retains beneficial calcium, magnesium and potassium while producing antioxidant-rich, hydrogen-rich alkaline water. The ultra-fine 0.01 micron dual-stage filtration system removes over 200 contaminants including heavy metals, chlorine, fluoride, pharmaceutical residues, nano-viruses and nano-plastics, without using chemicals, salts or artificial enhancers.
          </p>
          <p>
            Tyent water ionizers come with a 3-year ionizer warranty plus a 15-year plate warranty, the longest plate warranty in the industry. Every purchase includes free professional installation, pan-India delivery and dedicated after-sales service from Medilight Healthcare, Tyent&#39;s authorised partner in India since 2016. Book a free home demo today to experience all 7 types of Tyent water in your own kitchen.
          </p>
        </div>
      </section>
    </div>
  );
};
export default Home;
