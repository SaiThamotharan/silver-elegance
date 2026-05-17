import { Link } from "react-router-dom";
import { Layout } from "@/components/layout/Layout";
import { useCart } from "@/contexts/CartContext";
import { resolveImage } from "@/lib/productImages";
import { formatPrice } from "@/lib/format";
import { Button } from "@/components/ui/button";
import { Minus, Plus, X, ShoppingBag } from "lucide-react";
import { toast } from "sonner";

const Cart = () => {
  const { items, updateQty, remove, total, clear } = useCart();

  if (items.length === 0) {
    return (
      <Layout>
        <section className="container-lux py-32 text-center">
          <ShoppingBag className="h-12 w-12 mx-auto text-muted-foreground mb-6" />
          <h1 className="font-serif text-4xl text-silver mb-4">Your cart is empty</h1>
          <p className="text-muted-foreground mb-8">Discover pieces worth keeping.</p>
          <Link to="/shop">
            <Button className="bg-primary text-primary-foreground hover:bg-silver-100 uppercase tracking-[0.2em] text-xs px-8">
              Shop Collection
            </Button>
          </Link>
        </section>
      </Layout>
    );
  }

  return (
    <Layout>
      <section className="container-lux py-16">
        <h1 className="font-serif text-5xl text-silver mb-12">Shopping Bag</h1>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          <div className="lg:col-span-2 space-y-4">
            {items.map((item) => (
              <div key={item.id} className="flex gap-5 p-4 border-hairline bg-card">
                <Link to={`/product/${item.slug}`} className="w-28 h-28 flex-shrink-0 bg-onyx-soft overflow-hidden">
                  <img src={resolveImage(item.image_url)} alt={item.name} className="w-full h-full object-cover" loading="lazy" />
                </Link>
                <div className="flex-1 flex flex-col justify-between">
                  <div className="flex justify-between gap-2">
                    <Link to={`/product/${item.slug}`} className="font-serif text-xl hover:text-silver-300">{item.name}</Link>
                    <button onClick={() => remove(item.id)} aria-label="Remove" className="text-muted-foreground hover:text-destructive">
                      <X className="h-4 w-4" />
                    </button>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center border-hairline">
                      <button onClick={() => updateQty(item.id, item.quantity - 1)} className="p-2 hover:bg-secondary"><Minus className="h-3 w-3" /></button>
                      <span className="px-4 text-sm">{item.quantity}</span>
                      <button onClick={() => updateQty(item.id, item.quantity + 1)} className="p-2 hover:bg-secondary"><Plus className="h-3 w-3" /></button>
                    </div>
                    <span className="font-medium">{formatPrice(item.price * item.quantity)}</span>
                  </div>
                </div>
              </div>
            ))}
            <button onClick={clear} className="text-xs uppercase tracking-[0.2em] text-muted-foreground hover:text-destructive">
              Clear cart
            </button>
          </div>

          <aside className="border-hairline bg-card p-8 h-fit lg:sticky lg:top-28">
            <h2 className="font-serif text-2xl text-silver mb-6">Summary</h2>
            <div className="space-y-3 text-sm">
              <div className="flex justify-between text-muted-foreground"><span>Subtotal</span><span>{formatPrice(total)}</span></div>
              <div className="flex justify-between text-muted-foreground"><span>Shipping</span><span>{total >= 150 ? "Free" : formatPrice(15)}</span></div>
              <div className="border-t border-border pt-3 flex justify-between text-lg font-medium">
                <span>Total</span>
                <span>{formatPrice(total + (total >= 150 ? 0 : 15))}</span>
              </div>
            </div>
            <Button
              className="w-full mt-6 bg-primary text-primary-foreground hover:bg-silver-100 uppercase tracking-[0.2em] text-xs"
              size="lg"
              onClick={() => toast.success("Checkout coming soon — this is a demo store")}
            >
              Checkout
            </Button>
            <Link to="/shop" className="block text-center text-xs uppercase tracking-[0.2em] text-muted-foreground hover:text-primary mt-4">
              Continue shopping
            </Link>
          </aside>
        </div>
      </section>
    </Layout>
  );
};

export default Cart;
