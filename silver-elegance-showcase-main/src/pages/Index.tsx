import { Link } from "react-router-dom";
import heroImg from "@/assets/hero.jpg";
import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { ProductCard } from "@/components/ProductCard";
import { useProducts } from "@/hooks/useProducts";
import { ArrowRight, Truck, Shield, Sparkles } from "lucide-react";

const categories = [
  { name: "Rings", desc: "Statement & stack" },
  { name: "Chains", desc: "Daily classics" },
  { name: "Earrings", desc: "Drops & studs" },
  { name: "Bracelets", desc: "Layered elegance" },
];

const Index = () => {
  const { data: featured = [], isLoading, error } = useProducts({ featured: true });

  return (
    <Layout>
      {/* HERO */}
      <section className="relative h-[88vh] min-h-[600px] overflow-hidden">
        <img
          src={heroImg}
          alt="Silver pendant necklace on dark silk"
          width={1920}
          height={1080}
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-hero" />
        <div className="relative h-full container-lux flex flex-col justify-end pb-24 md:pb-32 max-w-3xl">
          <p className="text-xs uppercase tracking-[0.4em] text-silver-300 mb-6 animate-fade-in">
            New Collection · Autumn 2026
          </p>
          <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl leading-[0.95] text-silver mb-8 animate-fade-up">
            Silver,<br />reimagined.
          </h1>
          <p className="text-base md:text-lg text-silver-300 max-w-xl mb-10 animate-fade-up" style={{ animationDelay: "0.15s" }}>
            Hand-finished sterling silver jewelry, designed in our atelier and crafted to last a lifetime.
          </p>
          <div className="flex flex-wrap gap-4 animate-fade-up" style={{ animationDelay: "0.3s" }}>
            <Link to="/shop">
              <Button size="lg" className="bg-primary text-primary-foreground hover:bg-silver-100 uppercase tracking-[0.2em] text-xs px-8">
                Shop Collection <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
            <Link to="/about">
              <Button size="lg" variant="outline" className="border-silver-300 text-silver-100 hover:bg-silver-100/10 uppercase tracking-[0.2em] text-xs px-8">
                Our Story
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* TRUST BAR */}
      <section className="border-y border-border py-8 bg-onyx-soft">
        <div className="container-lux grid grid-cols-1 md:grid-cols-3 gap-6 text-center md:text-left">
          {[
            { icon: Truck, title: "Free worldwide shipping", desc: "On orders over $150" },
            { icon: Shield, title: "Lifetime warranty", desc: "Crafted to endure" },
            { icon: Sparkles, title: "Ethically sourced", desc: "925 sterling silver" },
          ].map((f) => (
            <div key={f.title} className="flex items-center gap-4 justify-center md:justify-start">
              <f.icon className="h-6 w-6 text-silver-300" />
              <div>
                <p className="text-sm font-medium">{f.title}</p>
                <p className="text-xs text-muted-foreground">{f.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* FEATURED */}
      <section className="container-lux py-24">
        <div className="flex items-end justify-between mb-12">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground mb-3">Curated</p>
            <h2 className="font-serif text-4xl md:text-5xl text-silver">Featured Pieces</h2>
          </div>
          <Link to="/shop" className="hidden md:inline-flex items-center text-sm uppercase tracking-[0.2em] text-muted-foreground hover:text-primary">
            View all <ArrowRight className="ml-2 h-4 w-4" />
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {isLoading ? (
            <p className="col-span-full text-center text-muted-foreground py-20">Loading...</p>
          ) : error ? (
            <p className="col-span-full text-center text-red-500 py-20">Error loading featured pieces. Please try again.</p>
          ) : featured.length === 0 ? (
            <p className="col-span-full text-center text-muted-foreground py-20">No featured pieces found.</p>
          ) : (
            featured.slice(0, 8).map((p) => <ProductCard key={p.id} product={p} />)
          )}
        </div>
      </section>

      {/* OFFER BANNER */}
      <section className="container-lux">
        <div className="relative overflow-hidden rounded-sm border-hairline bg-gradient-onyx p-12 md:p-20 text-center">
          <div className="absolute inset-0 opacity-[0.03] bg-gradient-silver" />
          <p className="relative text-xs uppercase tracking-[0.4em] text-silver-300 mb-4">Limited Edition</p>
          <h2 className="relative font-serif text-4xl md:text-6xl text-silver mb-6">Up to 20% off</h2>
          <p className="relative text-muted-foreground max-w-xl mx-auto mb-8">
            Selected pieces from our seasonal capsule. Free engraving on all orders this week.
          </p>
          <Link to="/shop">
            <Button size="lg" className="bg-primary text-primary-foreground hover:bg-silver-100 uppercase tracking-[0.2em] text-xs px-10">
              Shop Sale
            </Button>
          </Link>
        </div>
      </section>

      {/* CATEGORIES */}
      <section className="container-lux py-24">
        <div className="text-center mb-14">
          <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground mb-3">Browse</p>
          <h2 className="font-serif text-4xl md:text-5xl text-silver">Shop by Category</h2>
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {categories.map((c) => (
            <Link
              key={c.name}
              to={`/shop?cat=${c.name}`}
              className="luxe-card flex flex-col items-center justify-center text-center aspect-[4/5] p-6"
            >
              <h3 className="font-serif text-3xl text-silver mb-2">{c.name}</h3>
              <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">{c.desc}</p>
              <ArrowRight className="mt-6 h-4 w-4 text-silver-500" />
            </Link>
          ))}
        </div>
      </section>
    </Layout>
  );
};

export default Index;
