import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Layout } from "@/components/layout/Layout";
import { useAuth } from "@/contexts/AuthContext";
import { supabase } from "@/integrations/supabase/client";
import { Product } from "@/hooks/useProducts";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogFooter } from "@/components/ui/dialog";
import { Pencil, Trash2, Plus } from "lucide-react";
import { toast } from "sonner";
import { resolveImage } from "@/lib/productImages";
import { formatPrice } from "@/lib/format";

type Form = Partial<Product>;

const empty: Form = { name: "", slug: "", description: "", price: 0, discount_percent: 0, image_url: "/src/assets/product-ring.jpg", category: "Rings", stock: 10, is_featured: false };

const Admin = () => {
  const { user, isAdmin, loading } = useAuth();
  const navigate = useNavigate();
  const [items, setItems] = useState<Product[]>([]);
  const [editing, setEditing] = useState<Form | null>(null);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!loading && (!user || !isAdmin)) navigate("/", { replace: true });
  }, [user, isAdmin, loading, navigate]);

  const refresh = async () => {
    const { data } = await supabase.from("products").select("*").order("created_at", { ascending: false });
    setItems((data ?? []) as Product[]);
  };
  useEffect(() => { if (isAdmin) refresh(); }, [isAdmin]);

  const startNew = () => { setEditing({ ...empty }); setOpen(true); };
  const startEdit = (p: Product) => { setEditing(p); setOpen(true); };

  const save = async () => {
    if (!editing?.name || !editing.slug || !editing.category) return toast.error("Name, slug, and category are required");
    const payload = {
      name: editing.name,
      slug: editing.slug,
      description: editing.description ?? "",
      price: Number(editing.price ?? 0),
      discount_percent: Number(editing.discount_percent ?? 0),
      image_url: editing.image_url ?? "",
      category: editing.category,
      stock: Number(editing.stock ?? 0),
      is_featured: !!editing.is_featured,
    };
    if (editing.id) {
      const { error } = await supabase.from("products").update(payload).eq("id", editing.id);
      if (error) return toast.error(error.message);
      toast.success("Product updated");
    } else {
      const { error } = await supabase.from("products").insert(payload);
      if (error) return toast.error(error.message);
      toast.success("Product created");
    }
    setOpen(false); setEditing(null); refresh();
  };

  const del = async (id: string) => {
    if (!confirm("Delete this product?")) return;
    const { error } = await supabase.from("products").delete().eq("id", id);
    if (error) return toast.error(error.message);
    toast.success("Deleted"); refresh();
  };

  if (loading || !isAdmin) return <Layout><p className="container-lux py-32 text-center text-muted-foreground">Loading...</p></Layout>;

  return (
    <Layout>
      <section className="container-lux py-16">
        <div className="flex items-center justify-between mb-10">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground mb-2">Admin</p>
            <h1 className="font-serif text-5xl text-silver">Products</h1>
          </div>
          <Button onClick={startNew} className="bg-primary text-primary-foreground hover:bg-silver-100 uppercase tracking-[0.2em] text-xs">
            <Plus className="h-4 w-4 mr-2" /> New Product
          </Button>
        </div>

        <div className="border-hairline bg-card overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-secondary/50 text-xs uppercase tracking-wider text-muted-foreground">
              <tr>
                <th className="text-left p-4">Item</th>
                <th className="text-left p-4 hidden md:table-cell">Category</th>
                <th className="text-left p-4">Price</th>
                <th className="text-left p-4 hidden md:table-cell">Stock</th>
                <th className="text-right p-4">Actions</th>
              </tr>
            </thead>
            <tbody>
              {items.map((p) => (
                <tr key={p.id} className="border-t border-border">
                  <td className="p-4 flex items-center gap-3">
                    <img src={resolveImage(p.image_url)} alt={p.name} className="w-12 h-12 object-cover bg-onyx-soft" />
                    <div>
                      <p className="font-medium">{p.name}</p>
                      <p className="text-xs text-muted-foreground">{p.slug}</p>
                    </div>
                  </td>
                  <td className="p-4 hidden md:table-cell text-muted-foreground">{p.category}</td>
                  <td className="p-4">{formatPrice(Number(p.price))}</td>
                  <td className="p-4 hidden md:table-cell">{p.stock}</td>
                  <td className="p-4 text-right">
                    <Button variant="ghost" size="icon" onClick={() => startEdit(p)}><Pencil className="h-4 w-4" /></Button>
                    <Button variant="ghost" size="icon" onClick={() => del(p.id)}><Trash2 className="h-4 w-4" /></Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle className="font-serif text-2xl">{editing?.id ? "Edit Product" : "New Product"}</DialogTitle>
          </DialogHeader>
          {editing && (
            <div className="grid grid-cols-2 gap-4">
              <div className="col-span-2"><Label>Name</Label><Input className="mt-2" value={editing.name ?? ""} onChange={(e) => setEditing({ ...editing, name: e.target.value })} /></div>
              <div className="col-span-2"><Label>Slug</Label><Input className="mt-2" value={editing.slug ?? ""} onChange={(e) => setEditing({ ...editing, slug: e.target.value })} /></div>
              <div className="col-span-2"><Label>Description</Label><Textarea className="mt-2" value={editing.description ?? ""} onChange={(e) => setEditing({ ...editing, description: e.target.value })} /></div>
              <div><Label>Price</Label><Input type="number" step="0.01" className="mt-2" value={editing.price ?? 0} onChange={(e) => setEditing({ ...editing, price: Number(e.target.value) })} /></div>
              <div><Label>Discount %</Label><Input type="number" className="mt-2" value={editing.discount_percent ?? 0} onChange={(e) => setEditing({ ...editing, discount_percent: Number(e.target.value) })} /></div>
              <div><Label>Category</Label><Input className="mt-2" value={editing.category ?? ""} onChange={(e) => setEditing({ ...editing, category: e.target.value })} /></div>
              <div><Label>Stock</Label><Input type="number" className="mt-2" value={editing.stock ?? 0} onChange={(e) => setEditing({ ...editing, stock: Number(e.target.value) })} /></div>
              <div className="col-span-2"><Label>Image URL</Label><Input className="mt-2" value={editing.image_url ?? ""} onChange={(e) => setEditing({ ...editing, image_url: e.target.value })} /></div>
              <div className="col-span-2 flex items-center gap-2">
                <input id="feat" type="checkbox" checked={!!editing.is_featured} onChange={(e) => setEditing({ ...editing, is_featured: e.target.checked })} />
                <Label htmlFor="feat" className="cursor-pointer">Featured on homepage</Label>
              </div>
            </div>
          )}
          <DialogFooter>
            <Button variant="ghost" onClick={() => setOpen(false)}>Cancel</Button>
            <Button onClick={save} className="bg-primary text-primary-foreground hover:bg-silver-100">Save</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </Layout>
  );
};

export default Admin;
