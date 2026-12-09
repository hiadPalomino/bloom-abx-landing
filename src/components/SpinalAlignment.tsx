import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  ShieldCheck,
  Award,
  Heart,
  Users,
  Brain,
  HeartHandshake,
  Moon,
  Leaf,
  Activity,
  Sparkles,
  Sun,
  Crosshair,
  Globe,
} from "lucide-react";

const pillars = [
  {
    icon: ShieldCheck,
    title: "Non-Invasive Technique",
    description:
      "Gentle energetic alignment without physical contact, chiropractic manipulation, cracking, or traditional vertebral adjustments.",
  },
  {
    icon: Award,
    title: "Real Results",
    description:
      "Helps overcome physical limitations and postural stress so your body can operate at its full natural capacity.",
  },
  {
    icon: Heart,
    title: "Personalized Care",
    description:
      "Each session is tailored to your physical, bodily, and emotional needs for lasting balance.",
  },
  {
    icon: Users,
    title: "For All Ages",
    description:
      "Safe, gentle, and respectful of the body—suitable for children, adults, and older adults alike.",
  },
];

const supportAreas = [
  {
    icon: Brain,
    title: "Stress & Emotional Tension",
    description: "Release accumulated mental pressure and daily stress.",
  },
  {
    icon: HeartHandshake,
    title: "Anxiety & Emotional Regulation",
    description: "Support inner calm, clarity, and emotional balance.",
  },
  {
    icon: Moon,
    title: "Rest, Sleep & Relaxation",
    description: "Encourage deeper, more restorative rest.",
  },
  {
    icon: Leaf,
    title: "Digestive Well-Being",
    description: "Promote systemic relaxation and digestive harmony.",
  },
  {
    icon: Activity,
    title: "Body & Postural Balance",
    description: "Restore natural alignment and ease postural strain.",
  },
  {
    icon: Sparkles,
    title: "Physical & Emotional Harmony",
    description: "Reconnect body and emotions in a balanced state.",
  },
  {
    icon: Sun,
    title: "Integral Well-Being & Vital Energy",
    description: "Cleanse, activate, and reconnect your natural vitality.",
  },
  {
    icon: Crosshair,
    title: "Focus & Performance",
    description: "Enhance mental clarity, concentration, and daily vitality.",
  },
];

const SpinalAlignment = () => {
  return (
    <section
      id="spinal-alignment"
      className="py-20 bg-gradient-to-b from-muted/30 via-background to-muted/30"
    >
      <div className="container mx-auto px-6">
        {/* Header */}
        <div className="text-center max-w-4xl mx-auto mb-16">
          <span className="inline-block px-4 py-1.5 mb-4 text-sm font-medium tracking-wider uppercase rounded-full bg-primary/10 text-primary">
            Featured Therapy · Cleanse · Activate · Reconnect
          </span>
          <h2 className="text-4xl md:text-5xl font-light text-foreground mb-6">
            Non-Touch Spinal Alignment
          </h2>
          <p className="text-xl text-primary font-light mb-4">
            Restore Your Balance. Transform Your Well-Being.
          </p>
          <p className="text-lg text-muted-foreground leading-relaxed">
            An integral approach to your physical, bodily, and emotional
            well-being. Redefine your posture and bring your body back to its
            natural alignment{" "}
            <span className="text-foreground font-medium">
              without physical contact, chiropractic manipulation, cracking, or
              traditional vertebral adjustments
            </span>
            .
          </p>
        </div>

        {/* Why Choose This Therapy - 4 Pillars */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {pillars.map((pillar, index) => {
            const IconComponent = pillar.icon;
            return (
              <Card
                key={index}
                className="bg-card/60 backdrop-blur-sm border-sage/20 hover:border-primary/30 hover:shadow-lg transition-all duration-300"
              >
                <CardContent className="pt-6 text-center">
                  <div className="mx-auto mb-4 w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                    <IconComponent className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="text-lg font-medium text-foreground mb-2">
                    {pillar.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {pillar.description}
                  </p>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Areas We Accompany You In */}
        <div className="max-w-5xl mx-auto mb-16">
          <h3 className="text-2xl md:text-3xl font-light text-center text-foreground mb-8">
            How We Accompany You
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {supportAreas.map((area, index) => {
              const IconComponent = area.icon;
              return (
                <div
                  key={index}
                  className="flex flex-col items-center text-center p-5 rounded-xl bg-card/50 border border-sage/20 hover:border-primary/30 transition-colors duration-300"
                >
                  <div className="mb-3 p-2.5 rounded-full bg-primary/10">
                    <IconComponent className="w-5 h-5 text-primary" />
                  </div>
                  <h4 className="text-sm font-medium text-foreground mb-1">
                    {area.title}
                  </h4>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    {area.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Modality & CTA Banner */}
        <div className="max-w-4xl mx-auto rounded-2xl bg-forest text-forest-foreground p-8 md:p-10 text-center shadow-xl">
          <div className="inline-flex items-center gap-2 text-sage text-sm font-medium uppercase tracking-wider mb-3">
            <Globe className="w-4 h-4" />
            <span>In-Person &amp; Distance Sessions Available</span>
          </div>
          <h3 className="text-2xl md:text-3xl font-light mb-3">
            Your Body Needs Balance Too
          </h3>
          <p className="text-forest-foreground/80 max-w-2xl mx-auto mb-6 font-light">
            We are here to accompany you on your path to equilibrium—whether
            in-person or remotely at a distance.
          </p>
          <Button
            asChild
            variant="healing"
            size="lg"
            className="rounded-full px-10"
          >
            <a href="#contact">Schedule Your Session</a>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default SpinalAlignment;
