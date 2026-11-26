import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import SEOHead from '../components/common/SEOHead';

const FAQ_ITEMS = [
  {
    id: 'q-vaccinated',
    q: 'Are your puppies vaccinated and health-checked?',
    a: 'Yes. All our puppies come with a verified health certificate from licensed vets. Every puppy is vaccinated, dewormed, and thoroughly checked before joining your family.',
    tilt: '-1.6deg',
    pin: 'var(--color-toffee)',
  },
  {
    id: 'q-meet',
    q: 'Can I meet a puppy before I decide?',
    a: 'Yes. Come meet our locally available puppies in our Downtown Dubai showroom and spend time bonding before making your decision.',
    tilt: '1.2deg',
    pin: 'var(--color-sky-deep)',
  },
  {
    id: 'q-same-day',
    q: 'Can I take my puppy home the same day?',
    a: 'Local puppies are available immediately, so you can take your puppy home the same day.',
    tilt: '-0.8deg',
    pin: '#d9a13c',
  },
  {
    id: 'q-import',
    q: 'Do you import puppies from abroad?',
    a: 'Yes. Through our Order Upon Request service we source rare and premium teacup breeds from the most reputable, certified breeders across Europe, Korea, and beyond — and we handle the import for you.',
    tilt: '1.8deg',
    pin: '#c45a6a',
  },
  {
    id: 'q-travel',
    q: 'How does an imported puppy travel to Dubai?',
    a: 'We manage every part of the import process, including health checks, travel arrangements, and the necessary documentation, so your puppy arrives happy, healthy, and stress-free.',
    tilt: '-1.2deg',
    pin: 'var(--color-toffee)',
  },
  {
    id: 'q-photos',
    q: 'Will I see photos and health details first?',
    a: 'Yes. Photos, videos, and health certificates are shared before your puppy travels, and our team sends real photos and health details directly on WhatsApp.',
    tilt: '0.7deg',
    pin: 'var(--color-sky-deep)',
  },
  {
    id: 'q-delivery',
    q: 'Do you deliver?',
    a: 'Yes. We deliver within Dubai, and our trusted international cargo partners deliver puppies safely to loving homes all around the world.',
    tilt: '-1.9deg',
    pin: '#d9a13c',
  },
  {
    id: 'q-breeds',
    q: 'Which breeds do you usually have?',
    a: 'Breeds we regularly have include Maltipoo, Pomeranian, Poodle and Bichon, plus rare teacup lines such as Korean teacup poodles, Maltese, Pom and Yorkie.',
    tilt: '1.4deg',
    pin: '#c45a6a',
  },
  {
    id: 'q-aftercare',
    q: 'Is there help after my puppy comes home?',
    a: 'Yes. Our team is available 24/7 and offers advice on training, nutrition, and general care to ensure a smooth transition for you and your new furry friend.',
    tilt: '-1.6deg',
    pin: 'var(--color-toffee)',
  },
];

