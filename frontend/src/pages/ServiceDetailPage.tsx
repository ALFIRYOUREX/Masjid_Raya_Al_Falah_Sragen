import { ArrowLeft, ArrowRight, Clock, MapPin, Users } from 'lucide-react';
import { ProgramItem } from '../types';
import { SmartImage } from '../components/SmartImage';

interface ServiceDetailPageProps {
  program: ProgramItem;
  otherPrograms: ProgramItem[];
  onNavigate: (path: string) => void;
}

export function ServiceDetailPage({
  program,
  otherPrograms,
  onNavigate,
}: ServiceDetailPageProps) {
  return (
    <article className="bg-[#FBF9F5]">
      <div className="bg-[#0D2F24] text-[#FBF9F5] border-b border-[#1C4737]">
        <div className="max-w-5xl mx-auto px-5 sm:px-8 py-12 sm:py-16">
          <button
            type="button"
            onClick={() => onNavigate('/layanan')}
            className="inline-flex items-center gap-2 text-xs font-semibold tracking-wider uppercase text-[#D5B166] hover:text-[#FBF9F5] transition-colors mb-6 cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Kembali ke Layanan &amp; Program
          </button>
          <p className="text-xs text-[#FBF9F5]/75 mb-2">{program.category}</p>
          <h1 className="font-serif text-4xl sm:text-5xl font-semibold leading-tight text-[#FBF9F5]">
            {program.title}
          </h1>
          <p className="mt-4 text-base sm:text-lg text-[#FBF9F5]/85 max-w-2xl leading-relaxed">
            {program.shortDescription}
          </p>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-5 sm:px-8 py-12 sm:py-16">
        <div className="aspect-[16/9] rounded-lg overflow-hidden border border-[#E4DED2] bg-[#EAE4D8]">
          <SmartImage
            src={program.image}
            alt={program.title}
            className="w-full h-full object-cover"
          />
        </div>

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-8 space-y-5">
            <h2 className="font-serif text-3xl font-semibold text-[#0D2F24]">
              Tentang Layanan Ini
            </h2>
            <p className="text-[15px] sm:text-base text-[#3D4641] leading-relaxed">
              {program.fullDescription}
            </p>
            <div className="pt-4">
              <button
                type="button"
                onClick={() => onNavigate('/kontak')}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md bg-[#0D2F24] text-[#FBF9F5] text-sm font-semibold hover:bg-[#14533C] transition-colors cursor-pointer"
              >
                Hubungi Sekretariat untuk Informasi Lanjut
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          <aside className="lg:col-span-4 bg-[#FFFFFF] border border-[#E4DED2] rounded-lg p-6 h-fit space-y-4">
            <h3 className="text-xs font-semibold tracking-[0.15em] uppercase text-[#B58938]">
              Ringkasan Operasional
            </h3>
            <div className="space-y-3.5 text-sm text-[#1E2421] pt-2 border-t border-[#EFEAE0]">
              <div className="flex items-start gap-2.5">
                <Clock className="w-4 h-4 text-[#14533C] shrink-0 mt-0.5" />
                <div>
                  <p className="text-xs text-[#5A635E]">Jadwal</p>
                  <p className="font-medium mt-0.5">{program.schedule}</p>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#14533C] shrink-0 mt-0.5" />
                <div>
                  <p className="text-xs text-[#5A635E]">Lokasi</p>
                  <p className="font-medium mt-0.5">{program.location}</p>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <Users className="w-4 h-4 text-[#14533C] shrink-0 mt-0.5" />
                <div>
                  <p className="text-xs text-[#5A635E]">Penerima Manfaat</p>
                  <p className="font-medium mt-0.5">{program.beneficiaries}</p>
                </div>
              </div>
            </div>
          </aside>
        </div>

        {otherPrograms.length > 0 && (
          <section className="mt-16 pt-12 border-t border-[#E4DED2]">
            <h2 className="font-serif text-3xl font-semibold text-[#0D2F24] mb-6">
              Layanan &amp; Program Lainnya
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              {otherPrograms.slice(0, 3).map((item) => (
                <a
                  key={item.id}
                  href={`/layanan/${item.slug}`}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(`/layanan/${item.slug}`);
                  }}
                  className="group bg-[#FFFFFF] border border-[#E4DED2] rounded-lg overflow-hidden hover:border-[#B58938] transition-colors flex flex-col"
                >
                  <div className="aspect-[4/3] overflow-hidden bg-[#EAE4D8]">
                    <SmartImage
                      src={item.image}
                      alt={item.title}
                      className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                    />
                  </div>
                  <div className="p-5 flex-1 flex flex-col">
                    <p className="text-xs text-[#B58938] font-medium">{item.category}</p>
                    <h3 className="font-serif text-xl font-semibold text-[#0D2F24] mt-1 group-hover:text-[#14533C]">
                      {item.title}
                    </h3>
                  </div>
                </a>
              ))}
            </div>
          </section>
        )}
      </div>
    </article>
  );
}
