import { Phone, Mail } from "lucide-react";

export default function ContactUsPanel() {
  return (
    <div className="flex flex-col items-center justify-center h-full p-8">
      <h2 
        className="text-4xl font-bold text-primary mb-12"
        data-testid="text-contact-heading"
      >
        Contact Us
      </h2>
      
      <div className="space-y-6 text-center max-w-md">
        <div className="space-y-3">
          <div className="flex items-center justify-center gap-3 text-primary">
            <Phone className="w-5 h-5" />
            <p className="text-xl" data-testid="text-phone-1">
              +91 9876543210
            </p>
          </div>
          <div className="flex items-center justify-center gap-3 text-primary">
            <Phone className="w-5 h-5" />
            <p className="text-xl" data-testid="text-phone-2">
              +91 9123456780
            </p>
          </div>
        </div>

        <div className="pt-6 space-y-3">
          <div className="flex items-center justify-center gap-3 text-primary">
            <Mail className="w-5 h-5" />
            <p className="text-xl" data-testid="text-email-1">
              inferno.support@gmail.com
            </p>
          </div>
          <div className="flex items-center justify-center gap-3 text-primary">
            <Mail className="w-5 h-5" />
            <p className="text-xl" data-testid="text-email-2">
              info@inferno.in
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
