import React from 'react';
import { FaMapMarkerAlt, FaClock, FaDirections, FaPhoneAlt } from 'react-icons/fa';

const Localizacao = () => {
  // Link para o botão de GPS
  const googleMapsLink = "https://maps.app.goo.gl/1pWcSqherYBchYnW7";

  // URL de incorporação do Google Maps
  const mapEmbedUrl = "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d116817.472018683!2d-48.67384785!3d-23.79916665!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x94c59573887c10df%3A0xc3f7a473070d6c0b!2sBuri%20-%20SP!5e0!3m2!1spt-BR!2sbr!4v1710450000000!5m2!1spt-BR!2sbr";

  return (
    <section id="contato" className="w-full py-20 bg-zinc-950 font-['Montserrat'] overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">

        {/* TÍTULO DA SEÇÃO - MONTSERRAT BLACK */}
        <div className="mb-16 border-l-4 border-yellow-400 pl-6">
          <span className="text-yellow-400 font-bold text-[10px] uppercase tracking-[0.5em] block mb-2">
            Localização Física
          </span>
          <h2 className="text-4xl md:text-7xl font-black text-white uppercase tracking-tighter leading-[0.9]">
            ONDE <br /> <span className="text-zinc-800" style={{ WebkitTextStroke: '1px #3f3f46' }}>ESTAMOS</span>
          </h2>
        </div>

        <div className="grid lg:grid-cols-12 gap-8 items-stretch">

          {/* COLUNA DE INFORMAÇÕES */}
          <div className="lg:col-span-5 flex flex-col gap-4">

            <div className="bg-zinc-900/30 border border-white/5 p-8 md:p-10 rounded-sm flex-1">
              <div className="space-y-10">

                {/* Endereço */}
                <div className="flex items-start gap-5">
                  <div className="w-12 h-12 bg-yellow-400 flex items-center justify-center rounded-sm shrink-0 shadow-[0_0_20px_rgba(250,204,21,0.2)]">
                    <FaMapMarkerAlt className="text-black text-xl" />
                  </div>
                  <div>
                    <h4 className="text-white font-black text-xs uppercase tracking-widest mb-2">Endereço Unidade Buri</h4>
                    <p className="text-zinc-400 text-sm leading-relaxed font-medium uppercase tracking-tight">
                      Buri - São Paulo<br />
                      Atendimento em toda a região
                    </p>
                  </div>
                </div>

                {/* Horário */}
                <div className="flex items-start gap-5">
                  <div className="w-12 h-12 bg-zinc-900 flex items-center justify-center rounded-sm shrink-0 border border-white/10">
                    <FaClock className="text-yellow-400 text-xl" />
                  </div>
                  <div>
                    <h4 className="text-white font-black text-xs uppercase tracking-widest mb-2">Horário Comercial</h4>
                    <p className="text-zinc-400 text-sm font-medium uppercase tracking-tight">
                      Segunda a Sexta: 08h às 17h<br />
                      Sábado: Sob consulta
                    </p>
                  </div>
                </div>

                {/* Telefone */}
                <div className="flex items-start gap-5">
                  <div className="w-12 h-12 bg-zinc-900 flex items-center justify-center rounded-sm shrink-0 border border-white/10">
                    <FaPhoneAlt className="text-yellow-400 text-xl" />
                  </div>
                  <div>
                    <h4 className="text-white font-black text-xs uppercase tracking-widest mb-2">Fale Conosco</h4>
                    <p className="text-zinc-400 text-sm font-medium uppercase tracking-tight">
                      (15) 99605-9894
                    </p>
                  </div>
                </div>

              </div>

              {/* Botão de Direções Estilo Banner */}
              <a
                href={googleMapsLink}
                target="_blank"
                rel="noreferrer"
                className="mt-12 flex items-center justify-center gap-4 w-full py-6 bg-yellow-400 text-black font-black text-[11px] uppercase tracking-[0.2em] hover:bg-white transition-all duration-500 rounded-sm"
              >
                <FaDirections size={20} />
                Traçar Rota no GPS
              </a>
            </div>

          </div>

          {/* COLUNA DO MAPA - DARK MODE FILTER */}
          <div className="lg:col-span-7 min-h-[450px] relative">
            <div className="w-full h-full border border-white/5 rounded-sm overflow-hidden grayscale-map shadow-2xl">
              <iframe
                title="Serraria Vila Sene Localização"
                src={mapEmbedUrl}
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </div>
          </div>

        </div>
      </div>

      {/* Estilo para manter o mapa no tema escuro do site */}
      <style dangerouslySetInnerHTML={{
        __html: `
        .grayscale-map iframe {
          filter: grayscale(1) invert(0.92) contrast(1.1);
        }
      `}} />
    </section>
  );
};

export default Localizacao;