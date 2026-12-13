import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Mail, Phone, MessageCircle } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

// Número en formato internacional SIN "+" ni espacios
const whatsappNumber = "51931205945";

const whatsappMessageEN =
  "Hi! I'm interested in your healing therapies. Could you share available schedules and how to book? Thank you!";

const whatsappLink = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
  whatsappMessageEN
)}`;

const therapyOptions = [
  "Non-Touch Spinal Alignment",
  "Guided Deep Relaxation",
  "Acupuncture",
  "Cupping Therapy",
  "Moxibustion",
  "Dowsing",
  "Bioenergetic Balance",
  "Osteopathy",
  "Inca Chiropractic",
  "Conscious Nutrition",
  "Crystal Therapy",
  "Family Constellations",
  "General Inquiry",
];

const modalityOptions = ["In-Person", "At a Distance", "Either / Not sure yet"];

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    therapy: "Non-Touch Spinal Alignment",
    modality: "In-Person",
    message: "",
  });
  const { toast } = useToast();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const lines = [
      `Hi ABXOLUTU! My name is ${formData.name.trim()}.`,
      `I'm interested in: ${formData.therapy}`,
      `Preferred modality: ${formData.modality}`,
    ];

    if (formData.message.trim()) {
      lines.push(`Message: ${formData.message.trim()}`);
    }

    const url = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
      lines.join("\n")
    )}`;

    window.open(url, "_blank", "noopener,noreferrer");

    toast({
      title: "Opening WhatsApp",
      description: "Your message is ready to send via WhatsApp.",
    });

    setFormData({
      name: "",
      therapy: "Non-Touch Spinal Alignment",
      modality: "In-Person",
      message: "",
    });
  };

  const handleInputChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  return (
    <section id="contact" className="py-20 bg-gradient-to-b from-muted/30 to-sage/20">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-light text-foreground mb-6">
            Ready to Begin Your Healing Journey?
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Let’s connect and find the right path for you
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 max-w-5xl mx-auto">
          {/* Contact Info */}
          <div className="space-y-8">
            <Card className="bg-card/50 backdrop-blur-sm border-sage/20">
              <CardHeader className="text-center">
                <div className="mx-auto mb-4 p-3 rounded-full bg-primary/10">
                  <Mail className="w-6 h-6 text-primary" />
                </div>
                <CardTitle className="text-lg font-medium">Email</CardTitle>
              </CardHeader>
              <CardContent className="text-center">
                <a
                  href="mailto:contact@abxolutu.com"
                  className="text-primary hover:text-primary/80 transition-colors"
                >
                  contact@abxolutu.com
                </a>
              </CardContent>
            </Card>

            <Card className="bg-card/50 backdrop-blur-sm border-sage/20">
              <CardHeader className="text-center">
                <div className="mx-auto mb-4 p-3 rounded-full bg-primary/10">
                  <Phone className="w-6 h-6 text-primary" />
                </div>
                <CardTitle className="text-lg font-medium">WhatsApp / Phone</CardTitle>
              </CardHeader>
              <CardContent className="text-center">
                <a
                  href={whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary hover:text-primary/80 transition-colors"
                  aria-label="Contact via WhatsApp"
                >
                  +51 931 205 945
                </a>
              </CardContent>
            </Card>
          </div>

          {/* WhatsApp Booking Form */}
          <Card className="bg-card/70 backdrop-blur-sm border-sage/20">
            <CardHeader>
              <CardTitle className="text-2xl font-light text-center">
                Book via WhatsApp
              </CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="space-y-2">
                  <Label htmlFor="name">Name</Label>
                  <Input
                    id="name"
                    name="name"
                    placeholder="Your name"
                    value={formData.name}
                    onChange={handleInputChange}
                    required
                    className="bg-background/50 border-sage/30 focus:border-primary"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="therapy">Therapy of Interest</Label>
                  <select
                    id="therapy"
                    name="therapy"
                    value={formData.therapy}
                    onChange={handleInputChange}
                    className="flex h-10 w-full rounded-md border border-sage/30 bg-background/50 px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus:border-primary"
                  >
                    {therapyOptions.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="modality">Session Modality</Label>
                  <select
                    id="modality"
                    name="modality"
                    value={formData.modality}
                    onChange={handleInputChange}
                    className="flex h-10 w-full rounded-md border border-sage/30 bg-background/50 px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus:border-primary"
                  >
                    {modalityOptions.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="message">Message (optional)</Label>
                  <Textarea
                    id="message"
                    name="message"
                    rows={4}
                    placeholder="Tell us your preferred days/times or any questions..."
                    value={formData.message}
                    onChange={handleInputChange}
                    className="bg-background/50 border-sage/30 focus:border-primary resize-none"
                  />
                </div>

                <Button type="submit" variant="healing" size="lg" className="w-full gap-2">
                  <MessageCircle className="w-5 h-5" />
                  Send via WhatsApp
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default Contact;
