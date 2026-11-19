import { Link } from "wouter";
import { ArrowRight, MessageCircle } from "lucide-react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { WhatsAppLink } from "./WhatsAppButton";

interface CTASectionProps {
  title?: string;
  subtitle?: string;
  buttonText?: string;
  buttonLink?: string;
  showWhatsApp?: boolean;
}

const easing = [0.22, 1, 0.36, 1];

export function CTASection({
  title = "Si tu obra no puede fallar, empecemos con una visita técnica.",
  subtitle = "Cuéntanos ubicación, etapa y tipo de proyecto. Te respondemos con el siguiente paso claro.",
  buttonText = "Agendar visita técnica",
  buttonLink = "/contacto",
  showWhatsApp = true,
}: CTASectionProps) {
  return (
    <section className="py-16 md:py-28 lg:py-32 bg-ifsa-black relative overflow-hidden w-full max-w-full" data-testid="section-cta-final">
      <div className="max-w-4xl mx-auto px-4 sm:px-8 lg:px-12 text-center relative z-10 w-full">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: easing }}
        >
          <motion.div
            initial={{ opacity: 0, width: 0 }}
            whileInView={{ opacity: 1, width: "3rem" }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2, ease: easing }}
            className="h-1 bg-primary mx-auto mb-8 sm:mb-10"
          />
          
          <h2 className="font-heading font-black text-2xl sm:text-4xl md:text-5xl lg:text-6xl text-white mb-8 sm:mb-12 tracking-tighter uppercase max-w-4xl mx-auto leading-[1.1]">
            {title}
          </h2>

          <div className="flex flex-col md:flex-row items-center justify-center gap-4 md:gap-6 mt-6 sm:mt-8 w-full max-w-xl mx-auto">
            <Link href={buttonLink} className="w-full md:w-auto flex justify-center" data-testid="link-cta-final">
              <Button 
                size="lg" 
                className="h-14 md:h-16 px-6 md:px-8 font-black text-xs md:text-sm uppercase tracking-wider md:tracking-widest gap-3 md:gap-4 w-full md:w-auto max-w-sm md:max-w-none shadow-2xl transition-all duration-500 bg-[#333333] hover:bg-black text-white border border-white/10 rounded-xl group"
                data-testid="button-cta-final"
              >
                {buttonText}
                <ArrowRight className="h-5 w-5 md:h-6 md:w-6 group-hover:translate-x-2 transition-transform" />
              </Button>
            </Link>
            
            {showWhatsApp && (
              <WhatsAppLink 
                message="Hola IFSA PANAMÁ, quiero solicitar una visita técnica para mi proyecto."
                className="w-full md:w-auto flex justify-center"
              >
                <Button
                  size="lg"
                  className="h-14 md:h-16 px-6 md:px-8 font-black text-xs md:text-sm uppercase tracking-wider md:tracking-widest gap-3 md:gap-4 w-full md:w-auto max-w-sm md:max-w-none shadow-2xl transition-all duration-500 bg-gradient-to-r from-[#25D366] to-[#128C7E] hover:opacity-90 text-white border-0 rounded-xl"
                  data-testid="button-cta-whatsapp"
                >
                  <div className="bg-white rounded-full p-1.5 shrink-0">
                    <MessageCircle className="h-5 w-5 md:h-6 md:w-6 text-[#25D366] fill-[#25D366]" />
                  </div>
                  Hablar por WhatsApp
                </Button>
              </WhatsAppLink>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
