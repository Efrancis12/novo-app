import Header from '@/components/custom/Header';
import Footer from '@/components/custom/Footer';
import { Search, Upload, MessageSquare, CheckCircle, Shield, TrendingUp } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

export default function ComoFuncionaPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1">
        {/* Hero */}
        <section className="bg-gradient-to-r from-[#D62828] to-[#B91C1C] text-white py-20">
          <div className="container mx-auto px-4 text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Como Funciona o FrancisMotors?
            </h1>
            <p className="text-xl text-gray-100 max-w-3xl mx-auto">
              Conectamos compradores e vendedores de veículos no Triângulo Mineiro de forma simples, rápida e gratuita
            </p>
          </div>
        </section>

        {/* For Sellers */}
        <section className="py-16 bg-white">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">
                Para Quem Quer Vender
              </h2>
              <p className="text-gray-600 max-w-2xl mx-auto">
                Anuncie seu veículo em 4 passos simples
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              <div className="text-center">
                <div className="bg-[#D62828] text-white w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 text-2xl font-bold">
                  1
                </div>
                <div className="bg-red-50 p-4 rounded-lg mb-4">
                  <Upload className="w-12 h-12 text-[#D62828] mx-auto" />
                </div>
                <h3 className="font-bold text-lg mb-2">Cadastre-se Grátis</h3>
                <p className="text-gray-600 text-sm">
                  Crie sua conta em menos de 2 minutos. É 100% gratuito!
                </p>
              </div>

              <div className="text-center">
                <div className="bg-[#D62828] text-white w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 text-2xl font-bold">
                  2
                </div>
                <div className="bg-red-50 p-4 rounded-lg mb-4">
                  <Upload className="w-12 h-12 text-[#D62828] mx-auto" />
                </div>
                <h3 className="font-bold text-lg mb-2">Publique seu Anúncio</h3>
                <p className="text-gray-600 text-sm">
                  Adicione fotos, descrição e informações do veículo
                </p>
              </div>

              <div className="text-center">
                <div className="bg-[#D62828] text-white w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 text-2xl font-bold">
                  3
                </div>
                <div className="bg-red-50 p-4 rounded-lg mb-4">
                  <MessageSquare className="w-12 h-12 text-[#D62828] mx-auto" />
                </div>
                <h3 className="font-bold text-lg mb-2">Receba Contatos</h3>
                <p className="text-gray-600 text-sm">
                  Compradores interessados entrarão em contato direto com você
                </p>
              </div>

              <div className="text-center">
                <div className="bg-[#D62828] text-white w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 text-2xl font-bold">
                  4
                </div>
                <div className="bg-red-50 p-4 rounded-lg mb-4">
                  <CheckCircle className="w-12 h-12 text-[#D62828] mx-auto" />
                </div>
                <h3 className="font-bold text-lg mb-2">Venda seu Veículo</h3>
                <p className="text-gray-600 text-sm">
                  Negocie diretamente e feche o melhor negócio
                </p>
              </div>
            </div>

            <div className="text-center mt-12">
              <Link href="/anunciar">
                <Button size="lg" className="bg-[#D62828] hover:bg-[#B91C1C] text-white px-8">
                  Anunciar Meu Veículo Agora
                </Button>
              </Link>
            </div>
          </div>
        </section>

        {/* For Buyers */}
        <section className="py-16 bg-gray-50">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">
                Para Quem Quer Comprar
              </h2>
              <p className="text-gray-600 max-w-2xl mx-auto">
                Encontre o veículo ideal em 3 passos
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="bg-white rounded-xl shadow-md p-8 text-center">
                <div className="bg-[#D62828] text-white w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 text-2xl font-bold">
                  1
                </div>
                <div className="bg-red-50 p-4 rounded-lg mb-4">
                  <Search className="w-12 h-12 text-[#D62828] mx-auto" />
                </div>
                <h3 className="font-bold text-lg mb-2">Busque o Veículo</h3>
                <p className="text-gray-600 text-sm">
                  Use nossos filtros para encontrar exatamente o que procura: marca, modelo, ano, preço, cidade
                </p>
              </div>

              <div className="bg-white rounded-xl shadow-md p-8 text-center">
                <div className="bg-[#D62828] text-white w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 text-2xl font-bold">
                  2
                </div>
                <div className="bg-red-50 p-4 rounded-lg mb-4">
                  <MessageSquare className="w-12 h-12 text-[#D62828] mx-auto" />
                </div>
                <h3 className="font-bold text-lg mb-2">Entre em Contato</h3>
                <p className="text-gray-600 text-sm">
                  Fale direto com o vendedor via WhatsApp, telefone ou email
                </p>
              </div>

              <div className="bg-white rounded-xl shadow-md p-8 text-center">
                <div className="bg-[#D62828] text-white w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 text-2xl font-bold">
                  3
                </div>
                <div className="bg-red-50 p-4 rounded-lg mb-4">
                  <CheckCircle className="w-12 h-12 text-[#D62828] mx-auto" />
                </div>
                <h3 className="font-bold text-lg mb-2">Feche o Negócio</h3>
                <p className="text-gray-600 text-sm">
                  Agende uma visita, teste o veículo e negocie o melhor preço
                </p>
              </div>
            </div>

            <div className="text-center mt-12">
              <Link href="/buscar">
                <Button size="lg" variant="outline" className="px-8">
                  Buscar Veículos Agora
                </Button>
              </Link>
            </div>
          </div>
        </section>

        {/* Benefits */}
        <section className="py-16 bg-white">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">
                Por Que Escolher o FrancisMotors?
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
              <div className="text-center">
                <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <CheckCircle className="w-8 h-8 text-green-600" />
                </div>
                <h3 className="font-bold text-lg mb-2">100% Gratuito</h3>
                <p className="text-gray-600 text-sm">
                  Anuncie quantos veículos quiser sem pagar nada. Sem taxas ocultas.
                </p>
              </div>

              <div className="text-center">
                <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Shield className="w-8 h-8 text-blue-600" />
                </div>
                <h3 className="font-bold text-lg mb-2">Seguro e Confiável</h3>
                <p className="text-gray-600 text-sm">
                  Contato direto entre comprador e vendedor. Sem intermediários.
                </p>
              </div>

              <div className="text-center">
                <div className="bg-purple-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <TrendingUp className="w-8 h-8 text-purple-600" />
                </div>
                <h3 className="font-bold text-lg mb-2">Alcance Regional</h3>
                <p className="text-gray-600 text-sm">
                  Focado no Triângulo Mineiro. Seu anúncio chega a quem realmente importa.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="py-16 bg-gray-50">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">
                Perguntas Frequentes
              </h2>
            </div>

            <div className="max-w-3xl mx-auto space-y-6">
              <div className="bg-white rounded-xl shadow-md p-6">
                <h3 className="font-bold text-lg text-gray-900 mb-2">
                  É realmente grátis anunciar?
                </h3>
                <p className="text-gray-600">
                  Sim! O FrancisMotors é 100% gratuito para anunciantes. Você pode publicar quantos veículos quiser sem pagar nada.
                </p>
              </div>

              <div className="bg-white rounded-xl shadow-md p-6">
                <h3 className="font-bold text-lg text-gray-900 mb-2">
                  Preciso ter CNPJ para anunciar?
                </h3>
                <p className="text-gray-600">
                  Não! Tanto pessoas físicas quanto empresas podem anunciar. Basta se cadastrar e começar.
                </p>
              </div>

              <div className="bg-white rounded-xl shadow-md p-6">
                <h3 className="font-bold text-lg text-gray-900 mb-2">
                  Como os compradores entram em contato?
                </h3>
                <p className="text-gray-600">
                  Os compradores podem entrar em contato diretamente via WhatsApp, telefone ou email que você informar no anúncio.
                </p>
              </div>

              <div className="bg-white rounded-xl shadow-md p-6">
                <h3 className="font-bold text-lg text-gray-900 mb-2">
                  Posso editar meu anúncio depois de publicar?
                </h3>
                <p className="text-gray-600">
                  Sim! Você pode editar, pausar ou excluir seus anúncios a qualquer momento através do seu painel.
                </p>
              </div>

              <div className="bg-white rounded-xl shadow-md p-6">
                <h3 className="font-bold text-lg text-gray-900 mb-2">
                  O FrancisMotors faz a venda por mim?
                </h3>
                <p className="text-gray-600">
                  Não. Somos uma plataforma de anúncios. A negociação e venda acontecem diretamente entre comprador e vendedor.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-20 bg-gradient-to-r from-[#D62828] to-[#B91C1C] text-white">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Pronto para Começar?
            </h2>
            <p className="text-xl mb-8 text-gray-100 max-w-2xl mx-auto">
              Junte-se a centenas de vendedores e compradores do Triângulo Mineiro
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/anunciar">
                <Button size="lg" className="bg-white text-[#D62828] hover:bg-gray-100 px-8">
                  Anunciar Veículo
                </Button>
              </Link>
              <Link href="/buscar">
                <Button size="lg" variant="outline" className="border-white text-white hover:bg-white/10 px-8">
                  Buscar Veículos
                </Button>
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
