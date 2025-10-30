import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { 
  Snowflake, 
  Settings, 
  ShoppingCart, 
  Wrench, 
  Droplets, 
  Zap,
  ArrowRight
} from "lucide-react";
import serviceInstallation from "@/assets/service-installation.jpg";
import serviceSales from "@/assets/service-sales.jpg";
import serviceMaintenance from "@/assets/service-maintenance.jpg";

const Services = () => {
  const services = [
    {
      title: "Instalação nova e usada",
      description: "Instalação profissional de equipamentos de ar condicionado novos e seminovos com garantia de qualidade.",
      icon: <Snowflake className="h-8 w-8" />,
      features: ["Instalação completa", "Teste de funcionamento", "Garantia do serviço"]
    },
    {
      title: "Vendas de ar condicionado",
      description: "Comercializamos equipamentos de climatização das melhores marcas do mercado com preços competitivos.",
      icon: <ShoppingCart className="h-8 w-8" />,
      features: ["Melhores marcas", "Preços competitivos", "Assessoria técnica"]
    },
    {
      title: "Manutenção preventiva",
      description: "Manutenção programada para manter seu equipamento funcionando com máxima eficiência e durabilidade.",
      icon: <Settings className="h-8 w-8" />,
      features: ["Limpeza completa", "Verificação geral", "Relatório técnico"]
    },
    {
      title: "Manutenção corretiva",
      description: "Diagnóstico e reparo de equipamentos com defeito, utilizando peças originais e mão de obra especializada.",
      icon: <Wrench className="h-8 w-8" />,
      features: ["Diagnóstico preciso", "Peças originais", "Reparo garantido"]
    },
    {
      title: "Higienização",
      description: "Limpeza profunda do sistema de climatização para garantir ar puro e saudável em seu ambiente.",
      icon: <Droplets className="h-8 w-8" />,
      features: ["Limpeza profunda", "Produtos seguros", "Ar mais saudável"]
    },
    {
      title: "Rede de gás e linhas frigorígenas",
      description: "Instalação e manutenção de tubulações de gás refrigerante com soldas e conexões profissionais.",
      icon: <Zap className="h-8 w-8" />,
      features: ["Instalação técnica", "Soldas profissionais", "Teste de vazamentos"]
    }
  ];

  const scrollToContact = () => {
    const element = document.getElementById("contato");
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
    <section id="servicos" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
            Nossos serviços
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Oferecemos soluções completas em climatização com qualidade, eficiência e garantia. 
            Nossa equipe está preparada para atender todas as suas necessidades.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {services.map((service, index) => (
            <Card key={index} className="hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
              <CardHeader className="pb-4">
                <div className="mb-4 w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center text-primary">
                  {service.icon}
                </div>
                <CardTitle className="text-xl">{service.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-6 leading-relaxed">
                  {service.description}
                </p>
                <ul className="space-y-2">
                  {service.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center text-sm text-muted-foreground">
                      <div className="w-1.5 h-1.5 bg-primary rounded-full mr-3 shrink-0"></div>
                      {feature}
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Service Images Gallery */}
        <div className="grid md:grid-cols-3 gap-6 mb-12">
          <div className="relative rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow">
            <img src={serviceInstallation} alt="Ferramentas de instalação de climatização" className="w-full h-64 object-cover" />
            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-4">
              <p className="text-white font-semibold">Instalação profissional</p>
            </div>
          </div>
          <div className="relative rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow">
            <img src={serviceSales} alt="Equipamentos de ar condicionado à venda" className="w-full h-64 object-cover" />
            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-4">
              <p className="text-white font-semibold">Equipamentos de qualidade</p>
            </div>
          </div>
          <div className="relative rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow">
            <img src={serviceMaintenance} alt="Ferramentas de manutenção" className="w-full h-64 object-cover" />
            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-4">
              <p className="text-white font-semibold">Manutenção especializada</p>
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <div className="bg-gradient-to-r from-primary to-accent rounded-3xl p-8 md:p-12 text-center text-white">
          <h3 className="text-2xl md:text-3xl font-bold mb-4">
            Precisa de algum destes serviços?
          </h3>
          <p className="text-lg mb-8 opacity-90 max-w-2xl mx-auto">
            Entre em contato conosco e solicite um orçamento personalizado. 
            Nossa equipe está pronta para atender você!
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              size="lg"
              variant="secondary"
              onClick={scrollToContact}
              className="bg-white text-primary hover:bg-white/90 text-lg px-8 py-4"
            >
              Solicitar orçamento
              <ArrowRight className="h-5 w-5 ml-2" />
            </Button>
            <Button 
              size="lg"
              variant="outline"
              asChild
              className="border-2 border-white text-white bg-transparent font-medium hover:bg-white hover:text-primary transition-all text-lg px-8 py-4"
            >
              <a href="https://wa.me/5565998081674" target="_blank" rel="noopener noreferrer">
                WhatsApp
              </a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;