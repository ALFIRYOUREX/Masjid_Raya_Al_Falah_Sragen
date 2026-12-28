import { FormEvent, useEffect, useRef, useState } from 'react';
import {
  CheckCircle2,
  Clock,
  ExternalLink,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react';
import { ContactFormErrors, ContactMessage, MosqueProfile } from '../types';
import { PageHeader } from '../components/PageHeader';
import { HAS_REMOTE_API, submitContactMessage } from '../services/api';

interface ContactPageProps {
  profile: MosqueProfile;
  onSaveLocalMessage: (
    msg: Pick<ContactMessage, 'name' | 'email' | 'contact' | 'subject' | 'body'>
  ) => boolean;
}

export function ContactPage({ profile, onSaveLocalMessage }: ContactPageProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [body, setBody] = useState('');
  const [fieldErrors, setFieldErrors] = useState<ContactFormErrors>({});
  const [generalError, setGeneralError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const formRef = useRef<HTMLFormElement>(null);
  const sentRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (submitted) sentRef.current?.scrollIntoView({ block: 'center' });
    if (generalError) {
      const field = formRef.current?.querySelector<HTMLElement>('[aria-invalid="true"]');
      field?.focus({ preventScroll: true });
      (field ?? formRef.current?.previousElementSibling)?.scrollIntoView({ block: 'center' });
    }
  }, [submitted, generalError]);

  const clearFieldError = (key: keyof ContactFormErrors) => {
    setSubmitted(false);
    if (fieldErrors[key]) {
      setFieldErrors((prev) => ({ ...prev, [key]: undefined }));
    }
    if (generalError) setGeneralError('');
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (submitting) return;
    setSubmitting(true);
    setGeneralError('');
    setSubmitted(false);

    const result = await submitContactMessage({
      name: name.trim(),
      email: email.trim(),
      subject: subject.trim(),
      body: body.trim(),
    });

    setSubmitting(false);

    if (!result.ok) {
      setFieldErrors(result.fieldErrors || {});
      setGeneralError(result.message);
      return;
    }

    if (!result.remote && !onSaveLocalMessage({
      name: name.trim(),
      email: email.trim(),
      contact: email.trim(),
      subject: subject.trim(),
      body: body.trim(),
    })) {
      setGeneralError('Pesan simulasi gagal disimpan. Periksa ruang dan izin penyimpanan browser.');
      return;
    }
    setFieldErrors({});
    setName('');
    setEmail('');
    setSubject('');
    setBody('');
    setSubmitted(true);
  };

  return (
    <div>
      <PageHeader
        kicker="Hubungi Sekretariat"
        title="Kontak & Lokasi Masjid"
        subtitle="Alamat lengkap di pusat Kota Sragen, jam pelayanan, peta lokasi interaktif, saluran resmi takmir, serta formulir pesan bervalidasi."
      />

      <section className="max-w-7xl mx-auto px-5 sm:px-8 py-14 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
          {/* Contact Information & Socials */}
          <div className="lg:col-span-5 space-y-8">
            <div className="space-y-6">
              <div>
                <p className="text-xs font-semibold tracking-[0.18em] uppercase text-accent mb-2">
                  Informasi Resmi
                </p>
                <h2 className="font-serif text-3xl font-semibold text-heading">
                  Terhubung dengan Takmir
                </h2>
              </div>

              <div className="divide-y divide-line border-t border-b border-line">
                <div className="py-4 flex items-start gap-3.5">
                  <MapPin className="w-5 h-5 text-link shrink-0 mt-0.5" />
                  <div>
                    <p className="text-xs font-semibold text-ink-muted uppercase tracking-wider">
                      Alamat Lengkap
                    </p>
                    <p className="text-sm text-ink mt-1 leading-relaxed">
                      {profile.address} {profile.city} {profile.postalCode}
                    </p>
                  </div>
                </div>

                <div className="py-4 flex items-start gap-3.5">
                  <Phone className="w-5 h-5 text-link shrink-0 mt-0.5" />
                  <div>
                    <p className="text-xs font-semibold text-ink-muted uppercase tracking-wider">
                      {profile.whatsapp === '6287854429107' ? 'WhatsApp Admin Masjid' : 'Telepon Sekretariat'}
                    </p>
                    <a
                      href={!profile.whatsapp ? undefined : profile.whatsapp === '6287854429107' ? `https://wa.me/${profile.whatsapp}` : `tel:+${profile.whatsapp}`}
                      target="_blank"
                      rel="noreferrer"
                      className="text-sm font-medium text-link hover:underline mt-1 inline-block tabular-nums"
                    >
                      {profile.whatsappDisplay}
                    </a>
                  </div>
                </div>

                <div className="py-4 flex items-start gap-3.5">
                  <Mail className="w-5 h-5 text-link shrink-0 mt-0.5" />
                  <div className="min-w-0">
                    <p className="text-xs font-semibold text-ink-muted uppercase tracking-wider">
                      Email Resmi
                    </p>
                    <a
                      href={`mailto:${profile.email}`}
                      className="text-sm font-medium text-link hover:underline mt-1 inline-block max-w-full wrap-anywhere"
                    >
                      {profile.email}
                    </a>
                  </div>
                </div>

                <div className="py-4 flex items-start gap-3.5">
                  <Clock className="w-5 h-5 text-link shrink-0 mt-0.5" />
                  <div>
                    <p className="text-xs font-semibold text-ink-muted uppercase tracking-wider">
                      Jam Pelayanan
                    </p>
                    <p className="text-sm text-ink mt-1">
                      {profile.serviceHours}
                    </p>
                  </div>
                </div>
              </div>

              <div>
                <p className="text-xs font-semibold tracking-[0.15em] uppercase text-ink-muted mb-3">
                  Media Sosial Resmi
                </p>
                <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-1 gap-2.5">
                  {profile.socials.map((soc) => (
                    <a
                      key={soc.label}
                      href={soc.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between gap-2 px-4 py-3 bg-surface border border-line rounded-md hover:border-[#B58938] transition-colors text-sm"
                    >
                      <span className="min-w-0 wrap-anywhere">
                        <strong className="font-semibold text-heading">
                          {soc.label}
                        </strong>
                        <span className="text-ink-muted inline-block max-w-full ml-2">{soc.handle}</span>
                      </span>
                      <ExternalLink className="w-4 h-4 text-accent shrink-0" />
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form with Field-Level Errors */}
          <div className="lg:col-span-7">
            <div className="bg-surface border border-line rounded-lg p-6 sm:p-10">
              <p className="text-xs font-semibold tracking-[0.18em] uppercase text-accent mb-2">
                Formulir Pesan · {HAS_REMOTE_API ? 'Sekretariat' : 'Simulasi lokal'}
              </p>
              <h2 className="font-serif text-3xl font-semibold text-heading">
                {HAS_REMOTE_API ? 'Kirim Pesan ke Sekretariat' : 'Simulasi Pesan Kontak'}
              </h2>
              <p className="text-sm text-ink-muted mt-2 leading-relaxed">
                {!HAS_REMOTE_API && (
                  <strong className="block mb-2">Pesan hanya disimpan di browser ini dan tidak dikirim ke pengurus. Gunakan data contoh.</strong>
                )}
                Sampaikan pertanyaan seputar kunjungan studi banding, layanan musafir rombongan, titipan sedekah makan gratis, maupun saran layanan umat. Pesan minimal 20 karakter.
              </p>

              {submitted && (
                <div
                  ref={sentRef}
                  role="status"
                  className="mt-6 p-4 rounded-md bg-success-soft border border-success flex items-start gap-3 text-sm text-heading"
                >
                  <CheckCircle2 className="w-5 h-5 text-link shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold">{HAS_REMOTE_API ? 'Pesan Anda berhasil dikirim!' : 'Pesan simulasi tersimpan di browser ini.'}</p>
                    <p className="text-xs text-body mt-0.5">
                      {HAS_REMOTE_API ? 'Terima kasih telah menghubungi sekretariat.' : 'Pesan tidak dikirim ke pengurus.'}
                    </p>
                  </div>
                </div>
              )}

              {generalError && (
                <p
                  role="alert"
                  className="mt-5 text-sm text-danger bg-danger-soft border border-danger-line rounded-md px-4 py-3"
                >
                  {generalError}
                </p>
              )}

              <form ref={formRef} onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-semibold text-ink mb-1.5"
                    >
                      Nama Lengkap
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={name}
                      aria-invalid={Boolean(fieldErrors.name)}
                      onChange={(e) => {
                        setName(e.target.value);
                        clearFieldError('name');
                      }}
                      placeholder="Contoh: Ahmad Hidayat"
                      className={`w-full px-4 py-2.5 text-sm bg-canvas border rounded-md text-ink focus:outline-none ${
                        fieldErrors.name
                          ? 'border-danger focus:border-danger'
                          : 'border-line-strong focus:border-link'
                      }`}
                    />
                    {fieldErrors.name && (
                      <p className="mt-1.5 text-xs font-medium text-danger">
                        {fieldErrors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-semibold text-ink mb-1.5"
                    >
                      Alamat Email
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      value={email}
                      aria-invalid={Boolean(fieldErrors.email)}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        clearFieldError('email');
                      }}
                      placeholder="nama@email.id"
                      className={`w-full px-4 py-2.5 text-sm bg-canvas border rounded-md text-ink focus:outline-none ${
                        fieldErrors.email
                          ? 'border-danger focus:border-danger'
                          : 'border-line-strong focus:border-link'
                      }`}
                    />
                    {fieldErrors.email && (
                      <p className="mt-1.5 text-xs font-medium text-danger">
                        {fieldErrors.email}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-subject"
                    className="block text-xs font-semibold text-ink mb-1.5"
                  >
                    Subjek / Perihal
                  </label>
                  <input
                    id="contact-subject"
                    type="text"
                    value={subject}
                    aria-invalid={Boolean(fieldErrors.subject)}
                    onChange={(e) => {
                      setSubject(e.target.value);
                      clearFieldError('subject');
                    }}
                    placeholder="Mis. Pertanyaan layanan penginapan / jadwal kajian"
                    className={`w-full px-4 py-2.5 text-sm bg-canvas border rounded-md text-ink focus:outline-none ${
                      fieldErrors.subject
                        ? 'border-danger focus:border-danger'
                        : 'border-line-strong focus:border-link'
                    }`}
                  />
                  {fieldErrors.subject && (
                    <p className="mt-1.5 text-xs font-medium text-danger">
                      {fieldErrors.subject}
                    </p>
                  )}
                </div>

                <div>
                  <div className="flex items-center justify-between mb-1.5">
                    <label
                      htmlFor="contact-body"
                      className="block text-xs font-semibold text-ink"
                    >
                      Isi Pesan
                    </label>
                    <span className="text-[11px] text-ink-muted tabular-nums">
                      {body.trim().length} / min. 20 karakter
                    </span>
                  </div>
                  <textarea
                    id="contact-body"
                    rows={5}
                    value={body}
                    aria-invalid={Boolean(fieldErrors.body)}
                    onChange={(e) => {
                      setBody(e.target.value);
                      clearFieldError('body');
                    }}
                    placeholder="Tuliskan pesan, pertanyaan, atau informasi kunjungan Anda..."
                    className={`w-full px-4 py-2.5 text-sm bg-canvas border rounded-md text-ink focus:outline-none resize-y ${
                      fieldErrors.body
                        ? 'border-danger focus:border-danger'
                        : 'border-line-strong focus:border-link'
                    }`}
                  />
                  {fieldErrors.body && (
                    <p className="mt-1.5 text-xs font-medium text-danger">
                      {fieldErrors.body}
                    </p>
                  )}
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-md bg-action text-[#FBF9F5] text-sm font-semibold hover:bg-action-hover disabled:opacity-60 transition-colors cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                  {submitting ? 'Memproses...' : HAS_REMOTE_API ? 'Kirim Pesan Sekarang' : 'Simpan Pesan Simulasi'}
                </button>
              </form>
            </div>
          </div>
        </div>

        {/* Google Maps Embed */}
        {profile.mapsEmbedUrl && (
        <div className="mt-14 pt-12 border-t border-line">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
            <div>
              <p className="text-xs font-semibold tracking-[0.18em] uppercase text-accent mb-1">
                Peta Lokasi
              </p>
              <h2 className="font-serif text-3xl font-semibold text-heading">
                Temukan Lokasi Kami di Pusat Kota Sragen
              </h2>
            </div>
            <a
              href={profile.mapsUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-md border border-link text-sm font-semibold text-link hover:bg-[#14533C] hover:text-[#FBF9F5] transition-colors whitespace-nowrap shrink-0"
            >
              Buka Rute di Google Maps
              <ExternalLink className="w-4 h-4" />
            </a>
          </div>

          <div className="w-full h-[380px] sm:h-[440px] rounded-lg overflow-hidden border border-line bg-recess">
            {profile.mapsEmbedUrl && <iframe
              title="Peta Lokasi Masjid Raya Al Falah Sragen"
              src={profile.mapsEmbedUrl}
              className="w-full h-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />}
          </div>
        </div>
      )}
      </section>
    </div>
  );
}
