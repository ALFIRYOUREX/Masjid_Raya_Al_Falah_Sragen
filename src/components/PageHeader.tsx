interface PageHeaderProps {
  kicker: string;
  title: string;
  subtitle: string;
}

export function PageHeader({ kicker, title, subtitle }: PageHeaderProps) {
  return (
    <section className="bg-[#0D2F24] text-[#FBF9F5] border-b border-[#1C4737]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-14 sm:py-20">
        <p className="text-xs font-medium tracking-[0.18em] uppercase text-[#D5B166] mb-3">
          {kicker}
        </p>
        <h1 className="font-serif text-4xl sm:text-5xl lg:text-[3.5rem] font-semibold leading-[1.08] tracking-tight max-w-3xl text-[#FBF9F5]">
          {title}
        </h1>
        <p className="mt-4 text-base sm:text-lg text-[#FBF9F5]/80 max-w-2xl leading-relaxed">
          {subtitle}
        </p>
      </div>
    </section>
  );
}
