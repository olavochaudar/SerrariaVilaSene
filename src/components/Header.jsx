import React, { useState } from 'react';

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);

  const menuItems = [
    { nome: 'Início', id: 'inicio' },
    { nome: 'Quem somos', id: 'quem-somos' },
    { nome: 'Produtos', id: 'produtos' },
    { nome: 'Contato', id: 'contato' },
  ];

  const whatsapp1 = "https://wa.me/5515996059894";
  const whatsapp2 = "https://wa.me/5515997502085";

  return (
    <nav className="fixed top-0 left-0 w-full h-16 md:h-20 bg-zinc-950/95 backdrop-blur-md border-b border-white/5 z-[250] font-['Montserrat']">
      <div className="max-w-7xl mx-auto h-full px-6 flex items-center justify-between">

        {/* LOGO */}
        <div className="z-[300]">
          <a href="#inicio" className="flex flex-col tracking-tighter">
            <span className="text-yellow-400 font-black text-base md:text-lg leading-none">SERRARIA</span>
            <span className="text-white font-black text-base md:text-lg leading-none">VILA SENE</span>
          </a>
        </div>

        {/* BOTÃO DISPARADOR (HAMBURGUER) */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="z-[300] flex items-center gap-3 group focus:outline-none"
        >
          <span className="text-zinc-500 text-[10px] font-bold uppercase tracking-[0.3em] group-hover:text-white transition-colors hidden sm:block">
            {isOpen ? 'FECHAR' : 'MENU'}
          </span>
          <div className="w-10 h-10 bg-zinc-900 rounded-full flex flex-col items-center justify-center gap-1 border border-white/5 transition-all group-hover:border-yellow-400/50">
            <div className={`h-[2px] bg-yellow-400 transition-all duration-300 ${isOpen ? 'rotate-45 translate-y-[3px] w-5' : 'w-5'}`}></div>
            <div className={`h-[2px] bg-yellow-400 transition-all duration-300 ${isOpen ? '-rotate-45 -translate-y-[3px] w-5' : 'w-3 self-end mr-2.5'}`}></div>
          </div>
        </button>
      </div>

      {/* MENU LATERAL (SIDE DRAWER) */}
      <div className={`
        fixed top-0 right-0 w-[85%] sm:w-[400px] h-screen bg-zinc-950 border-l border-white/5 transition-transform duration-700 cubic-bezier(0.77, 0, 0.175, 1) z-[280] overflow-y-auto no-scrollbar
        ${isOpen ? 'translate-x-0' : 'translate-x-full'}
      `}>
        {/* Marca d'água interna no menu */}
        <div className="absolute top-1/2 left-0 -translate-y-1/2 -rotate-90 text-[120px] font-black text-white/[0.02] pointer-events-none select-none tracking-tighter uppercase whitespace-nowrap">
          VILA SENE
        </div>

        <div className="flex flex-col min-h-full pt-32 pb-12 px-10 relative z-10">

          {/* SEÇÃO DE NAVEGAÇÃO */}
          <div className="mb-16">
            <p className="text-yellow-400 font-bold text-[10px] uppercase tracking-[0.5em] mb-10 opacity-50">Explorar</p>
            <nav className="flex flex-col gap-6">
              {menuItems.map((item, index) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={() => setIsOpen(false)}
                  className="group flex items-center text-zinc-100 hover:text-yellow-400 text-3xl font-black uppercase tracking-tighter transition-all duration-300"
                >
                  <span className="text-[12px] font-bold text-zinc-700 group-hover:text-yellow-400 mr-4 transition-colors">0{index + 1}</span>
                  {item.nome}
                </a>
              ))}
            </nav>
          </div>

          {/* SEÇÃO DE CONTATOS */}
          <div className="mt-auto pt-10 border-t border-white/5">
            <p className="text-zinc-600 text-[10px] font-bold uppercase tracking-[0.4em] mb-6">Orçamentos Rápidos</p>

            <div className="grid gap-4">
              <a
                href={whatsapp1}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-between bg-yellow-400 px-6 py-5 rounded-sm transition-all hover:bg-white group"
              >
                <div className="flex flex-col">
                  <span className="text-black font-black text-xs uppercase tracking-widest">Vendas 01</span>
                  <span className="text-black/50 text-[9px] font-bold uppercase mt-1">Diretoria / Orçamentos</span>
                </div>
                <span className="text-black text-xl group-hover:translate-x-1 transition-transform">→</span>
              </a>

              <a
                href={whatsapp2}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-between border border-white/10 px-6 py-5 rounded-sm transition-all hover:border-yellow-400 group"
              >
                <div className="flex flex-col">
                  <span className="text-white group-hover:text-yellow-400 font-black text-xs uppercase tracking-widest transition-colors">Vendas 02</span>
                  <span className="text-zinc-500 text-[9px] font-bold uppercase mt-1">Logística / Pedidos</span>
                </div>
                <span className="text-white group-hover:text-yellow-400 text-xl group-hover:translate-x-1 transition-transform transition-colors">→</span>
              </a>
            </div>

            {/* Redes Sociais */}
            <div className="mt-10 flex justify-center gap-8 border-t border-white/5 pt-8">
              <a href="#" className="text-zinc-500 hover:text-white text-[11px] font-bold uppercase tracking-widest transition-colors">Instagram</a>
              <a href="#" className="text-zinc-500 hover:text-white text-[11px] font-bold uppercase tracking-widest transition-colors">WhatsApp 01</a>
            </div>
          </div>
        </div>
      </div>

      {/* OVERLAY ESCURO COM BLUR */}
      {isOpen && (
        <div
          onClick={() => setIsOpen(false)}
          className="fixed inset-0 bg-black/70 backdrop-blur-sm z-[270] transition-all duration-500"
        />
      )}
    </nav>
  );
};

export default Header;