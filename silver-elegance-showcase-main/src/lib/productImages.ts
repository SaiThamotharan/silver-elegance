// Maps product image_url stored in DB to the bundled asset import.
// This lets us use Vite's optimized assets while storing simple paths in DB.
import ring from "@/assets/product-ring.jpg";
import ringStack from "@/assets/product-ring-stack.jpg";
import chain from "@/assets/product-chain.jpg";
import earrings from "@/assets/product-earrings.jpg";
import bracelet from "@/assets/product-bracelet.jpg";
import pendant from "@/assets/product-pendant.jpg";

const map: Record<string, string> = {
  "/src/assets/product-ring.jpg": ring,
  "/src/assets/product-ring-stack.jpg": ringStack,
  "/src/assets/product-chain.jpg": chain,
  "/src/assets/product-earrings.jpg": earrings,
  "/src/assets/product-bracelet.jpg": bracelet,
  "/src/assets/product-pendant.jpg": pendant,
};

export function resolveImage(url: string): string {
  return map[url] ?? url;
}
