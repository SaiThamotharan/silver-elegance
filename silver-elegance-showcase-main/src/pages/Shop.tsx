import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { Layout } from "@/components/layout/Layout";
import { ProductCard } from "@/components/ProductCard";
import { useProducts } from "@/hooks/useProducts";
import { Input } from "@/components/ui/input";
import { Search } from "lucide-react";

const CATS = ["All", "Rings", "Chains", "Earrings", "Bracelets", "Pendants"];

const Shop = () => {
  const [params, setParams] = useSearchParams();
  const initialCat = params.get("cat") ?? "All";
  const initialQ = params.get("q") ?? "";
  const [cat, setCat] = useState(initialCat);
  const [q, setQ] = useState(initialQ);

  useEffect(() => {
    const next = new URLSearchParams();
    if (cat !== "All") next.set("cat", cat);
    if (q) next.set("q", q);
    setParams(next, { replace: true });
  }, [cat, q, setParams]);

  const { data: products = [], isLoading, error } = useProducts({ category: cat, search: q });

  const heading = useMemo(() => cat === "All" ? "All Jewelry" : cat, [cat]);

  return (
    <Layout>
      <section className="container-lux py-16">
        <div className="text-center mb-12">
          <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground mb-3">Collection</p>
          <h1 className="font-serif text-5xl md:text-6xl text-silver">{heading}</h1>
        </div>

        <div className="flex flex-col md:flex-row gap-4 items-stretch md:items-center justify-between mb-10">
          <div className="flex flex-wrap gap-2">
            {CATS.map((c) => (
              <button
                key={c}
                onClick={() => setCat(c)}
                className={`px-4 py-2 text-xs uppercase tracking-[0.2em] border transition-all ${
                  cat === c
                    ? "border-silver-300 text-primary bg-secondary"
                    : "border-border text-muted-foreground hover:border-silver-700"
                }`}
              >
                {c}
              </button>
            ))}
          </div>
          <div className="relative md:w-72">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search..."
              className="pl-9 bg-secondary/50"
            />
          </div>
        </div>

        {isLoading ? (
          <p className="text-center text-muted-foreground py-20">Loading...</p>
        ) : error ? (
          <p className="text-center text-red-500 py-20">Error loading products. Please try again.</p>
        ) : products.length === 0 ? (
          <p className="text-center text-muted-foreground py-20">No pieces found.</p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {products.map((p) => <ProductCard key={p.id} product={p} />)}
          </div>
        )}
      </section>
    </Layout>
  );
};

export default Shop;
