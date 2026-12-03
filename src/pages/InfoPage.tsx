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
    <div className="bg-[#F6EFE4] text-[#1C1613]">
      {/* Cabecera */}
      <section className="border-b border-[#1C1613]/15 bg-[#14100E] py-12 text-[#F7F1E7] sm:py-16">
        <div className="mx-auto max-w-[120rem] px-5 sm:px-8 lg:px-12">
          <p className="font-condensed text-[12px] font-semibold uppercase tracking-[0.26em] text-[#C6933E]">
            Logística y Atención · Santiago de Querétaro
          </p>
          <h1 className="mt-2 font-display text-[clamp(2.3rem,5vw,4rem)] font-semibold leading-[1.02]">
            Envíos, Horarios y Preguntas Frecuentes
          </h1>
          <p className="mt-3 max-w-2xl text-[15.5px] leading-relaxed text-[#C2B6A6]">
            Todo lo que necesitas saber antes de apartar tu carne asada o cena navideña con entrega a domicilio en Querétaro.
          </p>
        </div>
      </section>

      {/* Cobertura en Querétaro */}
      <section className="mx-auto max-w-[120rem] px-5 py-12 sm:px-8 sm:py-16 lg:px-12">
        <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-start">
          <div>
            <p className="font-condensed text-[12px] font-bold uppercase tracking-[0.24em] text-[#A8281C]">
              Zonas de entrega
            </p>
            <h2 className="mt-2 font-display text-[clamp(1.9rem,3.6vw,2.9rem)] font-semibold leading-tight text-[#1C1613]">
              Entregamos directo en tu domicilio en Querétaro
            </h2>
            <p className="mt-3 text-[15.5px] leading-relaxed text-[#5C4F46]">
              El costo de envío depende de tu colonia. Envíanos tu ubicación o código postal por WhatsApp al <strong>{DISPLAY_PHONE}</strong> y te confirmamos tarifa y ventana de entrega. También podemos coordinar punto de recolección previa cita.
            </p>

            <div className="mt-6 grid gap-4">
              {QUERETARO_ZONES.map((z) => (
                <div
                  key={z.zone}
                  className="rounded-xl border border-[#1C1613]/14 bg-[#EDE3D3]/70 p-4"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="inline-flex items-center gap-2 font-display text-[21px] font-semibold text-[#1C1613]">
                      <MapPin className="h-4 w-4 text-[#A8281C]" />
                      {z.zone}
                    </h3>
                    <span className="rounded-full bg-[#1E3F31] px-3 py-0.5 font-condensed text-[11px] font-semibold uppercase tracking-[0.14em] text-[#F7F1E7]">
                      {z.eta}
                    </span>
                  </div>
                  <p className="mt-1.5 text-[14px] text-[#5C4F46]">{z.areas}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-[#1C1613]/15 bg-[#14100E] p-6 text-[#F7F1E7] sm:p-8">
            <p className="font-condensed text-[12px] font-semibold uppercase tracking-[0.24em] text-[#C6933E]">
              Atención directa
            </p>
            <h3 className="mt-2 font-display text-[28px] font-semibold">
              Horarios y Contacto
            </h3>

            <div className="mt-6 space-y-5 text-[15px]">
              <div className="flex items-start gap-3">
                <Clock className="mt-0.5 h-5 w-5 shrink-0 text-[#C6933E]" />
                <div>
                  <p className="font-semibold text-[#F7F1E7]">
                    Lunes a Sábado: 10:00 a.m. a 6:00 p.m.
                  </p>
                  <p className="mt-0.5 text-[#C2B6A6]">
                    Domingo: 10:00 a.m. a 4:00 p.m.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Truck className="mt-0.5 h-5 w-5 shrink-0 text-[#C6933E]" />
                <div>
                  <p className="font-semibold text-[#F7F1E7]">
                    Entregas programadas y mismo día
                  </p>
                  <p className="mt-0.5 text-[#C2B6A6]">
                    Para cenas del 24 y 31 de diciembre aparta con anticipación y asegura tus cortes favoritos.
                  </p>
                </div>
              </div>
            </div>

            <a
              href={buildWhatsAppUrl(
                'Hola Brasa Queretana, quiero cotizar el costo de envío a mi colonia en Querétaro.'
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-7 flex h-12 w-full items-center justify-center rounded-full bg-[#1F9D55] px-6 text-[15px] font-bold text-white transition-colors hover:bg-[#198245]"
            >
              Cotizar envío por WhatsApp ({DISPLAY_PHONE})
            </a>
          </div>
        </div>
      </section>

      {/* Dudas interactivas */}
      <section className="border-t border-[#1C1613]/12 bg-[#EDE3D3] py-14 sm:py-20">
        <div className="mx-auto max-w-4xl px-5 sm:px-8">
          <div className="text-center">
            <p className="font-condensed text-[12px] font-bold uppercase tracking-[0.26em] text-[#A8281C]">
              Preguntas Frecuentes
            </p>
            <h2 className="mt-2 font-display text-[clamp(2rem,4vw,3.1rem)] font-semibold text-[#1C1613]">
              Resuelve tus dudas antes de pedir
            </h2>
          </div>

          {/* Acordeón en móvil */}
          <div className="mt-8 space-y-3 sm:hidden">
            {FAQ_TOPICS.map((topic) => {
              const Icon = getIcon(topic.id);
              const isOpen = openAccordion === topic.id;
              return (
                <div
                  key={topic.id}
                  className="overflow-hidden rounded-xl border border-[#1C1613]/15 bg-[#F6EFE4]"
                >
                  <button
                    type="button"
                    onClick={() => setOpenAccordion(isOpen ? null : topic.id)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center gap-3 px-4 py-4 text-left"
                  >
                    <Icon className="h-5 w-5 shrink-0 text-[#A8281C]" />
                    <span className="flex-1 font-semibold text-[#1C1613]">
                      {topic.label}
                    </span>
                    <ChevronDown
                      className={`h-5 w-5 text-[#5C4F46] transition-transform ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>

                  {isOpen && (
                    <div className="space-y-3 border-t border-[#1C1613]/12 px-4 py-4 text-[14.5px] leading-relaxed text-[#5C4F46]">
                      {topic.paragraphs.map((p, i) => (
                        <p key={i}>{p}</p>
                      ))}
                      {topic.bullets?.map((b, i) => (
                        <div key={i} className="pt-2">
                          <p className="font-semibold text-[#1C1613]">{b.title}</p>
                          <ul className="mt-1.5 list-disc space-y-1 pl-5">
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

          {/* Pestañas en tablet/desktop */}
          <div className="mt-10 hidden sm:block">
            <div className="grid grid-cols-3 gap-3">
              {FAQ_TOPICS.map((topic) => {
                const Icon = getIcon(topic.id);
                const isActive = topic.id === selectedTopic.id;
                return (
                  <button
                    key={topic.id}
                    type="button"
                    onClick={() => setActiveTab(topic.id)}
                    className={`flex flex-col items-center justify-center gap-2.5 rounded-xl border px-4 py-5 text-center transition-colors ${
                      isActive
                        ? 'border-[#A8281C] bg-[#F6EFE4] text-[#1C1613] shadow-sm'
                        : 'border-[#1C1613]/12 bg-[#F6EFE4]/55 text-[#5C4F46] hover:border-[#A8281C]/45'
                    }`}
                  >
                    <Icon
                      className={`h-6 w-6 ${
                        isActive ? 'text-[#A8281C]' : 'text-[#5C4F46]'
                      }`}
                    />
                    <span className="text-[14px] font-semibold">
                      {topic.label}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="mt-4 rounded-xl border border-[#1C1613]/15 bg-[#F6EFE4] p-8">
              <p className="font-condensed text-[12px] font-bold uppercase tracking-[0.22em] text-[#A8281C]">
                {selectedTopic.eyebrow}
              </p>
              <h3 className="mt-1 font-display text-[28px] font-semibold text-[#1C1613]">
                {selectedTopic.label}
              </h3>

              <div className="mt-4 space-y-3.5 text-[15.5px] leading-relaxed text-[#5C4F46]">
                {selectedTopic.paragraphs.map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
              </div>

              {selectedTopic.bullets?.map((b, i) => (
                <div
                  key={i}
                  className="mt-6 rounded-xl border border-[#1C1613]/12 bg-[#EDE3D3]/60 p-5"
                >
                  <p className="font-semibold text-[#1C1613]">{b.title}</p>
                  <ul className="mt-2 list-disc space-y-1.5 pl-5 text-[14.5px] text-[#5C4F46]">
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
                className="mt-6 inline-flex h-11 items-center rounded-full bg-[#A8281C] px-6 text-[14px] font-semibold text-[#F7F1E7] hover:bg-[#8B1E14]"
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
