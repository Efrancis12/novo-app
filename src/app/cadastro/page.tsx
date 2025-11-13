'use client';

import Header from '@/components/custom/Header';
import Footer from '@/components/custom/Footer';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card } from '@/components/ui/card';
import { User, Mail, Lock, Phone, Building2 } from 'lucide-react';
import Link from 'next/link';
import { useState } from 'react';

export default function CadastroPage() {
  const [userType, setUserType] = useState<'individual' | 'company'>('individual');

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1 bg-gray-50 py-12">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto">
            {/* Header */}
            <div className="text-center mb-8">
              <h1 className="text-4xl font-bold text-gray-900 mb-4">
                Criar Conta
              </h1>
              <p className="text-gray-600">
                Cadastre-se gratuitamente e comece a anunciar seus veículos
              </p>
            </div>

            {/* User Type Selection */}
            <div className="grid grid-cols-2 gap-4 mb-8">
              <button
                onClick={() => setUserType('individual')}
                className={`p-6 rounded-xl border-2 transition-all ${
                  userType === 'individual'
                    ? 'border-[#D62828] bg-red-50'
                    : 'border-gray-200 bg-white hover:border-gray-300'
                }`}
              >
                <User className={`w-8 h-8 mx-auto mb-2 ${
                  userType === 'individual' ? 'text-[#D62828]' : 'text-gray-400'
                }`} />
                <p className={`font-semibold ${
                  userType === 'individual' ? 'text-[#D62828]' : 'text-gray-700'
                }`}>
                  Pessoa Física
                </p>
                <p className="text-sm text-gray-600 mt-1">
                  Vender meu veículo
                </p>
              </button>

              <button
                onClick={() => setUserType('company')}
                className={`p-6 rounded-xl border-2 transition-all ${
                  userType === 'company'
                    ? 'border-[#D62828] bg-red-50'
                    : 'border-gray-200 bg-white hover:border-gray-300'
                }`}
              >
                <Building2 className={`w-8 h-8 mx-auto mb-2 ${
                  userType === 'company' ? 'text-[#D62828]' : 'text-gray-400'
                }`} />
                <p className={`font-semibold ${
                  userType === 'company' ? 'text-[#D62828]' : 'text-gray-700'
                }`}>
                  Empresa
                </p>
                <p className="text-sm text-gray-600 mt-1">
                  Revenda ou loja
                </p>
              </button>
            </div>

            {/* Form */}
            <Card className="p-8">
              <form className="space-y-6">
                {/* Name */}
                <div>
                  <Label htmlFor="name">
                    {userType === 'company' ? 'Nome da Empresa' : 'Nome Completo'}
                  </Label>
                  <Input
                    id="name"
                    type="text"
                    placeholder={userType === 'company' ? 'Ex: AutoMaster Veículos' : 'Ex: João Silva'}
                    className="mt-2"
                  />
                </div>

                {/* Email */}
                <div>
                  <Label htmlFor="email">Email</Label>
                  <div className="relative mt-2">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <Input
                      id="email"
                      type="email"
                      placeholder="seu@email.com"
                      className="pl-10"
                    />
                  </div>
                </div>

                {/* Phone */}
                <div>
                  <Label htmlFor="phone">Telefone / WhatsApp</Label>
                  <div className="relative mt-2">
                    <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <Input
                      id="phone"
                      type="tel"
                      placeholder="(34) 99999-9999"
                      className="pl-10"
                    />
                  </div>
                </div>

                {/* Password */}
                <div>
                  <Label htmlFor="password">Senha</Label>
                  <div className="relative mt-2">
                    <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <Input
                      id="password"
                      type="password"
                      placeholder="Mínimo 6 caracteres"
                      className="pl-10"
                    />
                  </div>
                </div>

                {/* Confirm Password */}
                <div>
                  <Label htmlFor="confirmPassword">Confirmar Senha</Label>
                  <div className="relative mt-2">
                    <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <Input
                      id="confirmPassword"
                      type="password"
                      placeholder="Digite a senha novamente"
                      className="pl-10"
                    />
                  </div>
                </div>

                {/* Terms */}
                <div className="flex items-start gap-2">
                  <input
                    type="checkbox"
                    id="terms"
                    className="mt-1"
                  />
                  <Label htmlFor="terms" className="text-sm text-gray-600 cursor-pointer">
                    Concordo com os{' '}
                    <Link href="/termos" className="text-[#D62828] hover:underline">
                      Termos de Uso
                    </Link>
                    {' '}e{' '}
                    <Link href="/privacidade" className="text-[#D62828] hover:underline">
                      Política de Privacidade
                    </Link>
                  </Label>
                </div>

                {/* Submit */}
                <Button
                  type="submit"
                  className="w-full bg-[#D62828] hover:bg-[#B91C1C] text-white h-12 text-lg"
                >
                  Criar Conta
                </Button>

                {/* Login Link */}
                <p className="text-center text-gray-600">
                  Já tem uma conta?{' '}
                  <Link href="/login" className="text-[#D62828] hover:underline font-semibold">
                    Fazer Login
                  </Link>
                </p>
              </form>
            </Card>

            {/* Benefits */}
            <div className="mt-8 bg-blue-50 border border-blue-200 rounded-xl p-6">
              <h3 className="font-bold text-gray-900 mb-3">✨ Benefícios de se cadastrar:</h3>
              <ul className="space-y-2 text-sm text-gray-700">
                <li>• Anuncie quantos veículos quiser gratuitamente</li>
                <li>• Gerencie seus anúncios em um painel completo</li>
                <li>• Receba mensagens diretas de compradores interessados</li>
                <li>• Destaque seus melhores ofertas</li>
                {userType === 'company' && (
                  <>
                    <li>• Tenha uma página exclusiva para sua empresa</li>
                    <li>• Adicione logotipo e redes sociais</li>
                  </>
                )}
              </ul>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
