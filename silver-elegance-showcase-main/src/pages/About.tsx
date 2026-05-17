import { Layout } from "@/components/layout/Layout";

const About = () => (
  <Layout>
    <section className="container-lux py-24 max-w-3xl">
      <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground mb-4">Our Story</p>
      <h1 className="font-serif text-5xl md:text-6xl text-silver mb-10">Crafted with care, worn with intent.</h1>
      <div className="prose prose-invert text-muted-foreground space-y-6 leading-relaxed">
        <p>Sri Swastikaa Silvers began in a small atelier with a simple belief: that everyday jewelry deserves the same craftsmanship as the heirloom pieces in your grandmother's drawer.</p>
        <p>Every piece is made from 925 sterling silver, sourced through ethical suppliers and shaped by hand in our studio. We obsess over the details — the weight of a chain, the curve of a setting, the satin of a polished surface — because we believe that what you wear every day should feel like a quiet luxury.</p>
        <p>Today, we ship to over 40 countries. But we've never lost the spirit of that first atelier.</p>
      </div>
    </section>
  </Layout>
);
export default About;
