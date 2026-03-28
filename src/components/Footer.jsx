import React from 'react';
import { FaInstagram, FaWhatsapp, FaMapMarkerAlt, FaChevronRight } from "react-icons/fa";

const Footer = () => {
  const whatsapp1 = "https://wa.me/5515996599321";
  const whatsapp2 = "https://wa.me/5515997502085";

  return (
    <footer className="w-full bg-zinc-950 border-t border-white/5 pt-20 pb-10 font-['Montserrat'] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 relative z-10">

        {/* GRID PRINCIPAL */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20">

          {/* COLUNA 1: MARCA */}
          <div className="flex flex-col gap-6">
            <a href="#inicio" className="flex flex-col tracking-tighter group">
              <span className="text-yellow-400 font-black text-2xl leading-none transition-colors group-hover:text-white">SERRARIA</span>
              <span className="text-white font-black text-2xl leading-none">VILA SENE</span>
            </a>
            <p className="text-zinc-500 text-sm leading-relaxed font-medium uppercase tracking-tight">
              Especialistas em madeiramento para construção civil e beneficiamento de eucalipto em Buri - SP. Qualidade que sustenta sua obra.
            </p>
            <div className="flex gap-3">
              <a href="#" className="w-10 h-10 bg-zinc-900 flex items-center justify-center rounded-sm hover:bg-yellow-400 hover:text-black transition-all duration-300 border border-white/5">
                <FaInstagram size={18} />
              </a>
              <a href={whatsapp1} className="w-10 h-10 bg-zinc-900 flex items-center justify-center rounded-sm hover:bg-yellow-400 hover:text-black transition-all duration-300 border border-white/5">
                <FaWhatsapp size={18} />
              </a>
            </div>
          </div>

          {/* COLUNA 2: NAVEGAÇÃO */}
          <div>
            <h4 className="text-white font-black text-xs uppercase tracking-[0.3em] mb-8">Navegação</h4>
            <ul className="flex flex-col gap-4">
              {['Início', 'Quem Somos', 'Produtos', 'Contato'].map((item) => (
                <li key={item}>
                  <a href={`#${item.toLowerCase().replace(' ', '-')}`} className="text-zinc-500 text-[11px] font-bold uppercase tracking-widest hover:text-yellow-400 flex items-center gap-2 transition-all group">
                    <FaChevronRight className="text-[8px] opacity-0 group-hover:opacity-100 transition-all" />
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* COLUNA 3: PRODUTOS */}
          <div>
            <h4 className="text-white font-black text-xs uppercase tracking-[0.3em] mb-8">Materiais</h4>
            <ul className="flex flex-col gap-4">
              {['Vigas', 'Tábuas', 'Sarrafos', 'Caibros', 'Eucalipto Tratado'].map((item) => (
                <li key={item} className="text-zinc-500 text-[11px] font-bold uppercase tracking-widest border-l border-zinc-900 pl-4 hover:text-white transition-colors">
                  {item}
                </li>
              ))}
            </ul>
          </div>

          {/* COLUNA 4: CONTATO & LOCALIZAÇÃO */}
          <div>
            <h4 className="text-white font-black text-xs uppercase tracking-[0.3em] mb-8">Buri - SP</h4>
            <div className="flex flex-col gap-6">
              <div className="flex items-start gap-4">
                <FaMapMarkerAlt className="text-yellow-400 mt-1 shrink-0" />
                <p className="text-zinc-500 text-[11px] font-bold uppercase tracking-widest leading-relaxed">
                  Região de Sorocaba <br />
                  e Sudoeste Paulista
                </p>
              </div>

              <div className="flex flex-col gap-3">
                <a href={whatsapp1} className="bg-yellow-400 text-black font-black text-[10px] uppercase tracking-widest py-4 px-4 text-center hover:bg-white transition-colors rounded-sm">
                  Vendas 01
                </a>
                <a href={whatsapp2} className="border border-white/10 text-white font-black text-[10px] uppercase tracking-widest py-4 px-4 text-center hover:border-yellow-400 hover:text-yellow-400 transition-all rounded-sm">
                  Vendas 02
                </a>
              </div>
            </div>
          </div>

        </div>

        {/* BARRA FINAL */}
        <div className="pt-10 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-zinc-600 font-bold text-[9px] uppercase tracking-[0.5em]">
            © 2024 SERRARIA VILA SENE • TODOS OS DIREITOS RESERVADOS.
          </p>
          <div className="flex items-center gap-2">
            <span className="text-zinc-700 font-bold text-[9px] uppercase tracking-widest">Desenvolvido por</span>
            <span className="text-zinc-400 font-black text-[9px] uppercase tracking-widest border-b border-yellow-400 pb-0.5">Linkcon</span>
          </div>
        </div>
      </div>

      {/* MARCA D'ÁGUA GIGANTE - FONTE MONTSERRAT BLACK (RETA) */}
      <div className="absolute left-1/2 -translate-x-1/2 bottom-[-20px] text-[150px] md:text-[280px] font-black text-white/[0.02] tracking-tighter leading-none pointer-events-none select-none uppercase z-0">
        VILA SENE
      </div>
    </footer>
  );
};

export default Footer;