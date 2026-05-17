import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";

import ringImg from "@/assets/product-ring.jpg";
import chainImg from "@/assets/product-chain.jpg";
import earringsImg from "@/assets/product-earrings.jpg";
import braceletImg from "@/assets/product-bracelet.jpg";
import ringStackImg from "@/assets/product-ring-stack.jpg";
import pendantImg from "@/assets/product-pendant.jpg";

export type Product = {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  price: number;
  discount_percent: number;
  image_url: string;
  category: string;
  stock: number;
  is_featured: boolean;
};

const MOCK_PRODUCTS: Product[] = [
  {
    id: "1",
    name: "Classic Silver Ring",
    slug: "classic-silver-ring",
    description: "A timeless sterling silver band for everyday elegance.",
    price: 45,
    discount_percent: 0,
    image_url: ringImg,
    category: "Rings",
    stock: 10,
    is_featured: true,
  },
  {
    id: "2",
    name: "Minimalist Chain",
    slug: "minimalist-chain",
    description: "Delicate silver chain, perfect for layering.",
    price: 65,
    discount_percent: 10,
    image_url: chainImg,
    category: "Chains",
    stock: 5,
    is_featured: true,
  },
  {
    id: "3",
    name: "Pearl Drop Earrings",
    slug: "pearl-drop-earrings",
    description: "Elegant freshwater pearls set in 925 sterling silver.",
    price: 85,
    discount_percent: 0,
    image_url: earringsImg,
    category: "Earrings",
    stock: 8,
    is_featured: true,
  },
  {
    id: "4",
    name: "Link Bracelet",
    slug: "link-bracelet",
    description: "Chunky silver link bracelet for a bold statement.",
    price: 110,
    discount_percent: 20,
    image_url: braceletImg,
    category: "Bracelets",
    stock: 12,
    is_featured: true,
  },
  {
    id: "5",
    name: "Engraved Signet Ring",
    slug: "engraved-signet-ring",
    description: "Classic signet ring with custom engraving options.",
    price: 95,
    discount_percent: 0,
    image_url: ringStackImg,
    category: "Rings",
    stock: 4,
    is_featured: false,
  },
  {
    id: "6",
    name: "Sapphire Pendant",
    slug: "sapphire-pendant",
    description: "Deep blue sapphire encased in a silver halo.",
    price: 150,
    discount_percent: 15,
    image_url: pendantImg,
    category: "Pendants",
    stock: 3,
    is_featured: true,
  },
  {
    id: "7",
    name: "Stud Earrings Set",
    slug: "stud-earrings-set",
    description: "Set of three minimal silver stud earrings.",
    price: 55,
    discount_percent: 0,
    image_url: earringsImg,
    category: "Earrings",
    stock: 15,
    is_featured: false,
  },
  {
    id: "8",
    name: "Twisted Silver Bangle",
    slug: "twisted-silver-bangle",
    description: "Elegant twisted bangle for a contemporary look.",
    price: 75,
    discount_percent: 0,
    image_url: braceletImg,
    category: "Bracelets",
    stock: 7,
    is_featured: false,
  }
];

export const useProducts = (opts?: { featured?: boolean; category?: string; search?: string }) => {
  return useQuery({
    queryKey: ["products", opts],
    queryFn: async () => {
      try {
        let q = supabase.from("products").select("*").order("created_at", { ascending: false });
        if (opts?.featured) q = q.eq("is_featured", true);
        if (opts?.category && opts.category !== "All") q = q.eq("category", opts.category);
        if (opts?.search) q = q.ilike("name", `%${opts.search}%`);
        const { data, error } = await q;
        if (error) throw error;
        return (data ?? []) as Product[];
      } catch (err) {
        console.warn("Supabase fetch failed, using mock data.", err);
        let results = [...MOCK_PRODUCTS];
        if (opts?.featured) results = results.filter(p => p.is_featured);
        if (opts?.category && opts.category !== "All") results = results.filter(p => p.category === opts.category);
        if (opts?.search) {
          const s = opts.search.toLowerCase();
          results = results.filter(p => p.name.toLowerCase().includes(s));
        }
        return results;
      }
    },
    retry: false,
  });
};

export const useProduct = (slug: string) => {
  return useQuery({
    queryKey: ["product", slug],
    queryFn: async () => {
      try {
        const { data, error } = await supabase.from("products").select("*").eq("slug", slug).maybeSingle();
        if (error) throw error;
        if (data) return data as Product;
        throw new Error("Not found");
      } catch (err) {
        console.warn("Supabase fetch failed, using mock data.", err);
        const p = MOCK_PRODUCTS.find((p) => p.slug === slug);
        return p || null;
      }
    },
    enabled: !!slug,
    retry: false,
  });
};
