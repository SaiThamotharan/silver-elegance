import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Layout } from "@/components/layout/Layout";
import { ProductCard } from "@/components/ProductCard";
import { useAuth } from "@/contexts/AuthContext";
import { useWishlist } from "@/hooks/useWishlist";
import { supabase } from "@/integrations/supabase/client";
import { Product } from "@/hooks/useProducts";
import { Button } from "@/components/ui/button";
import { Heart } from "lucide-react";

const Wishlist = () => {
  const { user, loading: authLoading } = useAuth();
  const { ids } = useWishlist();
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (ids.size === 0) { setProducts([]); return; }
    setLoading(true);
    supabase.from("products").select("*").in("id", Array.from(ids)).then(({ data }) => {
      setProducts((data ?? []) as Product[]);
      setLoading(false);
    });
  }, [ids]);

  if (authLoading) return <Layout><p className="container-lux py-32 text-center text-muted-foreground">Loading...</p></Layout>;

  if (!user) {
    return (
      <Layout>
        <section className="container-lux py-32 text-center">
          <Heart className="h-12 w-12 mx-auto text-muted-foreground mb-6" />
          <h1 className="font-serif text-4xl text-silver mb-4">Your wishlist awaits</h1>
          <p className="text-muted-foreground mb-8">Sign in to save the pieces you love.</p>
          <Link to="/auth"><Button className="bg-primary text-primary-foreground hover:bg-silver-100 uppercase tracking-[0.2em] text-xs px-8">Sign In</Button></Link>
        </section>
      </Layout>
    );
  }

  return (
    <Layout>
      <section className="container-lux py-16">
        <h1 className="font-serif text-5xl text-silver mb-12">Wishlist</h1>
        {loading ? (
          <p className="text-muted-foreground">Loading...</p>
        ) : products.length === 0 ? (
          <p className="text-muted-foreground">Your wishlist is empty.</p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {products.map((p) => <ProductCard key={p.id} product={p} />)}
          </div>
        )}
      </section>
    </Layout>
  );
};

export default Wishlist;
