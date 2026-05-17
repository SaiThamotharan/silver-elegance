import { useState } from "react";
import { Layout } from "@/components/layout/Layout";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Mail, Phone, MapPin } from "lucide-react";
import { toast } from "sonner";

const Contact = () => {
  const [submitting, setSubmitting] = useState(false);
  const submit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitting(true);
    setTimeout(() => {
      toast.success("Message sent — we'll be in touch shortly.");
      (e.target as HTMLFormElement).reset();
      setSubmitting(false);
    }, 600);
  };

  return (
    <Layout>
      <section className="container-lux py-24">
        <div className="text-center mb-16">
          <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground mb-3">Get in touch</p>
          <h1 className="font-serif text-5xl md:text-6xl text-silver">Contact</h1>
        </div>
        <div className="grid lg:grid-cols-2 gap-16 max-w-5xl mx-auto">
          <div className="space-y-6 text-sm">
            {[
              { icon: Mail, label: "Email", value: "hello@silverglow.com" },
              { icon: Phone, label: "Phone", value: "+1 (555) 555-5555" },
              { icon: MapPin, label: "Atelier", value: "12 Rue Saint-Honoré, Paris" },
            ].map((c) => (
              <div key={c.label} className="flex items-start gap-4 p-5 border-hairline bg-card">
                <c.icon className="h-5 w-5 text-silver-300 mt-0.5" />
                <div>
                  <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground mb-1">{c.label}</p>
                  <p>{c.value}</p>
                </div>
              </div>
            ))}
          </div>

          <form onSubmit={submit} className="space-y-5">
            <div>
              <Label htmlFor="name">Name</Label>
              <Input id="name" required className="mt-2 bg-secondary/50" />
            </div>
            <div>
              <Label htmlFor="email">Email</Label>
              <Input id="email" type="email" required className="mt-2 bg-secondary/50" />
            </div>
            <div>
              <Label htmlFor="msg">Message</Label>
              <Textarea id="msg" required rows={5} className="mt-2 bg-secondary/50" />
            </div>
            <Button type="submit" disabled={submitting} className="bg-primary text-primary-foreground hover:bg-silver-100 uppercase tracking-[0.2em] text-xs px-8">
              {submitting ? "Sending..." : "Send Message"}
            </Button>
          </form>
        </div>
      </section>
    </Layout>
  );
};
export default Contact;
