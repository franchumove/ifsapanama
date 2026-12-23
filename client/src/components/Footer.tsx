import { Link } from "wouter";
import { Phone, Mail, MapPin, ArrowDownLeft } from "lucide-react";

const quickLinks = [
  { href: "/proyectos", label: "Proyectos" },
  { href: "/servicios", label: "Servicios" },
  { href: "/capacidades", label: "Capacidades" },
  { href: "/nosotros", label: "Nosotros" },
  { href: "/contacto", label: "Contacto" },
];

export function Footer() {
  return (
    <footer className="bg-ifsa-black text-white" data-testid="footer">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          <div className="lg:col-span-4">
            <Link href="/" className="inline-block mb-10" data-testid="link-footer-logo">
              <img 
                src="/images/logo-footer.png" 
                alt="IFSA Panamá" 
                className="h-20 w-auto object-contain" 
              />
            </Link>
            <p className="text-white/60 text-sm font-medium leading-relaxed max-w-xs mb-10">
              Construcción e infraestructura con control real. Obra civil, arquitectura, 
              topografía y maquinaria para proyectos públicos y privados en Panamá.
            </p>
            <div className="space-y-5">
              <a href="tel:+50765519061" className="flex items-center gap-4 text-white hover:text-[#FF9B26] transition-colors group">
                <Phone className="h-5 w-5 text-white" />
                <span className="text-base font-black">(507) 6551-9061</span>
              </a>
              <a href="tel:+5073972914" className="flex items-center gap-4 text-white hover:text-[#FF9B26] transition-colors group">
                <Phone className="h-5 w-5 text-white" />
                <span className="text-base font-black">(507) 397-2914</span>
              </a>
              <a href="mailto:administracion@ifsapanama.com" className="flex items-center gap-4 text-white hover:text-[#FF9B26] transition-colors group">
                <Mail className="h-5 w-5 text-white" />
                <span className="text-base font-black uppercase tracking-tight">administracion@ifsapanama.com</span>
              </a>
              <div className="flex items-start gap-4 text-white group">
                <MapPin className="h-5 w-5 text-white mt-1" />
                <span className="text-base font-black uppercase tracking-tight">Panamá Pacifico - Veracruz</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-4">
            <div 
              className="relative p-6 sm:p-10 min-h-[300px] sm:min-h-[450px] flex flex-col"
              style={{ 
                backgroundImage: "url('/images/footer-card-bg.png')",
                backgroundSize: '100% 100%',
                backgroundRepeat: 'no-repeat'
              }}
            >
              <div className="relative z-10">
                <h4 className="font-heading font-black uppercase tracking-tight text-xl text-white/40 mb-8 flex items-center gap-3">
                  Enlaces Rápidos
                  <ArrowDownLeft className="h-6 w-6" />
                </h4>
                <nav className="flex flex-col gap-5">
                  {quickLinks.map((link) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      className="text-white hover:text-[#FF9B26] transition-colors text-sm font-black uppercase tracking-widest"
                    >
                      {link.label}
                    </Link>
                  ))}
                </nav>
              </div>
            </div>
          </div>

          <div className="lg:col-span-4">
            <div 
              className="relative p-6 sm:p-10 min-h-[300px] sm:min-h-[450px] flex flex-col"
              style={{ 
                backgroundImage: "url('/images/footer-card-bg.png')",
                backgroundSize: '100% 100%',
                backgroundRepeat: 'no-repeat'
              }}
            >
              <div className="relative z-10">
                <h4 className="font-heading font-black uppercase tracking-tight text-xl text-white/40 mb-8 flex items-center gap-3">
                  Servicios Core
                  <ArrowDownLeft className="h-6 w-6" />
                </h4>
                <nav className="flex flex-col gap-5">
                  {[
                    "Diseños de Ingeniería",
                    "Obra Civil Infraestructura",
                    "Infraestructura Redes",
                    "Infraestructura Industrial",
                    "Servicios Especiales",
                    "Mantenimientos Locativos",
                  ].map((service) => (
                    <span key={service} className="text-white hover:text-[#FF9B26] transition-colors text-sm font-black uppercase tracking-widest cursor-default">
                      {service}
                    </span>
                  ))}
                </nav>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 mt-16 pt-12">
          <div className="flex flex-col md:flex-row items-center justify-between gap-8">
            <p className="text-white/40 text-[10px] uppercase tracking-[0.2em] font-bold">
              © {new Date().getFullYear()} IFSA PANAMÁ. EJECUCIÓN TÉCNICA SIN MARGEN DE ERROR.
            </p>
            <p className="font-heading text-[10px] text-white/60 font-black uppercase tracking-[0.3em]">
              Cuando una obra no puede fallar, el método importa.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
