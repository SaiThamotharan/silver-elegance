import { Link } from "react-router-dom";
import { Instagram, Facebook, Twitter } from "lucide-react";
import logo from "@/assets/logo.jpg";

export const Footer = () => (
  <footer className="border-t border-border mt-24 bg-onyx-soft">
    <div className="container-lux py-16 grid grid-cols-1 md:grid-cols-4 gap-12">
      <div className="md:col-span-2">
        <div className="flex items-center gap-3 mb-4">
          <img src={logo} alt="Sri Swastikaa Silvers" className="h-14 w-14 object-contain" />
          <h3 className="font-serif text-3xl text-silver">Sri Swastikaa Silvers</h3>
        </div>
        <p className="text-muted-foreground max-w-md text-sm leading-relaxed">
          Handcrafted in pure silver. Designed for the moments that matter.
          Timeless pieces rooted in tradition, made with care.
        </p>
        <div className="flex gap-3 mt-6">
          <a href="#" className="p-2 border-hairline rounded-sm hover:border-silver-500 transition-colors" aria-label="Instagram"><Instagram className="h-4 w-4" /></a>
          <a href="#" className="p-2 border-hairline rounded-sm hover:border-silver-500 transition-colors" aria-label="Facebook"><Facebook className="h-4 w-4" /></a>
          <a href="#" className="p-2 border-hairline rounded-sm hover:border-silver-500 transition-colors" aria-label="Twitter"><Twitter className="h-4 w-4" /></a>
        </div>
      </div>

      <div>
        <h4 className="text-xs uppercase tracking-[0.2em] text-primary mb-4">Shop</h4>
        <ul className="space-y-2 text-sm text-muted-foreground">
          <li><Link to="/shop?cat=Rings" className="hover:text-primary">Rings</Link></li>
          <li><Link to="/shop?cat=Chains" className="hover:text-primary">Chains</Link></li>
          <li><Link to="/shop?cat=Earrings" className="hover:text-primary">Earrings</Link></li>
          <li><Link to="/shop?cat=Bracelets" className="hover:text-primary">Bracelets</Link></li>
        </ul>
      </div>

      <div>
        <h4 className="text-xs uppercase tracking-[0.2em] text-primary mb-4">Company</h4>
        <ul className="space-y-2 text-sm text-muted-foreground">
          <li><Link to="/about" className="hover:text-primary">About</Link></li>
          <li><Link to="/contact" className="hover:text-primary">Contact</Link></li>
          <li><a href="#" className="hover:text-primary">Shipping</a></li>
          <li><a href="#" className="hover:text-primary">Returns</a></li>
        </ul>
      </div>
    </div>
    <div className="border-t border-border">
      <div className="container-lux py-6 text-xs text-muted-foreground text-center">
        © {new Date().getFullYear()} Sri Swastikaa Silvers. All rights reserved.
      </div>
    </div>
  </footer>
);
