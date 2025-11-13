'use client';

import Header from '@/components/custom/Header';
import Footer from '@/components/custom/Footer';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card } from '@/components/ui/card';
import { Mail, Lock } from 'lucide-react';
import Link from 'next/link';

export default function LoginPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1 bg-gray-50 py-12">
        <div className="container mx-auto px-4">
          <div className="max-w-md mx-auto">
            {/* Header */}
            <div className="text-center mb-8">
              <h1 className="text-4xl font-bold text-gray-900 mb-4">
                Entrar
              </h1>
              <p className="text-gray-600">
                Acesse sua conta para gerenciar seus anúncios
              </p>
            </div>

            {/* Form */}
            <Card className="p-8">
              <form className="space-y-6">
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

                {/* Password */}
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <Label htmlFor="password">Senha</Label>
                    <Link href="/recuperar-senha" className="text-sm text-[#D62828] hover:underline">
                      Esqueceu a senha?
                    </Link>
                  </div>
                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <Input
                      id="password"
                      type="password"
                      placeholder="Sua senha"
                      className="pl-10"
                    />
                  </div>
                </div>

                {/* Remember Me */}
                <div className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    id="remember"
                    className="cursor-pointer"
                  />
                  <Label htmlFor="remember" className="text-sm text-gray-600 cursor-pointer">
                    Lembrar de mim
                  </Label>
                </div>

                {/* Submit */}
                <Button
                  type="submit"
                  className="w-full bg-[#D62828] hover:bg-[#B91C1C] text-white h-12 text-lg"
                >
                  Entrar
                </Button>

                {/* Divider */}
                <div className="relative">
                  <div className="absolute inset-0 flex items-center">
                    <div className="w-full border-t border-gray-300"></div>
                  </div>
                  <div className="relative flex justify-center text-sm">
                    <span className="px-2 bg-white text-gray-500">ou</span>
                  </div>
                </div>

                {/* Register Link */}
                <p className="text-center text-gray-600">
                  Ainda não tem conta?{' '}
                  <Link href="/cadastro" className="text-[#D62828] hover:underline font-semibold">
                    Cadastre-se Grátis
                  </Link>
                </p>
              </form>
            </Card>

            {/* Info */}
            <div className="mt-8 bg-green-50 border border-green-200 rounded-xl p-6">
              <h3 className="font-bold text-gray-900 mb-3">🎉 Cadastro 100% Gratuito</h3>
              <p className="text-sm text-gray-700">
                Crie sua conta em menos de 2 minutos e comece a anunciar seus veículos sem pagar nada!
              </p>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
