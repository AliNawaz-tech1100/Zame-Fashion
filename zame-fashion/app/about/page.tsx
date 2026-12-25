import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { ArrowRight, Gem, Heart, Sparkles, Users } from "lucide-react";

export const metadata = {
  title: "About ZAMÉ Fashion | Our Story & Philosophy",
  description: "Discover the story behind ZAMÉ Fashion — a Lahore-based kids' accessories store — hair clips, bows, headbands, socks and winter caps for little girls.",
};

const values = [
  {
    icon: Sparkles,
    title: "Style First",
    description: "We believe accessories should do more than complete an outfit — they should express who you are. Every piece is chosen to help you feel confident, beautiful, and uniquely yourself.",
  },
  {
    icon: Gem,
    title: "Quality Always",
    description: "We never compromise on quality. Each product is carefully inspected and tested to ensure it meets our standards for durability, finish, and overall excellence.",
  },
  {
    icon: Heart,
    title: "Made with Care",
    description: "From handmade crochet keychains to organza flower headbands, every item is chosen with care for little girls.",
  },
  {
    icon: Users,
    title: "Community Driven",
    description: "ZAMÉ Fashion exists for parents who love cute, quality pieces for their little girls. Your feedback and support shape everything we do.",
  },
];

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-cream">
      {/* Hero */}
      <section className="relative bg-charcoal overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-charcoal via-charcoal/90 to-transparent z-10" />
        <img src="https://cdn.sanity.io/images/95981i5a/production/de301f6b91046aba6421740e4636a1b8b45ce58c-1200x1200.jpg?w=800&q=80&fit=max" alt="About Zame Fashion" className="absolute inset-0 w-full h-full object-cover opacity-40" />
        <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 py-20 lg:py-32">
          <span className="font-body text-xs font-semibold tracking-widest uppercase text-gold mb-4 block">Our Story</span>
          <h1 className="font-display text-3xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight max-w-2xl mb-6">
            About ZAMÉ Fashion
          </h1>
          <p className="font-body text-lg text-white/70 max-w-xl leading-relaxed">
            Cute little things for little girls. Born in Lahore, made with love.
          </p>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
            <div className="relative">
              <div className="aspect-[4/5] rounded-card overflow-hidden shadow-card">
                <img src="https://cdn.sanity.io/images/95981i5a/production/bf749330a4bbd1d014eea8ff8a4cae3c97dc5092-1200x900.jpg?w=800&q=80&fit=max" alt="Zame Fashion Story" className="w-full h-full object-cover" />
              </div>
              <div className="absolute bottom-3 right-3 sm:-bottom-6 sm:-right-6 bg-gold text-white rounded-card p-6 shadow-hover">
                <p className="font-display text-4xl font-bold">2024</p>
                <p className="font-body text-sm">Founded in Lahore</p>
              </div>
            </div>
            <div>
              <span className="font-body text-xs font-semibold tracking-widest uppercase text-gold mb-3 block">How It Started</span>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold text-charcoal mb-6">Our Story</h2>
              <div className="space-y-4">
                <p className="font-body text-warm-gray leading-relaxed">
                  ZAMÉ Fashion was born from a simple belief: cute little accessories make little girls smile. Founded in Lahore, we curate hair clips, bows, headbands, crochet keychains, socks and winter caps for kids across Pakistan.
                </p>
                <p className="font-body text-warm-gray leading-relaxed">
                  What started as a passion project has grown into a small store for cute, quality kids&apos; accessories — with Cash on Delivery and delivery across Pakistan (Rs 250, free on orders of Rs 2,000 or more).
                </p>
                <p className="font-body text-warm-gray leading-relaxed">
                  Every piece is thoughtfully selected for its quality and design, and photographed in its real colours — from handmade crochet keychains to polka dot bows and cosy winter caps.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Philosophy */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-12">
            <span className="font-body text-xs font-semibold tracking-widest uppercase text-gold mb-3 block">What We Believe</span>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-charcoal mb-3">Our Philosophy</h2>
            <p className="font-body text-warm-gray max-w-2xl mx-auto">
              At ZAMÉ Fashion, we believe that style is not about following trends — it&apos;s about expressing who you are. Our philosophy is built on four core pillars.
            </p>
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            {values.map((value) => (
              <div key={value.title} className="bg-cream rounded-card p-8 hover:shadow-hover transition-shadow duration-300">
                <div className="w-12 h-12 rounded-full bg-gold/10 flex items-center justify-center mb-5 text-gold">
                  <value.icon className="w-6 h-6" />
                </div>
                <h3 className="font-display text-xl font-semibold text-charcoal mb-3">{value.title}</h3>
                <p className="font-body text-sm text-warm-gray leading-relaxed">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Quality & Craftsmanship */}
      <section className="py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
            <div className="order-2 lg:order-1">
              <span className="font-body text-xs font-semibold tracking-widest uppercase text-gold mb-3 block">The Details</span>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold text-charcoal mb-6">Quality & Craftsmanship</h2>
              <div className="space-y-4">
                <p className="font-body text-warm-gray leading-relaxed">
                  We work directly with trusted artisans and suppliers to bring you pieces that are both beautiful and built to last. Our commitment to quality means you can shop with confidence, knowing that every ZAMÉ Fashion piece has been chosen with care.
                </p>
                <p className="font-body text-warm-gray leading-relaxed">
                  From soft organza bows to fluffy winter caps, we check every product before dispatch so it reaches you just as pictured.
                </p>
                <p className="font-body text-warm-gray leading-relaxed">
                  We prioritise comfort and durability for kids — soft fabrics, gentle clips and cosy knits that little ones can wear all day.
                </p>
              </div>
            </div>
            <div className="order-1 lg:order-2 relative">
              <div className="aspect-square rounded-card overflow-hidden shadow-card">
                <img src="https://cdn.sanity.io/images/95981i5a/production/bf749330a4bbd1d014eea8ff8a4cae3c97dc5092-1200x900.jpg?w=800&q=80&fit=max" alt="Craftsmanship" className="w-full h-full object-cover" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 lg:py-24 bg-charcoal relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-gold/10 rounded-full blur-3xl" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 relative text-center">
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-white mb-4">
            Discover the Collection
          </h2>
          <p className="font-body text-white/60 max-w-md mx-auto mb-8">
            Explore cute hair accessories, socks and winter caps for kids.
          </p>
          <Link href="/shop/">
            <Button size="lg" className="bg-gold hover:bg-gold-dark text-white">
              Shop Now <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
