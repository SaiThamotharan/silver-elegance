import { useParams, Link } from "react-router-dom";
import { useState } from "react";
import { Layout } from "@/components/layout/Layout";
import { useProduct } from "@/hooks/useProducts";
import { resolveImage } from "@/lib/productImages";
import { finalPrice, formatPrice } from "@/lib/format";
import { Button } from "@/components/ui/button";
import { useCart } from "@/contexts/CartContext";
import { useWishlist } from "@/hooks/useWishlist";
import { Heart, Minus, Plus, ChevronLeft, Truck, Shield, RefreshCw } from "lucide-react";

const ProductDetails = () => {
  const { slug = "" } = useParams();
  const { data: product, isLoading, error } = useProduct(slug);
  const { add } = useCart();
  const { ids, toggle } = useWishlist();
  const [qty, setQty] = useState(1);

  if (isLoading) return <Layout><p className="container-lux py-32 text-center text-muted-foreground">Loading...</p></Layout>;
  if (error) return <Layout><p className="container-lux py-32 text-center text-red-500">Error loading product details. Please try again.</p></Layout>;
  if (!product) return <Layout><p className="container-lux py-32 text-center">Product not found.</p></Layout>;

  const final = finalPrice(Number(product.price), product.discount_percent);
  const inWishlist = ids.has(product.id);

  return (
    <Layout>
      <section className="container-lux py-12">
        <Link to="/shop" className="inline-flex items-center text-xs uppercase tracking-[0.2em] text-muted-foreground hover:text-primary mb-8">
          <ChevronLeft className="h-4 w-4 mr-1" /> Back to shop
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
          <div className="relative aspect-square overflow-hidden bg-onyx-soft rounded-sm border-hairline">
            <img
              src={resolveImage(product.image_url)}
              alt={product.name}
              width={1200}
              height={1200}
              className="w-full h-full object-cover"
            />
            {product.discount_percent > 0 && (
              <span className="absolute top-4 left-4 bg-primary text-primary-foreground text-xs font-semibold uppercase tracking-wider px-3 py-1.5">
                -{product.discount_percent}% Off
              </span>
            )}
          </div>

          <div className="flex flex-col">
            <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground mb-3">{product.category}</p>
            <h1 className="font-serif text-4xl md:text-5xl text-silver mb-6">{product.name}</h1>

            <div className="flex items-baseline gap-3 mb-8">
              <span className="text-3xl font-medium">{formatPrice(final)}</span>
              {product.discount_percent > 0 && (
                <span className="text-base text-muted-foreground line-through">{formatPrice(Number(product.price))}</span>
              )}
            </div>

            <p className="text-muted-foreground leading-relaxed mb-8">{product.description}</p>

            <div className="flex items-center gap-6 mb-8">
              <div className="flex items-center border-hairline">
                <button onClick={() => setQty(Math.max(1, qty - 1))} className="p-3 hover:bg-secondary" aria-label="Decrease"><Minus className="h-3 w-3" /></button>
                <span className="px-6 text-sm w-12 text-center">{qty}</span>
                <button onClick={() => setQty(qty + 1)} className="p-3 hover:bg-secondary" aria-label="Increase"><Plus className="h-3 w-3" /></button>
              </div>
              <span className="text-xs text-muted-foreground">{product.stock} in stock</span>
            </div>

            <div className="flex gap-3 mb-10">
              <Button
                size="lg"
                className="flex-1 bg-primary text-primary-foreground hover:bg-silver-100 uppercase tracking-[0.2em] text-xs"
                onClick={() => add({
                  id: product.id, name: product.name, price: final,
                  image_url: product.image_url, slug: product.slug,
                }, qty)}
              >
                Add to Cart
              </Button>
              <Button size="lg" variant="outline" onClick={() => toggle(product.id)} aria-label="Wishlist" className="border-silver-700">
                <Heart className={`h-5 w-5 ${inWishlist ? "fill-primary text-primary" : ""}`} />
              </Button>
            </div>

            <div className="space-y-3 pt-8 border-t border-border text-sm">
              {[
                { icon: Truck, t: "Free shipping on orders over $150" },
                { icon: Shield, t: "Lifetime warranty included" },
                { icon: RefreshCw, t: "30-day returns" },
              ].map((f) => (
                <div key={f.t} className="flex items-center gap-3 text-muted-foreground">
                  <f.icon className="h-4 w-4 text-silver-300" /> {f.t}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default ProductDetails;
