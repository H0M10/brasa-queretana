import { useState } from 'react';
import { ChevronDown, Clock, MapPin, ShieldCheck, Truck, Wallet } from 'lucide-react';
import { FAQ_TOPICS, QUERETARO_ZONES } from '../data/catalog';
import { buildWhatsAppUrl, DISPLAY_PHONE } from '../lib/whatsapp';

export function InfoPage() {
  const [activeTab, setActiveTab] = useState(FAQ_TOPICS[0].id);
  const [openAccordion, setOpenAccordion] = useState<string | null>(FAQ_TOPICS[0].id);

  const selectedTopic =
    FAQ_TOPICS.find((t) => t.id === activeTab) ?? FAQ_TOPICS[0];

  const getIcon = (id: string) => {
    if (id === 'productos') return ShieldCheck;
    if (id === 'envios') return Truck;
    return Wallet;
  };

  return (
    <div className="bg-[#F7F5F2] text-[#181412]">
      <section className="bg-[#181412] py-10 text-white sm:py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <span className="inline-block rounded-md bg-[#C41E1E] px-2.5 py-0.5 text-[11px] font-extrabold uppercase tracking-wider text-white">
            Logística · Santiago de Querétaro
          </span>
          <h1 className="mt-2 font-display text-[clamp(2.1rem,4.5vw,3.5rem)] font-bold uppercase leading-[1.02]">
            Envíos, Horarios y Preguntas Frecuentes
          </h1>
          <p className="mt-2 max-w-2xl text-[15px] text-[#D6CFC7]">
            Conoce nuestras zonas de cobertura en Querétaro, guía de descongelación y formas de pago.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-start">
          <div>
            <p className="text-[11.5px] font-extrabold uppercase tracking-wider text-[#C41E1E]">
              Cobertura Metropolitana
            </p>
            <h2 className="mt-1 font-display text-[clamp(1.8rem,3.4vw,2.7rem)] font-bold uppercase text-[#181412]">
              Entregamos directo en tu domicilio
            </h2>
            <p className="mt-2 text-[15px] text-[#57514C]">
              El costo de envío depende de tu colonia. Escríbenos al{' '}
              <strong className="text-[#181412]">{DISPLAY_PHONE}</strong> con tu ubicación o coordina recolección previa cita.
            </p>

            <div className="mt-6 grid gap-4">
              {QUERETARO_ZONES.map((z) => (
                <div
                  key={z.zone}
                  className="rounded-2xl border border-[#E5E0D8] bg-white p-4 shadow-xs"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="inline-flex items-center gap-2 font-display text-[20px] font-bold uppercase text-[#181412]">
                      <MapPin className="h-4 w-4 text-[#C41E1E]" />
                      {z.zone}
                    </h3>
                    <span className="rounded-full bg-[#DCFCE7] px-3 py-0.5 text-[11px] font-extrabold text-[#14532D]">
                      {z.eta}
                    </span>
                  </div>
                  <p className="mt-1 text-[14px] text-[#57514C]">{z.areas}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-2xl bg-[#181412] p-6 text-white sm:p-8">
            <p className="text-[11.5px] font-extrabold uppercase tracking-wider text-[#FBBF24]">
              Atención directa
            </p>
            <h3 className="mt-1 font-display text-[28px] font-bold uppercase">
              Horarios y Contacto
            </h3>

            <div className="mt-5 space-y-4 text-[14.5px]">
              <div className="flex items-start gap-3">
                <Clock className="mt-0.5 h-5 w-5 shrink-0 text-[#FBBF24]" />
                <div>
                  <p className="font-bold">Lunes a Sábado: 10:00 a.m. a 6:00 p.m.</p>
                  <p className="text-[#D6CFC7]">Domingo: 10:00 a.m. a 4:00 p.m.</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Truck className="mt-0.5 h-5 w-5 shrink-0 text-[#FBBF24]" />
                <div>
                  <p className="font-bold">Apartados para 24 y 31 de diciembre</p>
                  <p className="text-[#D6CFC7]">
                    Te recomendamos apartar tus paquetes navideños con 3 a 5 días de anticipación.
                  </p>
                </div>
              </div>
            </div>

            <a
              href={buildWhatsAppUrl(
                'Hola Brasa Queretana, quiero cotizar el envío a mi colonia en Querétaro.'
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 flex h-12 w-full items-center justify-center rounded-xl bg-[#16A34A] px-5 text-[14.5px] font-bold text-white hover:bg-[#15803D]"
            >
              Cotizar envío por WhatsApp ({DISPLAY_PHONE})
            </a>
          </div>
        </div>
      </section>

      <section className="border-t border-[#E5E0D8] bg-white py-12 sm:py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6">
          <div className="text-center">
            <p className="text-[11.5px] font-extrabold uppercase tracking-wider text-[#C41E1E]">
              Preguntas Frecuentes
            </p>
            <h2 className="mt-1 font-display text-[clamp(1.9rem,3.6vw,2.8rem)] font-bold uppercase text-[#181412]">
              Todo claro antes de pedir
            </h2>
          </div>

          <div className="mt-8 space-y-3 sm:hidden">
            {FAQ_TOPICS.map((topic) => {
              const Icon = getIcon(topic.id);
              const isOpen = openAccordion === topic.id;
              return (
                <div
                  key={topic.id}
                  className="overflow-hidden rounded-xl border border-[#E5E0D8] bg-[#F7F5F2]"
                >
                  <button
                    type="button"
                    onClick={() => setOpenAccordion(isOpen ? null : topic.id)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center gap-3 px-4 py-4 text-left"
                  >
                    <Icon className="h-5 w-5 shrink-0 text-[#C41E1E]" />
                    <span className="flex-1 font-bold text-[#181412]">{topic.label}</span>
                    <ChevronDown
                      className={`h-5 w-5 text-[#57514C] transition-transform ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>

                  {isOpen && (
                    <div className="space-y-3 border-t border-[#E5E0D8] bg-white px-4 py-4 text-[14px] leading-relaxed text-[#57514C]">
                      {topic.paragraphs.map((p, i) => (
                        <p key={i}>{p}</p>
                      ))}
                      {topic.bullets?.map((b, i) => (
                        <div key={i} className="pt-1">
                          <p className="font-bold text-[#181412]">{b.title}</p>
                          <ul className="mt-1 list-disc space-y-1 pl-5">
                            {b.items.map((item, j) => (
                              <li key={j}>{item}</li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <div className="mt-8 hidden sm:block">
            <div className="grid grid-cols-3 gap-3">
              {FAQ_TOPICS.map((topic) => {
                const Icon = getIcon(topic.id);
                const isActive = topic.id === selectedTopic.id;
                return (
                  <button
                    key={topic.id}
                    type="button"
                    onClick={() => setActiveTab(topic.id)}
                    className={`flex flex-col items-center justify-center gap-2 rounded-xl border px-4 py-4 text-center transition-colors ${
                      isActive
                        ? 'border-[#C41E1E] bg-[#FEF2F2] text-[#181412]'
                        : 'border-[#E5E0D8] bg-[#F7F5F2] text-[#57514C] hover:border-[#C41E1E]/40'
                    }`}
                  >
                    <Icon
                      className={`h-5 w-5 ${isActive ? 'text-[#C41E1E]' : 'text-[#57514C]'}`}
                    />
                    <span className="text-[13.5px] font-bold">{topic.label}</span>
                  </button>
                );
              })}
            </div>

            <div className="mt-4 rounded-2xl border border-[#E5E0D8] bg-[#F7F5F2] p-7">
              <p className="text-[11.5px] font-extrabold uppercase tracking-wider text-[#C41E1E]">
                {selectedTopic.eyebrow}
              </p>
              <h3 className="mt-1 font-display text-[26px] font-bold uppercase text-[#181412]">
                {selectedTopic.label}
              </h3>
              <div className="mt-3 space-y-3 text-[15px] leading-relaxed text-[#57514C]">
                {selectedTopic.paragraphs.map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
              </div>
              {selectedTopic.bullets?.map((b, i) => (
                <div key={i} className="mt-5 rounded-xl border border-[#E5E0D8] bg-white p-4">
                  <p className="font-bold text-[#181412]">{b.title}</p>
                  <ul className="mt-2 list-disc space-y-1 pl-5 text-[14px] text-[#57514C]">
                    {b.items.map((item, j) => (
                      <li key={j}>{item}</li>
                    ))}
                  </ul>
                </div>
              ))}
              <a
                href={buildWhatsAppUrl(selectedTopic.whatsappPrompt)}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex h-11 items-center rounded-xl bg-[#16A34A] px-5 text-[13.5px] font-bold text-white hover:bg-[#15803D]"
              >
                Preguntar por WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
