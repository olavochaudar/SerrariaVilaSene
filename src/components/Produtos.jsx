import React from 'react';

const Produtos = () => {
  const whatsappLink = "https://wa.me/5515996059894";

  const listaProdutos = [
    {
      nome: 'Vigas',
      img: 'Vigas.jpeg',
      desc: 'Madeiramento estrutural de alta resistência.'
    },
    {
      nome: 'Tábuas',
      img: 'Tabuas.jpeg',
      desc: 'Versatilidade e acabamento para sua construção.'
    },
    {
      nome: 'Sarrafos',
      img: 'Sarrafos.jpeg',
      desc: 'Precisão e qualidade para telhados e fôrmas.'
    },
    {
      nome: 'Balancinho',
      img: 'balancinho.jpeg',
      desc: 'Segurança e durabilidade em cada peça.'
    }
  ];

  return (
    <section id="produtos" className="w-full py-20 bg-zinc-950 font-['Montserrat']">
      <div className="max-w-7xl mx-auto px-6">

        {/* Cabeçalho da Seção */}
        <div className="mb-16 border-l-4 border-yellow-400 pl-6">
          <span className="text-yellow-400 font-bold text-[10px] md:text-xs uppercase tracking-[0.5em] block mb-2">
            Catálogo Completo
          </span>
          <h2 className="text-4xl md:text-7xl font-black text-white uppercase tracking-tighter leading-none">
            NOSSOS <br /> <span className="text-zinc-800" style={{ WebkitTextStroke: '1px #3f3f46' }}>PRODUTOS</span>
          </h2>
        </div>

        {/* Grid de Produtos */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {listaProdutos.map((produto, index) => (
            <div
              key={index}
              className="group bg-zinc-900 border border-white/5 overflow-hidden rounded-sm transition-all duration-500 hover:border-yellow-400/50"
            >
              {/* Container da Imagem com Zoom */}
              <div className="relative h-72 overflow-hidden">
                <img
                  src={produto.img}
                  alt={produto.nome}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                {/* Overlay Gradiente */}
                <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-transparent to-transparent opacity-60"></div>
              </div>

              {/* Informações do Produto */}
              <div className="p-6">
                <h3 className="text-white font-black text-xl uppercase tracking-tighter mb-2">
                  {produto.nome}
                </h3>
                <p className="text-zinc-400 text-xs leading-relaxed mb-6 h-10 overflow-hidden">
                  {produto.desc}
                </p>

                {/* Botão de Orçamento */}
                <a
                  href={whatsappLink}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-block w-full text-center py-3 bg-zinc-800 text-yellow-400 font-black text-[10px] uppercase tracking-widest border border-zinc-700 hover:bg-yellow-400 hover:text-black transition-all duration-300"
                >
                  Orçar via WhatsApp
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* Rodapé da seção */}
        <div className="mt-16 text-center">
          <p className="text-zinc-600 text-[10px] font-bold uppercase tracking-[0.4em]">
            Serraria Vila Sene • Buri SP
          </p>
        </div>
      </div>
    </section>
  );
};

export default Produtos;