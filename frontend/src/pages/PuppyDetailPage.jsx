import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getPuppy, getRelatedPuppies } from '../api/client';
import siteConfig from '../config/siteConfig';
import SEOHead from '../components/common/SEOHead';
import EnquiryModal from '../components/forms/EnquiryModal';

function PawIcon({ className = "size-4 text-toffee" }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true" fill="currentColor">
      <path d="M32 30.5c-7.6 0-15.6 8.3-15.6 15.5 0 5.4 4.2 8.3 9.2 8.3 2.6 0 4.5-1.1 6.4-1.1s3.8 1.1 6.4 1.1c5 0 9.2-2.9 9.2-8.3 0-7.2-8-15.5-15.6-15.5zM19.28 26.71C21.07 30.08 20.42 33.92 17.84 35.29C15.25 36.67 11.71 35.05 9.92 31.69C8.13 28.32 8.78 24.48 11.36 23.11C13.95 21.73 17.49 23.35 19.28 26.71ZM29.62 15.64C30.32 19.62 28.46 23.26 25.47 23.79C22.48 24.32 19.48 21.53 18.78 17.56C18.08 13.58 19.94 9.94 22.93 9.41C25.92 8.88 28.92 11.67 29.62 15.64ZM45.22 17.56C44.52 21.53 41.52 24.32 38.53 23.79C35.54 23.26 33.68 19.62 34.38 15.64C35.08 11.67 38.08 8.88 41.07 9.41C44.06 9.94 45.92 13.58 45.22 17.56ZM54.08 31.69C52.29 35.05 48.75 36.67 46.16 35.29C43.58 33.92 42.93 30.08 44.72 26.71C46.51 23.35 50.05 21.73 52.64 23.11C55.22 24.48 55.87 28.32 54.08 31.69Z" />
    </svg>
  );
}

