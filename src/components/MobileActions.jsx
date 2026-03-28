import React from 'react';

const MobileActions = () => {
  const whatsapp1 = "https://wa.me/5515996599321";
  const googleMaps = "https://www.google.com/maps/dir//Serraria+Vila+Sene"; // Ajuste seu link real

  return (
    <div className="fixed bottom-0 left-0 w-full h-20 bg-zinc-950/80 backdrop-blur-xl border-t border-white/5 flex items-center justify-around z-[200] md:hidden px-4 pb-2">

      {/* BOTÃO ORÇAMENTO (WHATSAPP) */}
      <a
        href={whatsapp1}
        target="_blank"
        className="flex flex-col items-center justify-center gap-1.5 flex-1 group"
      >
        <div className="w-10 h-10 bg-yellow-400 rounded-xl flex items-center justify-center shadow-[0_0_20px_rgba(250,204,21,0.3)] group-active:scale-90 transition-transform">
          <svg className="w-5 h-5 text-black" fill="currentColor" viewBox="0 0 24 24">
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.445 0 .062 5.383.059 11.992c0 2.113.551 4.176 1.595 5.996L0 24l6.15-1.612a11.834 11.834 0 005.891 1.569h.005c6.605 0 11.988-5.383 11.991-11.992a11.773 11.773 0 00-3.488-8.482z" />
          </svg>
        </div>
        <span className="text-yellow-400 font-black text-[10px] uppercase tracking-[0.15em] mt-1">Orçamento</span>
      </a>

      {/* BOTÃO LOCALIZAÇÃO */}
      <a
        href={googleMaps}
        target="_blank"
        className="flex flex-col items-center justify-center gap-1.5 flex-1 group"
      >
        <div className="w-10 h-10 bg-zinc-900 rounded-xl flex items-center justify-center border border-white/5 group-active:scale-90 transition-transform">
          <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2">
            <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
            <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
          </svg>
        </div>
        <span className="text-white font-black text-[10px] uppercase tracking-[0.15em] mt-1">Onde Estamos</span>
      </a>

      {/* BOTÃO LIGAR */}
      <a
        href="tel:15996599321"
        className="flex flex-col items-center justify-center gap-1.5 flex-1 group"
      >
        <div className="w-10 h-10 bg-zinc-900 rounded-xl flex items-center justify-center border border-white/5 group-active:scale-90 transition-transform">
          <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2">
            <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
          </svg>
        </div>
        <span className="text-white font-black text-[10px] uppercase tracking-[0.15em] mt-1">Ligar Agora</span>
      </a>

    </div>
  );
};

export default MobileActions;