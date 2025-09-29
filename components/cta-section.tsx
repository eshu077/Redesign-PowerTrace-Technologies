import { Button } from "@/components/ui/button"
import { ArrowRight, Phone, Mail, ShieldCheck, Clock, Settings } from "lucide-react"

export function CTASection() {
  return (
    <section className="py-24 sm:py-36 bg-gradient-to-br from-primary to-primary/80 text-primary-foreground relative overflow-hidden">
      <div className="absolute inset-0 opacity-10 pointer-events-none bg-[url('/grid.svg')] bg-center bg-cover" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl text-center animate-fade-in-up">
          <h2 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-balance mb-6">
            Power Up Your Testing & Measurement
          </h2>
          <p className="text-lg sm:text-xl text-primary-foreground/90 text-pretty mb-10 max-w-2xl mx-auto">
            Trusted by hundreds of manufacturing leaders for precision, speed, and custom engineering solutions.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-14">
            <Button size="lg" variant="secondary" className="px-8 py-3 text-base shadow-md hover:scale-[1.03] transition">
              <Phone className="mr-2 h-4 w-4" />
              Book a Free Consultation
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="px-8 py-3 text-base border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground hover:text-primary transition bg-transparent shadow-md hover:scale-[1.03]"
            >
              <Mail className="mr-2 h-4 w-4" />
              Request a Quote
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 text-center animate-fade-in-up delay-200">
            <div className="flex flex-col items-center">
              <ShieldCheck className="h-6 w-6 mb-2 text-primary-foreground/80" />
              <div className="text-2xl font-bold mb-1">Free</div>
              <div className="text-sm text-primary-foreground/80">Initial Consultation</div>
            </div>
            <div className="flex flex-col items-center">
              <Clock className="h-6 w-6 mb-2 text-primary-foreground/80" />
              <div className="text-2xl font-bold mb-1">24h</div>
              <div className="text-sm text-primary-foreground/80">Guaranteed Response Time</div>
            </div>
            <div className="flex flex-col items-center">
              <Settings className="h-6 w-6 mb-2 text-primary-foreground/80" />
              <div className="text-2xl font-bold mb-1">Tailored</div>
              <div className="text-sm text-primary-foreground/80">Engineering Solutions</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