export default function PuppyDetailPage() {
  const { slug } = useParams();
  const [puppy, setPuppy] = useState(null);
  const [relatedPuppies, setRelatedPuppies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Gallery state
  const [activeMedia, setActiveMedia] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    const fetchDossier = async () => {
      setLoading(true);
      setError(null);
      try {
        const [pupRes, relRes] = await Promise.all([
          getPuppy(slug),
          getRelatedPuppies(slug).catch(() => ({ data: [] })),
        ]);
        setPuppy(pupRes.data);
        setActiveMedia({
          url: pupRes.data.primary_image,
          kind: 'image'
        });
        setRelatedPuppies(relRes.data);
      } catch (err) {
        console.error("Failed loading puppy details", err);
        setError("Companion not found or listing has been archived.");
      } finally {
        setLoading(false);
      }
    };
    fetchDossier();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [slug]);

  if (loading) {
    return (
      <div className="gutter mx-auto min-h-[80vh] max-w-[110rem] pt-32 text-center">
        <div className="w-12 h-12 border-4 border-toffee border-t-transparent rounded-full animate-spin mx-auto mb-4" />
        <p className="font-scrawl text-lg text-cocoa">opening puppy storybook...</p>
      </div>
    );
  }

  if (error || !puppy) {
    return (
      <div className="gutter mx-auto min-h-[60vh] max-w-lg pt-32 text-center space-y-4">
        <h1 className="font-plush text-3xl text-cocoa">Puppy Not Found</h1>
        <p className="text-cocoa-soft">The puppy you are searching for may have found their forever home.</p>
        <Link to="/puppies" className="btn btn-primary inline-flex">
          Return to available puppies
        </Link>
      </div>
    );
  }

  const isAvailable = puppy.status === 'available';
  const allMedia = [
    { url: puppy.primary_image, kind: 'image' },
    ...(puppy.images || []).map(img => ({ url: img.display_url || img.image_url, kind: 'image' })),
  ];
  if (puppy.video_url) {
    allMedia.push({ url: puppy.video_url, kind: 'video' });
  }

  const handleWhatsApp = () => {
    const text = encodeURIComponent(
      `Hello TeddyPups! I'm interested in adopting ${puppy.name} (${puppy.breed_name}), AED ${Number(puppy.price_aed).toLocaleString()}.\nhttps://puppy.instabizweb.com/puppies/${slug}`
    );
    window.open(`https://wa.me/919898124987?text=${text}`, '_blank');
  };

  return (
    <div className="relative">
      <SEOHead
        title={`${puppy.name}, ${puppy.breed_name} Puppy | TeddyPups U.A.E.`}
        description={`Meet ${puppy.name}: ${puppy.breed_name}, ${puppy.gender}, ${puppy.age_months} months old. Real photos and video from TeddyPups U.A.E.`}
        ogImage={puppy.primary_image}
      />

      <main id="main" tabIndex="-1" className="relative outline-none">
        <article
          className="tp-storybook"
          style={{
            background: 'linear-gradient(180deg, color-mix(in oklab, #785838 24%, var(--color-milk)) 0, var(--color-milk) 85%)'
          }}
        >
          <div className="gutter mx-auto max-w-[110rem] pb-20 pt-8 md:pt-12">
            {/* Breadcrumb */}
            <nav aria-label="Breadcrumb" className="text-[0.95rem] font-semibold text-cocoa-soft">
              <Link to="/puppies" className="link-ink">Available puppies</Link>
              <span aria-hidden="true"> / </span>
              <span aria-current="page" className="text-cocoa">{puppy.name}</span>
            </nav>

            {/* Chapter 1 Header */}
            <p className="tp-chapter mt-6">
              <span aria-hidden="true" className="tp-chapter__n font-plush">1</span>
              <span className="font-scrawl">hello, it's me</span>
            </p>

            <div className="mt-4 grid gap-10 lg:grid-cols-12 lg:gap-14">
              {/* Media Gallery (7 columns) */}
              <div className="min-w-0 lg:col-span-7 space-y-4">
                <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[2rem] border-2 border-cocoa bg-cream-200 shadow-md">
                  {activeMedia?.kind === 'video' ? (
                    <video
                      src={activeMedia.url}
                      controls
                      autoPlay
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <img
                      src={activeMedia?.url || puppy.primary_image}
                      alt={`${puppy.name}, ${puppy.breed_name}`}
                      className="h-full w-full object-cover"
                    />
                  )}
                  {puppy.video_url && (
                    <span className="absolute bottom-4 left-4 rounded-full bg-cocoa/80 px-3 py-1 text-xs font-semibold text-milk backdrop-blur-sm">
                      Video included
                    </span>
                  )}
                </div>

                {/* Thumbnails */}
                {allMedia.length > 1 && (
                  <div className="flex gap-3 overflow-x-auto pb-2">
                    {allMedia.map((m, idx) => (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => setActiveMedia(m)}
                        className={`relative size-20 shrink-0 overflow-hidden rounded-xl border-2 transition-all ${
                          activeMedia?.url === m.url ? 'border-toffee ring-2 ring-toffee/40' : 'border-cocoa/30 hover:border-cocoa'
                        }`}
                      >
                        {m.kind === 'video' ? (
                          <div className="flex h-full w-full items-center justify-center bg-cocoa text-milk text-xs font-bold">
                            VIDEO
                          </div>
                        ) : (
                          <img
                            src={m.url}
                            alt=""
                            className="h-full w-full object-cover"
                          />
                        )}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Tag / Storybook Dossier (5 columns) */}
              <div className="min-w-0 lg:col-span-5">
                <div className="lg:sticky lg:top-[calc(var(--header-h)+2rem)]">
                  <div className="tp-tag tp-board !rounded-[2.2rem_2.2rem_2.2rem_0.6rem] !p-7 md:!p-9 border-2 border-cocoa bg-milk shadow-lg">
                    <span aria-hidden="true" className="tp-tag__ring" />

                    <div className="flex items-center justify-between gap-2">
                      <span className="chip inline-flex items-center gap-1.5 rounded-full border border-cocoa px-3 py-1 text-xs font-bold">
                        <PawIcon />
                        {isAvailable ? 'Available' : 'Reserved / Homed'}
                      </span>
                      <span className="font-scrawl text-sm text-toffee">
                        {puppy.origin === 'imported' ? 'Korea Imported' : 'Dubai Showroom'}
                      </span>
                    </div>

                    <h1 className="font-plush text-4xl text-cocoa mt-4">
                      {puppy.name}
                    </h1>
                    <p className="font-medium text-cocoa-soft text-base mt-1">
                      {puppy.breed_name} • {puppy.gender} • {puppy.age_months} months
                    </p>

                    <div className="mt-6 flex items-baseline gap-3 border-y border-cocoa/15 py-4">
                      <span className="text-sm font-semibold text-cocoa-soft">Adoption fee:</span>
                      <span className="font-plush text-3xl font-bold text-toffee">
                        AED {Number(puppy.price_aed).toLocaleString()}
                      </span>
                    </div>

                    {/* What's included */}
                    <div className="mt-6 space-y-2.5">
                      <p className="font-scrawl text-base text-cocoa">Included with {puppy.name}:</p>
                      <ul className="space-y-2 text-sm text-cocoa/90">
                        <li className="flex items-center gap-2">
                          <PawIcon className="size-3.5 text-toffee" />
                          <span>Official UAE pet passport & microchip registered</span>
                        </li>
                        <li className="flex items-center gap-2">
                          <PawIcon className="size-3.5 text-toffee" />
                          <span>Complete vaccinations & deworming certified</span>
                        </li>
                        <li className="flex items-center gap-2">
                          <PawIcon className="size-3.5 text-toffee" />
                          <span>1-year congenital genetic health guarantee</span>
                        </li>
                        <li className="flex items-center gap-2">
                          <PawIcon className="size-3.5 text-toffee" />
                          <span>Pre-flight or pre-adoption veterinary health clearance</span>
                        </li>
                      </ul>
                    </div>

                    {/* Action buttons */}
                    <div className="mt-8 space-y-3">
                      <button
                        type="button"
                        onClick={handleWhatsApp}
                        className="btn btn-whatsapp w-full !text-base"
                      >
                        WhatsApp us about {puppy.name}
                      </button>
                      <button
                        type="button"
                        onClick={() => setIsModalOpen(true)}
                        className="btn btn-ghost w-full"
                      >
                        Book a viewing appointment
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Chapter 2: Personality & Story */}
            <div className="mt-16 border-t-2 border-cocoa/10 pt-12">
              <p className="tp-chapter">
                <span aria-hidden="true" className="tp-chapter__n font-plush">2</span>
                <span className="font-scrawl">personality &amp; temperament</span>
              </p>
              <div className="mt-6 max-w-3xl space-y-4 text-base leading-relaxed text-cocoa/90">
                <p>
                  {puppy.description || `${puppy.name} is a sweet, playful ${puppy.breed_name} with hypoallergenic fur and a gentle, affectionate temperament. Raised with gentle care and socialization, ready to become a cherished member of your family.`}
                </p>
              </div>
            </div>

            {/* Chapter 3: Safety, Passport & Travel */}
            <div className="mt-16 border-t-2 border-cocoa/10 pt-12">
              <p className="tp-chapter">
                <span aria-hidden="true" className="tp-chapter__n font-plush">3</span>
                <span className="font-scrawl">health, passport &amp; care</span>
              </p>
              <div className="mt-6 grid gap-6 sm:grid-cols-3">
                <div className="rounded-2xl border-2 border-cocoa bg-milk p-6">
                  <h3 className="font-plush text-lg text-cocoa">100% Vet Checked</h3>
                  <p className="mt-2 text-sm text-cocoa/80">
                    Comprehensive full-body examination including heart, lungs, eyes, and patella checks prior to handover.
                  </p>
                </div>
                <div className="rounded-2xl border-2 border-cocoa bg-milk p-6">
                  <h3 className="font-plush text-lg text-cocoa">Microchipped & Vaccinated</h3>
                  <p className="mt-2 text-sm text-cocoa/80">
                    Registered with Dubai Municipality compliant microchip and age-appropriate vaccinations recorded in passport.
                  </p>
                </div>
                <div className="rounded-2xl border-2 border-cocoa bg-milk p-6">
                  <h3 className="font-plush text-lg text-cocoa">1-Year Health Guarantee</h3>
                  <p className="mt-2 text-sm text-cocoa/80">
                    Full contract coverage against congenital and hereditary health disorders for your complete peace of mind.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </article>
      </main>

      <EnquiryModal
        puppy={puppy}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </div>
  );
}
