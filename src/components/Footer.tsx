import { Phone, Mail, MapPin, Clock, Instagram } from "lucide-react";

const Footer = () => {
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
    <footer className="bg-gp-dark text-white py-16">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {/* Company Info */}
          <div className="lg:col-span-2">
            <div className="flex items-center space-x-3 mb-6">
              <img src="/logo.png" alt="GP Climatização" className="h-12 w-auto" />
              <div>
                <h3 className="font-bold text-xl">GP Climatização</h3>
                <p className="text-sm text-gray-300">Prestadora de Serviços</p>
              </div>
            </div>
            <p className="text-gray-300 mb-6 leading-relaxed max-w-md">
              Especialistas em climatização há 8 anos. Nossa missão é entregar além do nosso serviço, 
              entregar também confiança e credibilidade.
            </p>
            <div className="space-y-3">
              <div className="flex items-center space-x-3 text-sm">
                <Phone className="h-4 w-4 text-primary" />
                <a href="tel:6599808-1674" className="hover:text-primary transition-colors">
                  (65) 99808-1674
                </a>
              </div>
              <div className="flex items-center space-x-3 text-sm">
                <Mail className="h-4 w-4 text-accent" />
                <a href="mailto:gpclimatizacao25@gmail.com" className="hover:text-accent transition-colors">
                  gpclimatizacao25@gmail.com
                </a>
              </div>
              <div className="flex items-center space-x-3 text-sm">
                <Instagram className="h-4 w-4 text-primary" />
                <a href="https://instagram.com/gpclimatizacao.mt" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors">
                  @gpclimatizacao.mt
                </a>
              </div>
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-semibold text-lg mb-6">Serviços</h4>
            <ul className="space-y-3 text-sm text-gray-300">
              <li>
                <button onClick={() => scrollToSection("servicos")} className="hover:text-white transition-colors">
                  Instalação de ar condicionado
                </button>
              </li>
              <li>
                <button onClick={() => scrollToSection("servicos")} className="hover:text-white transition-colors">
                  Manutenção preventiva
                </button>
              </li>
              <li>
                <button onClick={() => scrollToSection("servicos")} className="hover:text-white transition-colors">
                  Manutenção corretiva
                </button>
              </li>
              <li>
                <button onClick={() => scrollToSection("servicos")} className="hover:text-white transition-colors">
                  Higienização
                </button>
              </li>
              <li>
                <button onClick={() => scrollToSection("servicos")} className="hover:text-white transition-colors">
                  Vendas de equipamentos
                </button>
              </li>
              <li>
                <button onClick={() => scrollToSection("servicos")} className="hover:text-white transition-colors">
                  Rede de gás
                </button>
              </li>
            </ul>
          </div>

          {/* Contact & Hours */}
          <div>
            <h4 className="font-semibold text-lg mb-6">Contato</h4>
            <div className="space-y-4 text-sm text-gray-300">
              <div>
                <div className="flex items-center space-x-2 mb-2">
                  <MapPin className="h-4 w-4 text-primary" />
                  <span className="font-medium">Endereço</span>
                </div>
                <p className="ml-6">
                  Avenida das arapongas<br />
                  Bairro Bela Vista 710W<br />
                  CEP: 78452-045
                </p>
              </div>
              
              <div>
                <div className="flex items-center space-x-2 mb-2">
                  <Clock className="h-4 w-4 text-accent" />
                  <span className="font-medium">Horário</span>
                </div>
                <p className="ml-6">
                  Segunda a Sexta<br />
                  07:00 - 11:00<br />
                  13:00 - 18:00
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-700 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="text-sm text-gray-300">
              <p>&copy; 2024 GP Climatização e Prestadora de Serviços LTDA. Todos os direitos reservados.</p>
              <p className="mt-1">CNPJ: 48.629.584/0001-95</p>
            </div>
            
            <div className="flex space-x-6 text-sm">
              <button onClick={() => scrollToSection("inicio")} className="text-gray-300 hover:text-white transition-colors">
                Início
              </button>
              <button onClick={() => scrollToSection("sobre")} className="text-gray-300 hover:text-white transition-colors">
                Sobre
              </button>
              <button onClick={() => scrollToSection("servicos")} className="text-gray-300 hover:text-white transition-colors">
                Serviços
              </button>
              <button onClick={() => scrollToSection("contato")} className="text-gray-300 hover:text-white transition-colors">
                Contato
              </button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;