export default function FAQPage() {
  const [openId, setOpenId] = useState(null);
  const [query, setQuery] = useState('');

  const filteredItems = useMemo(() => {
    if (!query.trim()) return FAQ_ITEMS;
    const lower = query.toLowerCase();
    return FAQ_ITEMS.filter(
      item => item.q.toLowerCase().includes(lower) || item.a.toLowerCase().includes(lower)
    );
  }, [query]);

  const toggleItem = (id) => {
    setOpenId(prev => (prev === id ? null : id));
  };

  return (
    <div className="relative">
      <SEOHead
        title="Frequently Asked Questions | TeddyPups U.A.E."
        description="Everything you need to know about puppy health guarantees, vaccinations, microchips, viewing, and delivery in Dubai."
      />
      <main id="main" tabIndex="-1" className="relative outline-none">
        <div data-page="faq" className="tp-page">
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html: JSON.stringify({
                '@context': 'https://schema.org',
                '@type': 'FAQPage',
                mainEntity: FAQ_ITEMS.map(i => ({
                  '@type': 'Question',
                  name: i.q,
                  acceptedAnswer: {
                    '@type': 'Answer',
                    text: i.a,
                  },
                })),
              }),
            }}
          />

          <section
            data-pup-scene="true"
            data-tone="dark"
            className="tp-scene tp-faqroom overflow-hidden"
            style={{ '--sky-top': '#a95e32', '--sky-bottom': '#331c11' }}
            aria-labelledby="faq-title"
          >
            <div className="gutter relative mx-auto max-w-[110rem] pb-24 pt-10 md:pt-16">
              <header className="max-w-4xl">
                <h1 id="faq-title" className="font-plush text-giant">Questions &amp; answers</h1>
                <p className="text-lede mt-6 max-w-[52ch] text-[var(--ink-soft)]">
                  Can&#x27;t find what you&#x27;re looking for? Message us on WhatsApp — our team is available 24/7.
                </p>
              </header>

              <div className="mt-12 md:mt-16">
                <div className="tp-notes" data-open={openId ? 'true' : undefined}>
                  <aside className="tp-notes__side" aria-label="Find a question">
                    <label htmlFor="faq-search-input" className="font-scrawl tp-notes__label">
                      sniff out a question
                    </label>
                    <div className="tp-notes__search">
                      <svg viewBox="0 0 24 24" aria-hidden="true" className="tp-notes__lens">
                        <circle cx="10.5" cy="10.5" r="6.5"></circle>
                        <path d="m15.5 15.5 5 5"></path>
                      </svg>
                      <input
                        id="faq-search-input"
                        type="search"
                        placeholder="delivery, Korea, vaccinated…"
                        autoComplete="off"
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                      />
                    </div>
                    <p className="tp-notes__count" aria-live="polite">
                      {filteredItems.length === 1
                        ? '1 note on the board'
                        : `${filteredItems.length} notes on the board`}
                    </p>

                    <div className="tp-notes__teddy">
                      <span aria-hidden="true" className="tp-notes__bubble font-plush">
                        <span className="tp-notes__q">?</span>
                        <span className="tp-notes__a">!</span>
                      </span>
                      <div className="pup-buddy" data-facing="right">
                        <svg
                          viewBox="0 0 300 240"
                          style={{ overflow: 'visible' }}
                          role="img"
                          aria-label="Teddy, reading the notes"
                          focusable="false"
                        >
                          <g data-p="root">
                            <ellipse
                              data-p="shadow"
                              cx="150"
                              cy="230"
                              rx="92"
                              ry="7"
                              fill="#2a170e"
                              opacity="0.12"
                              style={{ transformBox: 'fill-box', transformOrigin: 'center' }}
                            ></ellipse>
                            <g data-p="body" transform="translate(0 -2) rotate(-24 196 206) translate(196 0) scale(1 1) translate(-196 0)">
                              <path d="M76.8 175.6Q69.0 167.9 78.2 160.7Q76.6 151.8 90.3 147.3Q95.2 138.9 110.9 137.9Q121.6 131.3 136.7 134.0Q151.1 130.5 162.9 136.4Q178.7 136.4 185.3 144.5Q199.7 148.2 199.7 157.1Q210.3 163.7 203.9 171.9Q208.7 180.4 197.0 186.3Q195.3 195.2 180.3 198.0Q172.3 205.7 156.6 204.8Q143.7 210.0 130.0 205.6Q114.5 207.4 105.1 200.2Q89.7 198.3 86.3 189.6Q73.6 184.3 76.8 175.6Z" fill="#f2be6b" stroke="#2a170e" strokeWidth="3.4" strokeLinejoin="round" strokeLinecap="round"></path>
                              <circle cx="150" cy="115" r="46" fill="#f2be6b" stroke="#2a170e" strokeWidth="3.4"></circle>
                              <circle cx="136" cy="112" r="5" fill="#2a170e"></circle>
                              <circle cx="164" cy="112" r="5" fill="#2a170e"></circle>
                              <ellipse cx="150" cy="124" rx="7" ry="5" fill="#2a170e"></ellipse>
                              <path d="M144 128 Q150 134 156 128" fill="none" stroke="#2a170e" strokeWidth="2.5" strokeLinecap="round"></path>
                              <circle cx="126" cy="122" r="6" fill="#ffb4a2" opacity="0.6"></circle>
                              <circle cx="174" cy="122" r="6" fill="#ffb4a2" opacity="0.6"></circle>
                            </g>
                          </g>
                        </svg>
                      </div>
                    </div>

                    <a
                      href="https://wa.me/971500000000"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-whatsapp tp-notes__ask"
                    >
                      Ask your own question
                    </a>
                  </aside>

                  <div className="tp-notes__board">
                    {filteredItems.length > 0 ? (
                      <ul className="tp-notes__list">
                        {filteredItems.map((item, index) => {
                          const isOpen = openId === item.id;
                          return (
                            <li
                              key={item.id}
                              className="tp-note"
                              data-reveal="true"
                              data-unfolded={isOpen ? 'true' : undefined}
                              style={{
                                '--tilt': item.tilt,
                                '--pin': item.pin,
                                '--i': String(index),
                              }}
                            >
                              <span aria-hidden="true" className="tp-note__pin"></span>
                              <h2 className="tp-note__q">
                                <button
                                  type="button"
                                  id={`q-${item.id}`}
                                  aria-expanded={isOpen}
                                  aria-controls={`a-${item.id}`}
                                  onClick={() => toggleItem(item.id)}
                                >
                                  <span className="font-plush-text">{item.q}</span>
                                  <span aria-hidden="true" className="tp-note__chevron"></span>
                                </button>
                              </h2>
                              <div
                                id={`a-${item.id}`}
                                role="region"
                                aria-labelledby={`q-${item.id}`}
                                className="tp-note__answer"
                              >
                                <div className="tp-note__flap">
                                  <p>{item.a}</p>
                                </div>
                              </div>
                            </li>
                          );
                        })}
                      </ul>
                    ) : (
                      <div className="tp-note tp-note--empty text-center font-plush text-lg text-cocoa">
                        No questions match "{query}". Try another word or message us on WhatsApp!
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}
