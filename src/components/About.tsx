import { Card, CardContent } from "@/components/ui/card";
import { Award, Users, Target, Shield } from "lucide-react";

const About = () => {
  return (
    <section id="sobre" className="py-20 bg-gp-light">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
            Sobre a GP Climatização
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Trabalhamos na área da climatização há 8 anos. Cada dia que passa, o nosso objetivo é ser melhor, 
            em todos os sentidos. Temos uma equipe qualificada e eficiente, para atender todas as demandas dos nossos clientes.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          <Card className="text-center hover:shadow-lg transition-shadow">
            <CardContent className="p-6">
              <div className="mb-4 mx-auto w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center">
                <Award className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-lg font-semibold mb-2">Experiência</h3>
              <p className="text-muted-foreground text-sm">
                8 anos de atuação no mercado de climatização
              </p>
            </CardContent>
          </Card>

          <Card className="text-center hover:shadow-lg transition-shadow">
            <CardContent className="p-6">
              <div className="mb-4 mx-auto w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center">
                <Users className="h-8 w-8 text-accent" />
              </div>
              <h3 className="text-lg font-semibold mb-2">Equipe qualificada</h3>
              <p className="text-muted-foreground text-sm">
                Profissionais capacitados e eficientes
              </p>
            </CardContent>
          </Card>

          <Card className="text-center hover:shadow-lg transition-shadow">
            <CardContent className="p-6">
              <div className="mb-4 mx-auto w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center">
                <Target className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-lg font-semibold mb-2">Excelência</h3>
              <p className="text-muted-foreground text-sm">
                Objetivo constante de melhorar em todos os sentidos
              </p>
            </CardContent>
          </Card>

          <Card className="text-center hover:shadow-lg transition-shadow">
            <CardContent className="p-6">
              <div className="mb-4 mx-auto w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center">
                <Shield className="h-8 w-8 text-accent" />
              </div>
              <h3 className="text-lg font-semibold mb-2">Confiança</h3>
              <p className="text-muted-foreground text-sm">
                Credibilidade e confiança em todos os serviços
              </p>
            </CardContent>
          </Card>
        </div>

        <div className="bg-card rounded-3xl p-8 md:p-12 shadow-lg">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="text-2xl md:text-3xl font-bold text-foreground mb-6">
                Nossa missão
              </h3>
              <p className="text-muted-foreground text-lg leading-relaxed mb-6">
                Nossa missão é entregar além do nosso serviço, entregar também confiança em nós e credibilidade. 
                Buscamos sempre a excelência no atendimento e na execução de todos os projetos.
              </p>
              <div className="space-y-4">
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-primary rounded-full mt-2 shrink-0"></div>
                  <p className="text-muted-foreground">Atendimento personalizado e eficiente</p>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-accent rounded-full mt-2 shrink-0"></div>
                  <p className="text-muted-foreground">Soluções completas em climatização</p>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-primary rounded-full mt-2 shrink-0"></div>
                  <p className="text-muted-foreground">Compromisso com a qualidade e prazo</p>
                </div>
              </div>
            </div>
            
            <div className="relative">
              <div className="bg-gradient-to-br from-primary/20 to-accent/20 rounded-2xl p-8">
                <div className="grid grid-cols-2 gap-4 text-center">
                  <div className="bg-background/50 backdrop-blur-sm rounded-xl p-4">
                    <div className="text-2xl font-bold text-primary mb-1">8</div>
                    <div className="text-xs text-muted-foreground">Anos</div>
                  </div>
                  <div className="bg-background/50 backdrop-blur-sm rounded-xl p-4">
                    <div className="text-2xl font-bold text-accent mb-1">100%</div>
                    <div className="text-xs text-muted-foreground">Qualidade</div>
                  </div>
                  <div className="bg-background/50 backdrop-blur-sm rounded-xl p-4">
                    <div className="text-2xl font-bold text-primary mb-1">24h</div>
                    <div className="text-xs text-muted-foreground">Suporte</div>
                  </div>
                  <div className="bg-background/50 backdrop-blur-sm rounded-xl p-4">
                    <div className="text-2xl font-bold text-accent mb-1">1000+</div>
                    <div className="text-xs text-muted-foreground">Clientes</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;