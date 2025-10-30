import { Button } from "@/components/ui/button";
import { Phone, Star, CheckCircle } from "lucide-react";
import heroBg from "@/assets/hero-climatizacao-bg.jpg";
const Hero = () => {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      const headerHeight = 80;
      const elementPosition = element.offsetTop - headerHeight;
      window.scrollTo({
        top: elementPosition,
        behavior: "smooth"
      });
    }
  };
  return <section id="inicio" className="relative min-h-screen flex items-center pt-20 bg-gradient-to-br from-background via-gp-light to-background">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img src={heroBg} alt="" className="w-full h-full object-cover opacity-30" />
        <div className="absolute inset-0 bg-gradient-to-br from-background/70 via-gp-light/50 to-background/70"></div>
      </div>
      <div className="container mx-auto px-4 py-20 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div className="space-y-8">
            <div className="space-y-4">
              <div className="flex items-center space-x-2 text-primary">
                <Star className="h-5 w-5 fill-current" />
                <span className="text-sm font-medium">8 anos de experiência</span>
              </div>
              
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground leading-tight">
                GP Climatização e Prestadora de Serviços LTDA
              </h1>
              
              <h2 className="text-xl md:text-2xl text-muted-foreground leading-relaxed">
                Especialistas em climatização com equipe qualificada e eficiente. 
                Oferecemos confiança e credibilidade em todos os nossos serviços.
              </h2>
            </div>

            {/* Features */}
            <div className="grid md:grid-cols-2 gap-4">
              <div className="flex items-center space-x-3">
                <CheckCircle className="h-5 w-5 text-primary shrink-0" />
                <span className="text-sm">Equipe qualificada</span>
              </div>
              <div className="flex items-center space-x-3">
                <CheckCircle className="h-5 w-5 text-primary shrink-0" />
                <span className="text-sm">Atendimento eficiente</span>
              </div>
              <div className="flex items-center space-x-3">
                <CheckCircle className="h-5 w-5 text-primary shrink-0" />
                <span className="text-sm">Serviços completos</span>
              </div>
              <div className="flex items-center space-x-3">
                <CheckCircle className="h-5 w-5 text-primary shrink-0" />
                <span className="text-sm">Credibilidade e confiança</span>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" onClick={() => scrollToSection("servicos")} className="bg-gradient-to-r from-primary to-accent text-white font-medium hover:shadow-lg transition-all text-lg px-8 py-4">
                Nossos serviços
              </Button>
              <Button size="lg" variant="outline" onClick={() => scrollToSection("contato")} className="border-2 border-primary text-primary bg-background font-medium hover:bg-primary hover:text-white transition-all text-lg px-8 py-4">
                <Phone className="h-5 w-5 mr-2" />
                Fale conosco
              </Button>
            </div>

            {/* Contact Info */}
            <div className="flex flex-col sm:flex-row gap-4 pt-8 border-t border-border">
              <div className="text-sm">
                <p className="text-muted-foreground">Atendimento:</p>
                <p className="font-medium">07:00-11:00 | 13:00-18:00</p>
              </div>
              <div className="text-sm">
                <p className="text-muted-foreground">Telefone:</p>
                <a href="tel:6599808-1674" className="font-medium text-primary hover:underline">
                  (65) 99808-1674
                </a>
              </div>
            </div>
          </div>

          {/* Logo da empresa */}
          <div className="relative flex items-center justify-center">
            <div className="relative z-10 bg-gradient-to-br from-primary/10 to-accent/10 rounded-3xl p-16 backdrop-blur-sm border border-primary/20 shadow-2xl bg-black/[0.67]">
              <img src="/logo.png" alt="GP Climatização Logo" className="w-full max-w-sm h-auto mx-auto drop-shadow-2xl" />
            </div>
            
            {/* Elementos decorativos */}
            <div className="absolute -top-6 -left-6 w-32 h-32 bg-primary/20 rounded-full blur-xl animate-pulse"></div>
            <div className="absolute -bottom-6 -right-6 w-40 h-40 bg-accent/20 rounded-full blur-xl animate-pulse"></div>
          </div>
        </div>
      </div>
    </section>;
};
export default Hero;