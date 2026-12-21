import { Building2, Compass, Target } from 'lucide-react';
import { MosqueProfile, TakmirMember } from '../types';
import { PageHeader } from '../components/PageHeader';
import { SmartImage } from '../components/SmartImage';
import { IMAGES } from '../data/initialData';

interface ProfilePageProps {
  profile: MosqueProfile;
  takmir: TakmirMember[];
}

export function ProfilePage({ profile, takmir }: ProfilePageProps) {
  const orderedTakmir = [...takmir].sort((a, b) => a.order - b.order);
  const leader = orderedTakmir[0];
  const coreOfficers = orderedTakmir.slice(1, 4);
  const divisionLeads = orderedTakmir.slice(4);

  return (
    <div>
      <PageHeader
        kicker={`${profile.orgType} · ${profile.parentOrgName}`}
        title={`Profil & Sejarah ${profile.name}`}
        subtitle={profile.historyLead}
      />

      {/* Tentang & Sejarah */}
      <section className="max-w-7xl mx-auto px-5 sm:px-8 py-16 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-7 space-y-5">
            <p className="text-xs font-semibold tracking-[0.18em] uppercase text-[#B58938]">
              Tentang &amp; Sejarah
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#0D2F24]">
              Sejarah Berdirinya Masjid
            </h2>
            {profile.about && <p className="text-stone-700 leading-relaxed">{profile.about}</p>}
            <div className="space-y-4 text-[15px] sm:text-base text-[#3D4641] leading-relaxed">
              {profile.historyParagraphs.map((para, idx) => (
                <p
                  key={idx}
                  className={
                    idx === 0
                      ? 'first-letter:float-left first-letter:font-serif first-letter:text-5xl first-letter:font-semibold first-letter:leading-none first-letter:pr-3 first-letter:pt-1 first-letter:text-[#0D2F24]'
                      : ''
                  }
                >
                  {para}
                </p>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-lg overflow-hidden border border-[#E4DED2] bg-[#FFFFFF]">
              <div className="aspect-[4/3]">
                <SmartImage
                  src={profile.hero ?? IMAGES.hero}
                  alt="Bangunan Masjid Raya Al Falah Sragen"
                  className="w-full h-full object-cover"
                />
              </div>
              <p className="px-5 py-4 text-xs font-serif italic text-[#5A635E]">
                {profile.address}
              </p>
            </div>

            {/* Identitas Organisasi Induk (AUM Sosial - PDM Sragen) */}
            <div className="mt-8 bg-[#F3EFE6] border border-[#E4DED2] rounded-lg p-6">
              <div className="flex items-center gap-2.5 text-[#0D2F24] mb-3">
                <Building2 className="w-4 h-4 text-[#B58938]" />
                <h3 className="text-xs font-semibold tracking-[0.15em] uppercase">
                  Identitas Organisasi Induk
                </h3>
              </div>
              <p className="text-xs font-semibold text-[#14533C] mb-1">
                Jenis Lembaga: {profile.orgType}
              </p>
              <p className="font-serif text-xl font-semibold text-[#0D2F24] leading-snug">
                {profile.parentOrgName}
              </p>
              <p className="text-sm text-[#4A544E] mt-2 leading-relaxed">
                {profile.parentOrgDescription}
              </p>
            </div>
          </div>
        </div>

        {profile.timeline.length > 0 && (
        <div className="mt-16 pt-12 border-t border-[#E4DED2]">
          <p className="text-xs font-semibold tracking-[0.18em] uppercase text-[#B58938] mb-6">
            Tonggak Transformasi
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {profile.timeline.map((item) => (
              <div
                key={item.year}
                className="bg-[#FFFFFF] border border-[#E4DED2] rounded-lg p-6"
              >
                <p className="font-serif text-3xl font-semibold text-[#B58938] tabular-nums">
                  {item.year}
                </p>
                <h3 className="font-serif text-xl font-semibold text-[#0D2F24] mt-2 leading-snug">
                  {item.title}
                </h3>
                <p className="text-sm text-[#4A544E] mt-2 leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
        )}
      </section>

      {/* Visi & Misi (Daftar Bernomor) */}
      <section className="bg-[#0D2F24] text-[#FBF9F5]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-16 lg:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            <div className="lg:col-span-5">
              <div className="flex items-center gap-2 text-[#D5B166] mb-3">
                <Target className="w-4 h-4" />
                <span className="text-xs font-semibold tracking-[0.18em] uppercase">
                  Visi Utama
                </span>
              </div>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold leading-snug text-[#FBF9F5]">
                “{profile.vision}”
              </h2>
            </div>

            <div className="lg:col-span-7">
              <div className="flex items-center gap-2 text-[#D5B166] mb-5">
                <Compass className="w-4 h-4" />
                <span className="text-xs font-semibold tracking-[0.18em] uppercase">
                  Misi Pemakmuran Masjid
                </span>
              </div>
              <ol className="divide-y divide-[#1C4737] border-t border-b border-[#1C4737]">
                {profile.missions.map((mission, idx) => (
                  <li key={idx} className="py-5 flex items-start gap-5">
                    <span className="font-serif text-2xl font-semibold text-[#D5B166] tabular-nums shrink-0">
                      0{idx + 1}
                    </span>
                    <p className="text-sm sm:text-base text-[#FBF9F5]/85 leading-relaxed">
                      {mission}
                    </p>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </section>

      {/* Filosofi & Slogan 3M */}
      <section className="bg-[#F3EFE6] border-b border-[#E4DED2]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-16 lg:py-24">
          <div className="max-w-2xl mb-12">
            <p className="text-xs font-semibold tracking-[0.18em] uppercase text-[#B58938] mb-2">
              Filosofi &amp; Slogan Masjid
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#0D2F24]">
              {profile.slogan}
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#4A544E] leading-relaxed">
              {profile.sloganMeaning}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {profile.philosophies.map((item, idx) => (
              <div
                key={item.title}
                className="bg-[#FFFFFF] border border-[#E4DED2] rounded-lg p-6"
              >
                <p className="text-xs font-semibold text-[#B58938] tabular-nums mb-2">
                  0{idx + 1}
                </p>
                <h3 className="font-serif text-2xl font-semibold text-[#0D2F24]">
                  {item.title}
                </h3>
                <p className="text-sm text-[#4A544E] mt-2.5 leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Struktur Organisasi & Kartu Pengurus */}
      <section className="max-w-7xl mx-auto px-5 sm:px-8 py-16 lg:py-24">
        <div className="mb-12">
          <p className="text-xs font-semibold tracking-[0.18em] uppercase text-[#B58938] mb-2">
            Tata Kelola &amp; Kepengurusan
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#0D2F24]">
            Struktur Organisasi Takmir
          </h2>
        </div>

        <div className="bg-[#FFFFFF] border border-[#E4DED2] rounded-lg p-6 sm:p-10 mb-14">
          <div className="flex flex-col items-center">
            {leader && (
              <div className="w-full max-w-sm bg-[#0D2F24] text-[#FBF9F5] rounded-lg p-5 text-center">
                <p className="text-xs tracking-[0.15em] uppercase text-[#D5B166] font-medium">
                  {leader.role}
                </p>
                <p className="font-serif text-2xl font-semibold mt-1">{leader.name}</p>
              </div>
            )}

            <div className="w-px h-8 bg-[#C8C0B1]" />
            <div className="hidden md:block w-2/3 h-px bg-[#C8C0B1]" />

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 w-full mt-4 md:mt-0">
              {coreOfficers.map((member) => (
                <div key={member.id} className="flex flex-col items-center">
                  <div className="hidden md:block w-px h-6 bg-[#C8C0B1]" />
                  <div className="w-full bg-[#F3EFE6] border border-[#E4DED2] rounded-lg p-4 text-center">
                    <p className="text-xs font-medium text-[#B58938]">{member.role}</p>
                    <p className="font-serif text-xl font-semibold text-[#0D2F24] mt-1">
                      {member.name}
                    </p>
                    <p className="text-xs text-[#5A635E] mt-1">{member.division}</p>
                  </div>
                </div>
              ))}
            </div>

            {divisionLeads.length > 0 && (
              <>
                <div className="w-px h-8 bg-[#C8C0B1]" />
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full max-w-3xl">
                  {divisionLeads.map((member) => (
                    <div
                      key={member.id}
                      className="bg-[#FBF9F5] border border-[#E4DED2] rounded-lg p-4 text-center"
                    >
                      <p className="text-xs font-medium text-[#14533C]">
                        {member.role}
                      </p>
                      <p className="font-serif text-xl font-semibold text-[#0D2F24] mt-1">
                        {member.name}
                      </p>
                      <p className="text-xs text-[#5A635E] mt-1">{member.division}</p>
                    </div>
                  ))}
                </div>
              </>
            )}
          </div>
        </div>

        <div>
          <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-[#0D2F24] mb-6">
            Kartu Pengurus &amp; Takmir
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {orderedTakmir.map((member) => {
              const initials = member.name
                .replace(/^(H\.|Ir\.|Ustadz|Dr\.)\s*/g, '')
                .split(' ')
                .slice(0, 2)
                .map((word) => word[0])
                .join('')
                .toUpperCase();
              return (
                <article
                  key={member.id}
                  className="bg-[#FFFFFF] border border-[#E4DED2] rounded-lg p-6 flex flex-col"
                >
                  <div className="flex items-center gap-4">
                    {member.photo ? (
                      <img
                        src={member.photo}
                        alt={member.name}
                        referrerPolicy="no-referrer"
                        className="w-14 h-14 rounded-full object-cover border border-[#E4DED2] shrink-0"
                      />
                    ) : (
                      <div className="w-14 h-14 rounded-full bg-[#0D2F24] text-[#D5B166] font-serif text-xl font-semibold flex items-center justify-center shrink-0">
                        {initials}
                      </div>
                    )}
                    <div className="min-w-0">
                      <h4 className="font-serif text-xl font-semibold text-[#0D2F24] leading-snug">
                        {member.name}
                      </h4>
                      <p className="text-xs font-medium text-[#14533C] mt-0.5">
                        {member.role}
                      </p>
                    </div>
                  </div>
                  <p className="text-xs text-[#5A635E] mt-4">
                    <span>{member.division}</span>
                    <span className="mx-2">·</span>
                    <span>Periode {member.tenure}</span>
                  </p>
                  <p className="text-sm text-[#4A544E] mt-3 leading-relaxed">
                    {member.bio}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
