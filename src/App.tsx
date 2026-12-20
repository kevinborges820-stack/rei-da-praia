import { useMemo, useState } from "react";
import { Search, MessageCircle, Sun, Ruler, Sparkles, Waves, X } from "lucide-react";
import hero from "@/assets/hero.jpg";
import { PRODUCTS, COLLECTION, whatsappLink, type Product } from "@/data/catalog";

const FILTERS = ["Todos", "Conjuntos", "Biquínis", "Moda Praia"] as const;
const BENEFITS = [
  { icon: MessageCircle, title: "Atendimento Direto", text: "Pedido montado na hora pelo WhatsApp" },
  { icon: Sun, title: "Variedade de Verão", text: "Conjuntos, biquínis e peças de praia" },
  { icon: Ruler, title: "Tamanhos P, M e G", text: "Escolha o caimento antes de enviar" },
  { icon: Sparkles, title: "Visual de Vitrine", text: "Apresentação pensada para vender" },
];

export default function App() {
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>("Todos");
  const [selected, setSelected] = useState<Product | null>(null);

  const list = useMemo(() => {
    const q = query.trim().toLowerCase();
    return PRODUCTS.filter((p) => (filter === "Todos" || p.category === filter) &&
      (!q || [p.name, p.category, p.summary, p.description].some((t) => t?.toLowerCase().includes(q))));
  }, [query, filter]);

  const onSearch = (v: string) => {
    setQuery(v);
    if (v) document.getElementById("destaques")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="sticky top-0 z-40 border-b border-gold/20 bg-navy/95 text-primary-foreground backdrop-blur">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center gap-3 px-4 py-3 md:flex-nowrap md:gap-8">
          <a href="#" className="font-display text-xl font-extrabold tracking-[0.15em]">
            REI DO <span className="text-gold">SAARA</span>
          </a>
          <nav className="order-3 flex w-full justify-center gap-6 text-sm md:order-none md:w-auto">
            {[["Destaques", "#destaques"], ["Coleção Verão", "#colecao"], ["Atendimento", "#atendimento"]].map(([l, h]) => (
              <a key={h} href={h} className="opacity-80 transition hover:text-gold hover:opacity-100">{l}</a>
            ))}
          </nav>
          <label className="relative ml-auto flex-1 md:max-w-xs">
            <span className="sr-only">Buscar peças</span>
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 opacity-60" />
            <input value={query} onChange={(e) => onSearch(e.target.value)} placeholder="Buscar peça, categoria..."
              className="w-full rounded-full border border-primary-foreground/15 bg-navy-soft py-2 pl-9 pr-3 text-sm outline-hidden placeholder:text-primary-foreground/50 focus:border-gold" />
          </label>
        </div>
      </header>

      <section className="relative overflow-hidden bg-navy text-primary-foreground">
        <img src={hero} alt="Modelo com moda praia na orla carioca" fetchPriority="high" className="absolute inset-0 h-full w-full object-cover opacity-55" />
        <div className="absolute inset-0 bg-linear-to-r from-navy via-navy/80 to-transparent" />
        <div className="relative mx-auto max-w-7xl px-4 py-24 md:py-36">
          <span className="inline-block rounded-full border border-gold/50 bg-gold/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-gold">
            Coleção Verão 2026 • Rei do Saara
          </span>
          <h1 className="mt-6 max-w-2xl text-4xl font-extrabold leading-[1.05] md:text-6xl">
            Moda praia que <span className="text-gold">reina</span> no verão.
          </h1>
          <p className="mt-5 max-w-xl text-base opacity-85 md:text-lg">
            Biquínis, conjuntos tropicais e peças resort com caimento perfeito. Escolha seu tamanho e peça em segundos pelo WhatsApp.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a href="#destaques" className="rounded-full bg-gold px-7 py-3.5 text-center font-semibold text-navy shadow-lg transition hover:brightness-110">Ver Peças em Destaque</a>
            <a href="#colecao" className="rounded-full border border-primary-foreground/40 px-7 py-3.5 text-center font-semibold transition hover:border-gold hover:text-gold">Explorar Coleção</a>
          </div>
        </div>
      </section>

      <section className="mx-auto -mt-10 max-w-7xl px-4 relative z-10">
        <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
          {BENEFITS.map(({ icon: Icon, title, text }) => (
            <div key={title} className="rounded-xl border border-border bg-card p-5 shadow-sm">
              <Icon className="h-6 w-6 text-gold" />
              <h3 className="mt-3 font-semibold text-navy">{title}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{text}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="destaques" className="mx-auto max-w-7xl scroll-mt-28 px-4 py-20">
        <p className="text-xs font-semibold uppercase tracking-widest text-gold">Vitrine Principal</p>
        <h2 className="mt-2 text-3xl font-bold text-navy md:text-4xl">Destaques da Coleção</h2>
        <div className="mt-6 flex flex-wrap gap-2">
          {FILTERS.map((f) => (
            <button key={f} onClick={() => setFilter(f)}
              className={`rounded-full border px-5 py-2 text-sm font-medium transition ${filter === f ? "border-navy bg-navy text-primary-foreground" : "border-border bg-card text-navy hover:border-gold"}`}>
              {f}
            </button>
          ))}
        </div>
        {list.length === 0 ? (
          <p className="mt-10 text-muted-foreground">Nenhuma peça encontrada para “{query}”.</p>
        ) : (
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {list.map((p) => (
              <article key={p.id} className="group flex flex-col overflow-hidden rounded-xl border border-border bg-card shadow-sm transition hover:-translate-y-1 hover:shadow-xl">
                <button onClick={() => setSelected(p)} className="relative aspect-[3/4] overflow-hidden" aria-label={`Ver ${p.name}`}>
                  <img src={p.image} alt={p.name} loading="lazy" className="h-full w-full object-cover transition duration-500 group-hover:scale-105" />
                  <span className="absolute left-3 top-3 rounded-full bg-gold px-3 py-1 text-xs font-bold text-navy">{p.tag}</span>
                </button>
                <div className="flex flex-1 flex-col p-5">
                  <p className="text-xs font-semibold uppercase tracking-wider text-gold">{p.category}</p>
                  <button onClick={() => setSelected(p)} className="mt-1 text-left font-display text-lg font-semibold text-navy hover:text-gold">{p.name}</button>
                  <p className="mt-1 flex-1 text-sm text-muted-foreground">{p.summary}</p>
                  <p className="mt-4 font-display text-2xl font-bold text-navy">{p.price}</p>
                  <div className="mt-4 grid gap-2">
                    <button onClick={() => setSelected(p)} className="rounded-lg border border-navy py-2.5 text-sm font-semibold text-navy transition hover:bg-navy hover:text-primary-foreground">Ver detalhes</button>
                    <a href={whatsappLink(p, "M")} target="_blank" rel="noreferrer" className="flex items-center justify-center gap-2 rounded-lg bg-whatsapp py-2.5 text-sm font-semibold text-primary-foreground transition hover:brightness-110">
                      <MessageCircle className="h-4 w-4" /> Comprar no WhatsApp
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      <section id="colecao" className="mx-auto max-w-7xl scroll-mt-28 px-4 pb-20">
        <p className="text-xs font-semibold uppercase tracking-widest text-gold">Curadoria & Estilo</p>
        <h2 className="mt-2 text-3xl font-bold text-navy md:text-4xl">Coleção Verão 2026</h2>
        <div className="mt-8 flex flex-col items-start justify-between gap-6 rounded-2xl bg-linear-to-br from-navy to-navy-soft p-8 text-primary-foreground md:flex-row md:items-center md:p-12">
          <div>
            <Waves className="h-8 w-8 text-gold" />
            <h3 className="mt-3 text-2xl font-bold md:text-4xl">A cara do verão carioca e da praia</h3>
            <p className="mt-2 max-w-xl opacity-80">Peças escolhidas a dedo para quem quer brilhar do calçadão ao pôr do sol.</p>
          </div>
          <a href="#destaques" className="rounded-full bg-gold px-6 py-3 font-semibold text-navy hover:brightness-110">Ver vitrine</a>
        </div>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {COLLECTION.map((c) => {
            const p = PRODUCTS.find((x) => x.id === c.productId);
            if (!p) return null;
            return (
              <button key={c.title} onClick={() => setSelected(p)} className="group relative aspect-[4/5] overflow-hidden rounded-xl text-left shadow-sm">
                <img src={p.image} alt={c.title} loading="lazy" className="absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-105" />
                <div className="absolute inset-0 bg-linear-to-t from-navy via-navy/30 to-transparent" />
                <div className="absolute bottom-0 p-5 text-primary-foreground">
                  <h4 className="text-xl font-bold">{c.title}</h4>
                  <p className="mt-1 text-sm opacity-85">{c.text}</p>
                  <span className="mt-3 inline-block text-sm font-semibold text-gold">Ver detalhes →</span>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      <footer id="atendimento" className="bg-navy py-12 text-center text-primary-foreground">
        <p className="font-display text-xl font-extrabold tracking-[0.15em]">REI DO <span className="text-gold">SAARA</span></p>
        <p className="mt-3 text-sm opacity-75">Rei do Saara — Coleção Verão 2026 • Atendimento direto via WhatsApp</p>
        <a href={whatsappLink()} target="_blank" rel="noreferrer" className="mt-6 inline-flex items-center gap-2 rounded-full bg-whatsapp px-6 py-3 text-sm font-semibold hover:brightness-110">
          <MessageCircle className="h-4 w-4" /> Falar no WhatsApp
        </a>
      </footer>

      <ProductModal product={selected} onClose={() => setSelected(null)} />
    </div>
  );
}

function ProductModal({ product, onClose }: { product: Product | null; onClose: () => void }) {
  const [size, setSize] = useState("M");
  const close = () => { onClose(); setSize("M"); };
  return (
    product ? (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-navy/70 p-4" onClick={close} role="dialog" aria-modal="true">
        <div className="max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-xl bg-card shadow-2xl" onClick={(e) => e.stopPropagation()}>
          <div className="grid md:grid-cols-2">
            <img src={product.image} alt={product.name} className="aspect-[3/4] h-full w-full object-cover md:rounded-l-xl" />
            <div className="relative flex flex-col p-6 md:p-8">
              <button onClick={close} aria-label="Fechar" className="absolute right-4 top-4 rounded-full p-1 text-navy hover:bg-muted"><X className="h-5 w-5" /></button>
              <p className="text-xs font-semibold uppercase tracking-wider text-gold">{product.category} • {product.tag}</p>
              <h2 className="mt-2 text-2xl font-bold text-navy md:text-3xl">{product.name}</h2>
              <p className="mt-3 font-display text-3xl font-bold text-navy">{product.price}</p>
              <p className="mt-6 text-sm font-semibold text-navy">Tamanho</p>
              <div className="mt-2 flex gap-2">
                {["P", "M", "G"].map((s) => (
                  <button key={s} onClick={() => setSize(s)} aria-pressed={size === s}
                    className={`h-12 w-12 rounded-lg border font-semibold transition ${size === s ? "border-navy bg-navy text-primary-foreground" : "border-border text-navy hover:border-gold"}`}>{s}</button>
                ))}
              </div>
              <p className="mt-6 flex-1 text-muted-foreground">{product.description}</p>
              <a href={whatsappLink(product, size)} target="_blank" rel="noreferrer" className="mt-8 flex items-center justify-center gap-2 rounded-lg bg-whatsapp py-3.5 font-semibold text-primary-foreground hover:brightness-110">
                <MessageCircle className="h-5 w-5" /> Enviar pedido (tam. {size})
              </a>
            </div>
          </div>
        </div>
      </div>
    ) : null
  );
}
