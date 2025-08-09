'use client';

import Image from "next/image";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const router = useRouter();

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    router.push("/dashboard");
  }

  return (
    <div className="min-h-screen flex">
      {/* Lado izquierdo: blanco con logo y clientes */}
      <div className="w-1/2 bg-white flex flex-col items-center justify-center">
        <Image src="/cropped-AMIQRO-LOGO-acelerando-negocios-1.png" alt="Logo de la empresa" width={220} height={220} />
        <p className="text-xs text-black mt-4 opacity-80">Proveedores de los sectores estratégicos de Querétaro</p>
        <div className="w-full max-w-xs mt-10 grid grid-cols-5 gap-4 place-items-center opacity-60">
          <Image src="/empresas/bimbo.png" alt="Bimbo" width={60} height={30} className="object-contain" />
          <Image src="/empresas/cococola.png" alt="Coca-Cola" width={60} height={30} className="object-contain" />
          <Image src="/empresas/bimbo.png" alt="Bimbo" width={60} height={30} className="object-contain" />
          <Image src="/empresas/cococola.png" alt="Coca-Cola" width={60} height={30} className="object-contain" />
          <Image src="/empresas/bimbo.png" alt="Bimbo" width={60} height={30} className="object-contain" />
          <Image src="/empresas/cococola.png" alt="Coca-Cola" width={60} height={30} className="object-contain" />
          <Image src="/empresas/bimbo.png" alt="Bimbo" width={60} height={30} className="object-contain" />
          <Image src="/empresas/cococola.png" alt="Coca-Cola" width={60} height={30} className="object-contain" />
          <Image src="/empresas/bimbo.png" alt="Bimbo" width={60} height={30} className="object-contain" />
          <Image src="/empresas/cococola.png" alt="Coca-Cola" width={60} height={30} className="object-contain" />
        </div>
      </div>
      {/* Lado derecho: negro con formulario */}
      <div className="w-1/2 bg-black flex items-center justify-center">
        <form className="w-full max-w-sm space-y-6" onSubmit={handleSubmit}>
          <h2 className="text-xl font-bold text-white mb-4">Iniciar sesión</h2>
          <div>
            <label htmlFor="email" className="block text-xs font-medium text-gray-200">Correo electrónico</label>
            <input type="email" id="email" name="email" required className="mt-1 block w-full rounded-none border border-gray-600 bg-black text-white placeholder-gray-400 focus:border-white focus:ring-white px-3 py-2 text-sm" placeholder="Ingresa tu correo" />
          </div>
          <div>
            <label htmlFor="password" className="block text-xs font-medium text-gray-200">Contraseña</label>
            <input type="password" id="password" name="password" required className="mt-1 block w-full rounded-none border border-gray-600 bg-black text-white placeholder-gray-400 focus:border-white focus:ring-white px-3 py-2 text-sm" placeholder="Ingresa tu contraseña" />
          </div>
          <button type="submit" className="w-full py-2 px-4 bg-white text-black rounded-md font-semibold hover:bg-gray-200 transition text-sm">Entrar</button>
        </form>
      </div>
    </div>
  );
}
