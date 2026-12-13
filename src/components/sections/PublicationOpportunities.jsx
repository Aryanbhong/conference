

import { BookOpen, BadgeCheck } from 'lucide-react';

export function PublicationOpportunities() {
  const journals = [
    {
      id: 1,
      name: 'International Journal of Organizational Analysis',
      publisher: 'Emerald Publishing',
      indexing: ['Scopus Indexed', 'ABDC B', 'Web of Science ESCI'],
      description:
        'Publishes research covering organizational behaviour, management, organizational development, strategic management and contemporary organizational challenges.',
    },
    {
      id: 2,
      name: 'Empirical Economics Letters',
      publisher: 'Empirical Economics Letters',
      indexing: ['ABDC Listed'],
      description:
        'A peer-reviewed international journal focusing on empirical research across economics and finance, including studies supported by theoretical and quantitative analysis.',
    },
  ];

  return (
    <section
      id="publications"
      aria-labelledby="publication-opportunities-heading"
      className="px-4 py-10 sm:px-6 sm:py-12 md:px-8 lg:px-10"
      style={{ background: '#FFFCF7' }}
    >
      <div className="mx-auto w-full max-w-5xl">

        {/* Heading */}
        <h2
          id="publication-opportunities-heading"
          className="text-center font-serif text-2xl font-bold
            tracking-tight text-[#1F3589]
            sm:text-3xl lg:text-4xl"
          style={{ fontFamily: 'var(--font-serif)' }}
        >
          Publication Opportunities
        </h2>

        <div className="mx-auto mt-3 h-1 w-16 rounded-full bg-[#E5A82B]" />

        {/* Introduction */}
        <p className="mt-7 text-sm leading-7 text-slate-600 sm:text-base">
          Papers presented at the conference will have opportunities
          for publication through the following routes, subject to
          standard review processes:
        </p>

        {/* Partner Journals */}
        <div className="mt-5">
          <h3
            className="mb-4 flex items-center gap-2
              text-base font-bold text-[#1F3589] sm:text-lg"
            style={{ fontFamily: 'var(--font-serif)' }}
          >
            <BookOpen size={19} className="text-[#E5A82B]" />
            Partner Journals
          </h3>

          <ol className="flex flex-col gap-3">
            {journals.map((journal) => (
              <li
                key={journal.id}
                className="
                  group relative flex items-start gap-3
                  overflow-hidden rounded-xl
                  border border-[#1F3589]/10
                  bg-white p-4
                  shadow-[0_5px_20px_rgba(31,53,137,0.04)]
                  transition-all duration-300
                  hover:-translate-y-1
                  hover:border-[#E5A82B]/40
                  hover:shadow-[0_12px_30px_rgba(31,53,137,0.09)]
                  sm:gap-4 sm:p-5
                "
              >
                {/* Accent Line */}
                <div
                  className="
                    absolute inset-y-0 left-0 w-1
                    origin-bottom scale-y-0
                    bg-gradient-to-b from-[#1F3589] to-[#E5A82B]
                    transition-transform duration-300
                    group-hover:scale-y-100
                  "
                />

                {/* Number */}
                <span
                  className="
                    shrink-0 pt-0.5
                    font-serif text-lg font-bold
                    leading-none text-[#E5A82B]/70
                    sm:text-xl
                  "
                  style={{ fontFamily: 'var(--font-serif)' }}
                  aria-hidden="true"
                >
                  {String(journal.id).padStart(2, '0')}
                </span>

                {/* Journal Details */}
                <div className="min-w-0 flex-1">

                  {/* Journal Name */}
                  <h4 className="text-sm font-bold leading-snug text-[#1F3589] sm:text-base">
                    {journal.name}
                  </h4>

                  {/* Publisher and Indexing */}
                  <p className="mt-1 text-xs font-semibold text-slate-500 sm:text-sm">
                    {journal.publisher}
                  </p>

                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {journal.indexing.map((item) => (
                      <span
                        key={item}
                        className="
                          inline-flex items-center gap-1
                          rounded-full border border-[#1F3589]/10
                          bg-[#1F3589]/5 px-2.5 py-1
                          text-[10px] font-bold text-[#1F3589]
                          sm:text-[11px]
                        "
                      >
                        <BadgeCheck size={11} />
                        {item}
                      </span>
                    ))}
                  </div>

                  {/* Description */}
                  <p className="mt-2 text-[11px] leading-relaxed text-slate-500 sm:text-xs">
                    {journal.description}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>

        {/* Existing Publication Paragraph */}
        <div
          className="
            mt-5 rounded-2xl
            border border-[#1F3589]/10
            bg-white p-5
            shadow-[0_8px_30px_rgba(31,53,137,0.06)]
            sm:p-7
          "
        >
          <p className="text-sm leading-7 text-slate-600 sm:text-base">
            Selected high-quality papers presented at the conference will
            be considered for publication in reputed peer-reviewed journals
            indexed in{' '}
            <strong className="font-semibold text-[#1F3589]">
              Scopus, ABDC, Web of Science (WoS)
            </strong>, and other recognized indexing databases, subject to
            the scope, editorial policies, and peer-review requirements of
            the respective journals. Authors may be required to pay an{' '}
            <strong className="font-semibold text-[#1F3589]">
              Article Processing Charge (APC)
            </strong>, wherever applicable, as per the journal's publication
            policy. In addition, the Conference Proceedings and Conference
            Compendium containing abstracts and/or extended abstracts of
            accepted papers will be published with an{' '}
            <strong className="font-semibold text-[#1F3589]">
              ISBN
            </strong>{' '}
            and made available to participants and stakeholders.
          </p>
        </div>

      </div>
    </section>
  );
}

export default PublicationOpportunities;
