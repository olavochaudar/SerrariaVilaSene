import React from 'react';

const Job = () => {
  const produtos = ['Vigas', 'Tábuas', 'Sarrafos', 'Caibros', 'Pranchas', 'Palanques', 'Eucalipto', 'Madeiramento'];

  return (
    <section id="produtos" className="relative w-full py-12 md:py-20 bg-zinc-950 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-8 relative z-10">

        {/* Cabeçalho Robusto */}
        <div className="flex flex-col mb-12 border-l-4 border-yellow-400 pl-6">
          <span className="text-yellow-400 font-bold text-[10px] md:text-xs uppercase tracking-[0.5em] mb-2">
            Alta Resistência
          </span>
          <h2 className="text-4xl md:text-7xl font-black text-white uppercase tracking-tighter leading-[0.9]">
            NOSSO <br /> <span className="text-zinc-800" style={{ WebkitTextStroke: '1px #3f3f46' }}>TRABALHO</span>
          </h2>
        </div>

        {/* Carrossel de Itens */}
        <div className="relative w-full mb-16 overflow-hidden">
          <div className="flex w-max animate-scroll gap-4">
            {[...produtos, ...produtos].map((item, index) => (
              <div key={index} className="px-10 py-6 bg-zinc-900/30 border border-white/5 rounded-lg">
                <span className="text-white font-black text-xl md:text-3xl uppercase tracking-tighter">
                  {item}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Card Principal Estilo Banner */}
        <div className="bg-gradient-to-br from-zinc-900 to-zinc-950 border border-white/5 p-8 md:p-16 relative overflow-hidden rounded-2xl">
          {/* Marca d'água SENE */}
          <div className="absolute -right-6 -bottom-6 text-[120px] md:text-[200px] font-black text-white/[0.02] tracking-tighter leading-none">
            SENE
          </div>

          <div className="relative z-10 grid lg:grid-cols-2 gap-10 items-center">
            <div>
              <h3 className="text-white font-black text-3xl md:text-5xl uppercase tracking-tighter mb-4 leading-none">
                EUCALIPTO <br />
                <span className="text-yellow-400">PLAINA DE MADEIRA & CORTE</span>
              </h3>
              <p className="text-zinc-400 text-base md:text-lg leading-relaxed font-light">
                Cortes milimétricos e beneficiamento sob medida para sua obra não parar. Nossa madeira une a resistência da natureza com a precisão industrial.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <div className="flex-1 bg-zinc-950 p-6 rounded-xl border border-white/5">
                <span className="text-yellow-400 font-black text-3xl leading-none">01</span>
                <p className="text-white font-bold text-[10px] uppercase tracking-widest mt-1">Durabilidade</p>
              </div>
              <div className="flex-1 bg-zinc-950 p-6 rounded-xl border border-white/5">
                <span className="text-yellow-400 font-black text-3xl leading-none">02</span>
                <p className="text-white font-bold text-[10px] uppercase tracking-widest mt-1">Sob Medida</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Job;