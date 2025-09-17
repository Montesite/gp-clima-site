import { Button } from "@/components/ui/button";
import { Phone, Star, CheckCircle } from "lucide-react";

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

  return (
    <section id="inicio" className="min-h-screen flex items-center pt-20 bg-gradient-to-br from-background via-gp-light to-background">
      <div className="container mx-auto px-4 py-20">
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
              <Button 
                size="lg" 
                onClick={() => scrollToSection("servicos")}
                className="bg-gradient-to-r from-primary to-accent hover:shadow-lg transition-all text-lg px-8 py-4"
              >
                Nossos serviços
              </Button>
              <Button 
                size="lg" 
                variant="outline"
                onClick={() => scrollToSection("contato")}
                className="border-primary text-primary hover:bg-primary hover:text-primary-foreground transition-all text-lg px-8 py-4"
              >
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

          {/* Image/Visual */}
          <div className="relative">
            <div className="relative z-10 bg-gradient-to-br from-primary/10 to-accent/10 rounded-3xl p-8 backdrop-blur-sm border border-primary/20">
              <div className="grid grid-cols-2 gap-6">
                <div className="bg-card rounded-2xl p-6 shadow-lg">
                  <div className="text-3xl font-bold text-primary mb-2">8+</div>
                  <div className="text-sm text-muted-foreground">Anos de experiência</div>
                </div>
                <div className="bg-card rounded-2xl p-6 shadow-lg">
                  <div className="text-3xl font-bold text-accent mb-2">100%</div>
                  <div className="text-sm text-muted-foreground">Clientes satisfeitos</div>
                </div>
                <div className="bg-card rounded-2xl p-6 shadow-lg">
                  <div className="text-3xl font-bold text-primary mb-2">24h</div>
                  <div className="text-sm text-muted-foreground">Suporte emergencial</div>
                </div>
                <div className="bg-card rounded-2xl p-6 shadow-lg">
                  <div className="text-3xl font-bold text-accent mb-2">1000+</div>
                  <div className="text-sm text-muted-foreground">Serviços realizados</div>
                </div>
              </div>
            </div>
            
            {/* Decorative elements */}
            <div className="absolute -top-4 -left-4 w-24 h-24 bg-primary/20 rounded-full blur-xl"></div>
            <div className="absolute -bottom-4 -right-4 w-32 h-32 bg-accent/20 rounded-full blur-xl"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;