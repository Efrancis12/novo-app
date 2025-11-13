import Link from 'next/link';
import { Facebook, Instagram, Mail, Phone, MapPin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300">
      {/* Main Footer */}
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* About */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="bg-[#D62828] text-white px-3 py-2 rounded-lg font-bold text-xl">
                FM
              </div>
              <div>
                <h3 className="text-white font-bold text-lg">FrancisMotors</h3>
                <p className="text-xs text-gray-400">Triângulo Mineiro</p>
              </div>
            </div>
            <p className="text-sm text-gray-400 mb-4">
              Marketplace regional de veículos. Conectando compradores e vendedores no Triângulo Mineiro.
            </p>
            <div className="flex gap-3">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-gray-800 p-2 rounded-full hover:bg-[#D62828] transition-colors"
              >
                <Facebook className="w-5 h-5" />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-gray-800 p-2 rounded-full hover:bg-[#D62828] transition-colors"
              >
                <Instagram className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-semibold mb-4">Links Rápidos</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/buscar" className="hover:text-[#D62828] transition-colors">
                  Buscar Veículos
                </Link>
              </li>
              <li>
                <Link href="/empresas" className="hover:text-[#D62828] transition-colors">
                  Empresas Parceiras
                </Link>
              </li>
              <li>
                <Link href="/anunciar" className="hover:text-[#D62828] transition-colors">
                  Anunciar Veículo
                </Link>
              </li>
              <li>
                <Link href="/como-funciona" className="hover:text-[#D62828] transition-colors">
                  Como Funciona
                </Link>
              </li>
              <li>
                <Link href="/contato" className="hover:text-[#D62828] transition-colors">
                  Contato
                </Link>
              </li>
            </ul>
          </div>

          {/* Regions */}
          <div>
            <h4 className="text-white font-semibold mb-4">Cidades Atendidas</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/buscar?city=Uberlândia" className="hover:text-[#D62828] transition-colors">
                  Uberlândia
                </Link>
              </li>
              <li>
                <Link href="/buscar?city=Uberaba" className="hover:text-[#D62828] transition-colors">
                  Uberaba
                </Link>
              </li>
              <li>
                <Link href="/buscar?city=Araguari" className="hover:text-[#D62828] transition-colors">
                  Araguari
                </Link>
              </li>
              <li>
                <Link href="/buscar?city=Ituiutaba" className="hover:text-[#D62828] transition-colors">
                  Ituiutaba
                </Link>
              </li>
              <li>
                <Link href="/buscar?city=Patrocínio" className="hover:text-[#D62828] transition-colors">
                  Patrocínio
                </Link>
              </li>
              <li>
                <Link href="/buscar" className="hover:text-[#D62828] transition-colors font-semibold">
                  Ver todas as cidades →
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-semibold mb-4">Contato</h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-2">
                <MapPin className="w-5 h-5 text-[#D62828] flex-shrink-0 mt-0.5" />
                <span>Triângulo Mineiro, Minas Gerais</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="w-5 h-5 text-[#D62828] flex-shrink-0" />
                <a href="tel:+553432321234" className="hover:text-[#D62828] transition-colors">
                  (34) 3232-1234
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="w-5 h-5 text-[#D62828] flex-shrink-0" />
                <a href="mailto:contato@francismotors.com.br" className="hover:text-[#D62828] transition-colors">
                  contato@francismotors.com.br
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-800">
        <div className="container mx-auto px-4 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-400">
            <p>© 2024 FrancisMotors. Todos os direitos reservados.</p>
            <div className="flex gap-6">
              <Link href="/termos" className="hover:text-[#D62828] transition-colors">
                Termos de Uso
              </Link>
              <Link href="/privacidade" className="hover:text-[#D62828] transition-colors">
                Privacidade
              </Link>
              <Link href="/ajuda" className="hover:text-[#D62828] transition-colors">
                Ajuda
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
