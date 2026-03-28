import React from 'react';
import { FaTruck, FaCreditCard, FaBolt } from "react-icons/fa";

const NavBar = () => {
  const diferenciais = [
    {
      icon: <FaTruck />,
      titulo: "FRETE PARA TODA A REGIÃO DE BURI SP",
      desc: "Logística ágil e segura"
    },
    {
      icon: <FaCreditCard />,
      titulo: "ATÉ 12X NO CARTÃO",
      desc: "Parcelamento facilitado"
    },
    {
      icon: <FaBolt />,
      titulo: "ATENDIMENTO RÁPIDO",
      desc: "Resposta imediata"
    }
  ];

  return (
    <section className="w-full bg-yellow-400 py-4 font-['Montserrat'] overflow-hidden border-b border-black/5">
      <div className="max-w-7xl mx-auto px-6">

        {/* Container do Carrossel (Mobile) / Grid (Desktop) */}
        {/* snap-x snap-mandatory: faz os cards pararem no centro ao deslizar no mobile */}
        <div className="flex overflow-x-auto md:grid md:grid-cols-3 gap-4 snap-x snap-mandatory no-scrollbar pb-2 md:pb-0">

          {diferenciais.map((item, index) => (
            <div
              key={index}
              className="min-w-[90%] md:min-w-full snap-center bg-black/5 border border-black/10 p-4 flex items-center gap-4 rounded-xl transition-all hover:bg-black/10"
            >
              {/* Ícone em Círculo Preto - Estilo Industrial */}
              <div className="flex-shrink-0 w-12 h-12 bg-black rounded-full flex items-center justify-center shadow-lg">
                <span className="text-yellow-400 text-xl">
                  {item.icon}
                </span>
              </div>

              {/* Textos dos Cards - Fonte Montserrat Black (Igual ao Banner) */}
              <div className="flex flex-col">
                <h4 className="text-black font-black text-[10px] md:text-[11px] uppercase tracking-wider leading-tight">
                  {item.titulo}
                </h4>
                <p className="text-black/60 font-bold text-[9px] uppercase tracking-widest mt-1">
                  {item.desc}
                </p>
              </div>
            </div>
          ))}

        </div>

        {/* Indicador visual apenas para o Mobile */}
        <div className="flex justify-center gap-1.5 mt-4 md:hidden">
          <div className="w-8 h-1 bg-black/20 rounded-full"></div>
          <div className="w-2 h-1 bg-black/10 rounded-full"></div>
          <div className="w-2 h-1 bg-black/10 rounded-full"></div>
        </div>
      </div>
    </section>
  );
};

export default NavBar;