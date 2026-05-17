import { Link } from "react-router-dom";
import { Heart } from "lucide-react";
import { Product } from "@/hooks/useProducts";
import { resolveImage } from "@/lib/productImages";
import { finalPrice, formatPrice } from "@/lib/format";
import { Button } from "@/components/ui/button";
import { useCart } from "@/contexts/CartContext";
import { useWishlist } from "@/hooks/useWishlist";

export const ProductCard = ({ product }: { product: Product }) => {
  const { add } = useCart();
  const { ids, toggle } = useWishlist();
  const final = finalPrice(Number(product.price), product.discount_percent);
  const inWishlist = ids.has(product.id);

  return (
    <article className="luxe-card group">
      <Link to={`/product/${product.slug}`} className="block relative aspect-square overflow-hidden bg-onyx-soft">
        <img
          src={resolveImage(product.image_url)}
          alt={product.name}
          loading="lazy"
          width={800}
          height={800}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        {product.discount_percent > 0 && (
          <span className="absolute top-3 left-3 bg-primary text-primary-foreground text-[10px] font-semibold uppercase tracking-wider px-2 py-1">
            -{product.discount_percent}%
          </span>
        )}
        <button
          onClick={(e) => { e.preventDefault(); toggle(product.id); }}
          aria-label="Toggle wishlist"
          className="absolute top-3 right-3 p-2 rounded-full bg-background/70 backdrop-blur hover:bg-background transition-colors"
        >
          <Heart className={`h-4 w-4 ${inWishlist ? "fill-primary text-primary" : ""}`} />
        </button>
      </Link>

      <div className="p-5 space-y-3">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground mb-1">{product.category}</p>
            <Link to={`/product/${product.slug}`}>
              <h3 className="font-serif text-xl leading-tight hover:text-silver-300 transition-colors">{product.name}</h3>
            </Link>
          </div>
        </div>
        <div className="flex items-center justify-between">
          <div className="flex items-baseline gap-2">
            <span className="text-lg font-medium">{formatPrice(final)}</span>
            {product.discount_percent > 0 && (
              <span className="text-xs text-muted-foreground line-through">{formatPrice(Number(product.price))}</span>
            )}
          </div>
          <Button
            size="sm"
            variant="outline"
            className="border-silver-700 hover:border-silver-300 hover:bg-secondary"
            onClick={() => add({
              id: product.id, name: product.name, price: final,
              image_url: product.image_url, slug: product.slug,
            })}
          >
            Add
          </Button>
        </div>
      </div>
    </article>
  );
};
