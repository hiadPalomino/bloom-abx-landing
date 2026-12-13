import { useState } from "react";
import { Leaf } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

type LegalModal = "privacy" | "terms" | null;

const Footer = () => {
  const [openModal, setOpenModal] = useState<LegalModal>(null);

  return (
    <footer className="bg-forest text-forest-foreground py-12">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-8">
          {/* Logo and Description */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <Leaf className="w-8 h-8 text-sage" />
              <span className="text-2xl font-light">ABXOLUTU</span>
            </div>
            <p className="text-forest-foreground/80 leading-relaxed max-w-md">
              A holistic healing sanctuary dedicated to integral well-being 
              through ancient wisdom and modern practices.
            </p>
          </div>
          
          {/* Navigation Links */}
          <div>
            <h3 className="font-medium mb-4 text-sage">Navigation</h3>
            <ul className="space-y-2 text-forest-foreground/80">
              <li>
                <a href="#about" className="hover:text-sage transition-colors">
                  About
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-sage transition-colors">
                  Services
                </a>
              </li>
              <li>
                <a href="#spinal-alignment" className="hover:text-sage transition-colors">
                  Spinal Alignment
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-sage transition-colors">
                  Contact
                </a>
              </li>
            </ul>
          </div>
          
          {/* Legal Links */}
          <div>
            <h3 className="font-medium mb-4 text-sage">Legal</h3>
            <ul className="space-y-2 text-forest-foreground/80">
              <li>
                <button
                  type="button"
                  onClick={() => setOpenModal("privacy")}
                  className="hover:text-sage transition-colors text-left"
                >
                  Privacy Policy
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => setOpenModal("terms")}
                  className="hover:text-sage transition-colors text-left"
                >
                  Terms of Service
                </button>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-forest-foreground/20 mt-8 pt-8 text-center">
          <p className="text-forest-foreground/60">
            © {new Date().getFullYear()} ABXOLUTU. All rights reserved.
          </p>
        </div>
      </div>

      {/* Privacy Policy Modal */}
      <Dialog
        open={openModal === "privacy"}
        onOpenChange={(open) => !open && setOpenModal(null)}
      >
        <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-2xl font-light">
              Privacy Policy
            </DialogTitle>
            <DialogDescription>
              Last updated: December 2026
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 text-sm text-muted-foreground leading-relaxed">
            <section>
              <h4 className="font-medium text-foreground mb-1">
                1. Who We Are
              </h4>
              <p>
                ABXOLUTU operates the website{" "}
                <span className="text-foreground">abxolutu.com</span>. For any
                privacy-related questions, you can reach us at{" "}
                <a
                  href="mailto:contact@abxolutu.com"
                  className="text-primary underline"
                >
                  contact@abxolutu.com
                </a>{" "}
                or via WhatsApp at +51 931 205 945.
              </p>
            </section>

            <section>
              <h4 className="font-medium text-foreground mb-1">
                2. Information We Collect
              </h4>
              <p>
                This website is informational and does not store your personal
                data on its own servers or databases. We only receive the
                information you voluntarily share when you contact us via
                WhatsApp or email—such as your name, phone number, email
                address, preferred therapy, session modality, and message.
              </p>
            </section>

            <section>
              <h4 className="font-medium text-foreground mb-1">
                3. How We Use Your Information
              </h4>
              <p>
                We use the information you provide solely to answer your
                inquiries, coordinate and schedule in-person or distance
                sessions, and provide client support. We do not sell, rent, or
                share your personal information with third parties for marketing
                purposes.
              </p>
            </section>

            <section>
              <h4 className="font-medium text-foreground mb-1">
                4. Third-Party Services &amp; Hosting
              </h4>
              <p>
                When you choose to message us via WhatsApp, your communication
                is subject to WhatsApp/Meta&apos;s privacy policy. This website
                is hosted on GitHub Pages, which may collect standard technical
                server logs (such as IP address and browser type) for security
                and reliability.
              </p>
            </section>

            <section>
              <h4 className="font-medium text-foreground mb-1">
                5. Cookies &amp; Tracking
              </h4>
              <p>
                We do not use advertising cookies or third-party tracking
                scripts on this website.
              </p>
            </section>

            <section>
              <h4 className="font-medium text-foreground mb-1">
                6. Your Rights
              </h4>
              <p>
                You may request access to, correction of, or deletion of any
                personal contact details you have shared with us at any time by
                writing to{" "}
                <a
                  href="mailto:contact@abxolutu.com"
                  className="text-primary underline"
                >
                  contact@abxolutu.com
                </a>
                .
              </p>
            </section>
          </div>
        </DialogContent>
      </Dialog>

      {/* Terms of Service Modal */}
      <Dialog
        open={openModal === "terms"}
        onOpenChange={(open) => !open && setOpenModal(null)}
      >
        <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-2xl font-light">
              Terms of Service
            </DialogTitle>
            <DialogDescription>
              Last updated: December 2026
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 text-sm text-muted-foreground leading-relaxed">
            <section>
              <h4 className="font-medium text-foreground mb-1">
                1. Holistic &amp; Wellness Disclaimer
              </h4>
              <p>
                All therapies and practices offered by ABXOLUTU—including
                Non-Touch Spinal Alignment, Guided Deep Relaxation, Acupuncture,
                Cupping Therapy,
                Moxibustion, Dowsing, Bioenergetic Balance, Osteopathy, Inca
                Chiropractic, Conscious Nutrition, Crystal Therapy, and Family
                Constellations—are complementary holistic wellness practices.
                They are{" "}
                <span className="text-foreground font-medium">
                  not a substitute for professional medical, psychiatric, or
                  psychological diagnosis, advice, or treatment
                </span>
                . Always consult a qualified healthcare professional regarding
                any medical condition, and never discontinue prescribed
                medication without your doctor&apos;s guidance. Individual
                experiences and results may vary.
              </p>
            </section>

            <section>
              <h4 className="font-medium text-foreground mb-1">
                2. Appointments, Rescheduling &amp; Cancellations
              </h4>
              <p>
                Both in-person and distance sessions are scheduled in advance
                via WhatsApp or email. If you need to reschedule or cancel an
                appointment, please notify us at least 24 hours in advance so we
                can accommodate other clients.
              </p>
            </section>

            <section>
              <h4 className="font-medium text-foreground mb-1">
                3. Minors
              </h4>
              <p>
                Sessions for individuals under 18 years of age require the
                consent and accompaniment of a parent or legal guardian.
              </p>
            </section>

            <section>
              <h4 className="font-medium text-foreground mb-1">
                4. Intellectual Property
              </h4>
              <p>
                The ABXOLUTU name, branding, text, and visual content on this
                website are the property of ABXOLUTU and may not be copied,
                reproduced, or used commercially without prior written
                permission.
              </p>
            </section>

            <section>
              <h4 className="font-medium text-foreground mb-1">
                5. Changes to These Terms
              </h4>
              <p>
                We may update these Terms of Service from time to time. Any
                updates will be posted on this website with a revised
                &ldquo;Last updated&rdquo; date. For questions, contact us at{" "}
                <a
                  href="mailto:contact@abxolutu.com"
                  className="text-primary underline"
                >
                  contact@abxolutu.com
                </a>
                .
              </p>
            </section>
          </div>
        </DialogContent>
      </Dialog>
    </footer>
  );
};

export default Footer;
