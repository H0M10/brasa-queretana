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
    <div className="bg-[#F4F1EC] text-[#1A1715]">
      <section className="bg-[#1A1715] py-10 text-white sm:py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <span className="inline-block rounded-[2px] bg-[#8F1D1D] px-2.5 py-0.5 text-[11px] font-extrabold uppercase tracking-wider text-white">
            Logística · Santiago de Querétaro
          </span>
          <h1 className="mt-2 font-display text-[clamp(2.1rem,4.5vw,3.5rem)] font-bold uppercase leading-[1.02]">
            Envíos, Horarios y Preguntas Frecuentes
          </h1>
          <p className="mt-2 max-w-2xl text-[15px] text-white/80">
            Conoce nuestras zonas de cobertura en Querétaro, guía de descongelación y formas de pago.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-start">
          <div>
            <p className="text-[11.5px] font-extrabold uppercase tracking-wider text-[#8F1D1D]">
              Cobertura Metropolitana
            </p>
            <h2 className="mt-1 font-display text-[clamp(1.8rem,3.4vw,2.7rem)] font-bold uppercase text-[#1A1715]">
              Entregamos directo en tu domicilio
            </h2>
            <p className="mt-2 text-[15px] text-[#59524C]">
              El costo de envío depende de tu colonia. Escríbenos al{' '}
              <strong className="text-[#1A1715]">{DISPLAY_PHONE}</strong> con tu ubicación o coordina recolección previa cita.
            </p>

            <div className="mt-6 grid gap-4">
              {QUERETARO_ZONES.map((z) => (
                <div
                  key={z.zone}
                  className="rounded-[2px] border border-[#DDD6CC] bg-white p-4"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="inline-flex items-center gap-2 font-display text-[20px] font-bold uppercase text-[#1A1715]">
                      <MapPin className="h-4 w-4 text-[#8F1D1D]" />
                      {z.zone}
                    </h3>
                    <span className="rounded-[2px] bg-[#EEF5F0] px-2.5 py-0.5 text-[11px] font-extrabold text-[#1B4332]">
                      {z.eta}
                    </span>
                  </div>
                  <p className="mt-1 text-[14px] text-[#59524C]">{z.areas}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-[2px] border border-white/10 bg-[#1A1715] p-6 text-white sm:p-8">
            <p className="text-[11.5px] font-extrabold uppercase tracking-wider text-[#B8863B]">
              Atención directa
            </p>
            <h3 className="mt-1 font-display text-[28px] font-bold uppercase">
              Horarios y Contacto
            </h3>

            <div className="mt-5 space-y-4 text-[14.5px]">
              <div className="flex items-start gap-3">
                <Clock className="mt-0.5 h-5 w-5 shrink-0 text-[#B8863B]" />
                <div>
                  <p className="font-bold">Lunes a Sábado: 10:00 a.m. a 6:00 p.m.</p>
                  <p className="text-white/75">Domingo: 10:00 a.m. a 4:00 p.m.</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Truck className="mt-0.5 h-5 w-5 shrink-0 text-[#B8863B]" />
                <div>
                  <p className="font-bold">Apartados para 24 y 31 de diciembre</p>
                  <p className="text-white/75">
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
              className="mt-6 flex h-12 w-full items-center justify-center rounded-[2px] bg-[#157347] px-5 text-[14.5px] font-bold text-white transition-colors hover:bg-[#115C39]"
            >
              Cotizar envío por WhatsApp ({DISPLAY_PHONE})
            </a>
          </div>
        </div>
      </section>

      <section className="border-t border-[#DDD6CC] bg-white py-12 sm:py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6">
          <div className="text-center">
            <p className="text-[11.5px] font-extrabold uppercase tracking-wider text-[#8F1D1D]">
              Preguntas Frecuentes
            </p>
            <h2 className="mt-1 font-display text-[clamp(1.9rem,3.6vw,2.8rem)] font-bold uppercase text-[#1A1715]">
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
                  className="overflow-hidden rounded-[2px] border border-[#DDD6CC] bg-[#F4F1EC]"
                >
                  <button
                    type="button"
                    onClick={() => setOpenAccordion(isOpen ? null : topic.id)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center gap-3 px-4 py-4 text-left"
                  >
                    <Icon className="h-5 w-5 shrink-0 text-[#8F1D1D]" />
                    <span className="flex-1 font-bold text-[#1A1715]">{topic.label}</span>
                    <ChevronDown
                      className={`h-5 w-5 text-[#59524C] transition-transform ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>

                  {isOpen && (
                    <div className="space-y-3 border-t border-[#DDD6CC] bg-white px-4 py-4 text-[14px] leading-relaxed text-[#59524C]">
                      {topic.paragraphs.map((p, i) => (
                        <p key={i}>{p}</p>
                      ))}
                      {topic.bullets?.map((b, i) => (
                        <div key={i} className="pt-1">
                          <p className="font-bold text-[#1A1715]">{b.title}</p>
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
                    className={`flex flex-col items-center justify-center gap-2 rounded-[2px] border px-4 py-4 text-center transition-colors ${
                      isActive
                        ? 'border-[#8F1D1D] bg-[#FBF3F3] text-[#1A1715]'
                        : 'border-[#DDD6CC] bg-[#F4F1EC] text-[#59524C] hover:border-[#8F1D1D]/50'
                    }`}
                  >
                    <Icon
                      className={`h-5 w-5 ${isActive ? 'text-[#8F1D1D]' : 'text-[#59524C]'}`}
                    />
                    <span className="text-[13.5px] font-bold">{topic.label}</span>
                  </button>
                );
              })}
            </div>

            <div className="mt-4 rounded-[2px] border border-[#DDD6CC] bg-[#F4F1EC] p-7">
              <p className="text-[11.5px] font-extrabold uppercase tracking-wider text-[#8F1D1D]">
                {selectedTopic.eyebrow}
              </p>
              <h3 className="mt-1 font-display text-[26px] font-bold uppercase text-[#1A1715]">
                {selectedTopic.label}
              </h3>
              <div className="mt-3 space-y-3 text-[15px] leading-relaxed text-[#59524C]">
                {selectedTopic.paragraphs.map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
              </div>
              {selectedTopic.bullets?.map((b, i) => (
                <div key={i} className="mt-5 rounded-[2px] border border-[#DDD6CC] bg-white p-4">
                  <p className="font-bold text-[#1A1715]">{b.title}</p>
                  <ul className="mt-2 list-disc space-y-1 pl-5 text-[14px] text-[#59524C]">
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
                className="mt-5 inline-flex h-11 items-center rounded-[2px] bg-[#157347] px-5 text-[13.5px] font-bold text-white transition-colors hover:bg-[#115C39]"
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
