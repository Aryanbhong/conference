
// // // // import { conference } from '../../data/conference';
// // // // import { Button } from '../ui/Button';
// // // // import { Badge } from '../ui/Badge';

// // // // import {
// // // //   MapPin,
// // // //   Wifi,
// // // //   ArrowUpRight,
// // // //   Download,
// // // // } from 'lucide-react';

// // // // export function Hero() {
// // // //   async function downloadBrochure() {
// // // //     try {
// // // //       const response = await fetch('/documents/IC-NBITS%20Brochure.pdf');

// // // //       if (!response.ok) {
// // // //         throw new Error('Brochure PDF not found');
// // // //       }

// // // //       const blob = await response.blob();
// // // //       const url = window.URL.createObjectURL(blob);

// // // //       const link = document.createElement('a');
// // // //       link.href = url;
// // // //       link.download = 'IC-NBITS Brochure.pdf';

// // // //       document.body.appendChild(link);
// // // //       link.click();
// // // //       link.remove();

// // // //       window.URL.revokeObjectURL(url);
// // // //     } catch (error) {
// // // //       console.error('Brochure download failed:', error);
// // // //       alert('Unable to download the brochure. Please try again.');
// // // //     }
// // // //   }

// // // //   return (
// // // //     <section
// // // //       id="hero"
// // // //       aria-label="Conference introduction"
// // // //       className="relative isolate overflow-hidden bg-[#FEF7E6]"
// // // //     >
// // // //       {/* Campus background */}
// // // //       <div className="absolute inset-0 z-0">
// // // //         <img
// // // //           src="/Campus Sketch.png"
// // // //           alt=""
// // // //           aria-hidden="true"
// // // //           fetchPriority="high"
// // // //           className="absolute inset-0 h-full w-full object-cover object-center"
// // // //         />

// // // //         <div className="absolute inset-0 bg-[#FEF7E6]/65" />

// // // //         <div className="absolute inset-0 bg-gradient-to-b from-[#FFFDF7]/80 via-transparent to-[#FEF7E6]/35" />

// // // //         <div className="absolute inset-0 bg-gradient-to-br from-[#E5A82B]/10 via-transparent to-[#E5A82B]/15" />
// // // //       </div>

// // // //       {/* Decorative circles */}
// // // //       <div
// // // //         aria-hidden="true"
// // // //         className="pointer-events-none absolute -left-32 -top-36 z-[1] h-[320px] w-[320px] rounded-full border-2 border-gold/35 shadow-[0_0_50px_rgba(229,168,43,0.12)]"
// // // //       >
// // // //         <div className="absolute inset-6 rounded-full border border-gold/25" />
// // // //         <div className="absolute inset-12 rounded-full border border-gold/15" />
// // // //       </div>

// // // //       <div
// // // //         aria-hidden="true"
// // // //         className="pointer-events-none absolute -right-32 -top-32 z-[1] h-[300px] w-[300px] rounded-full border-2 border-gold/30"
// // // //       >
// // // //         <div className="absolute inset-6 rounded-full border border-gold/20" />
// // // //         <div className="absolute inset-12 rounded-full border border-gold/15" />
// // // //       </div>

// // // //       {/* Dotted patterns */}
// // // //       <div
// // // //         aria-hidden="true"
// // // //         className="pointer-events-none absolute left-5 top-1/3 z-[1] hidden h-28 w-24 opacity-40 md:block [background-image:radial-gradient(#E5A82B_2px,transparent_2px)] [background-size:16px_16px]"
// // // //       />

// // // //       <div
// // // //         aria-hidden="true"
// // // //         className="pointer-events-none absolute right-5 top-1/3 z-[1] hidden h-28 w-24 opacity-40 md:block [background-image:radial-gradient(#E5A82B_2px,transparent_2px)] [background-size:16px_16px]"
// // // //       />

// // // //       {/* Main content */}
// // // //       <div
// // // //         className="
// // // //           relative z-10 mx-auto flex max-w-7xl
// // // //           flex-col items-center px-4
// // // //           pb-28 pt-12 text-center
// // // //           sm:px-8 sm:pb-32 sm:pt-14
// // // //           md:pb-36 md:pt-16
// // // //           lg:pb-40 lg:pt-20
// // // //         "
// // // //       >
// // // //         {/* Conference details */}
// // // //         <Badge
// // // //           variant="default"
// // // //           className="
// // // //             mb-5 flex flex-wrap justify-center
// // // //             gap-2 border-gold/40
// // // //             bg-white/75 px-4 py-2.5
// // // //             shadow-[0_8px_30px_rgba(31,53,137,0.08)]
// // // //             backdrop-blur-xl sm:gap-3
// // // //           "
// // // //         >
// // // //           <span className="font-bold text-gold-dark">
// // // //             {conference.dates}
// // // //           </span>

// // // //           <span className="text-slate-400">·</span>

// // // //           <Wifi size={14} className="text-navy" />

// // // //           <span>{conference.mode} Mode</span>

// // // //           <span className="text-slate-400">·</span>

// // // //           <MapPin size={14} className="text-navy" />

// // // //           <span>{conference.city}</span>
// // // //         </Badge>

// // // //         {/* Main heading */}
// // // //         <h1
// // // //           className="
// // // //             mb-4 max-w-5xl
// // // //             font-serif text-3xl
// // // //             font-bold leading-[1.12]
// // // //             tracking-tight text-navy
// // // //             sm:text-4xl
// // // //             md:text-5xl
// // // //             lg:text-6xl
// // // //             xl:text-7xl
// // // //           "
// // // //           style={{ fontFamily: 'var(--font-serif)' }}
// // // //         >
// // // //           Where research
// // // //           <br />

// // // //           <span className="relative inline-block">
// // // //             meets nation-building

// // // //             <span
// // // //               aria-hidden="true"
// // // //               className="
// // // //                 absolute -bottom-2 left-1/2
// // // //                 h-1 w-2/3 -translate-x-1/2
// // // //                 rounded-full
// // // //                 bg-gradient-to-r
// // // //                 from-transparent via-gold to-transparent
// // // //               "
// // // //             />
// // // //           </span>
// // // //         </h1>

// // // //         {/* Decorative divider */}
// // // //         <div aria-hidden="true" className="my-5 flex items-center gap-3">
// // // //           <span className="h-px w-10 bg-gold/50 sm:w-16" />
// // // //           <span className="h-2 w-2 rotate-45 bg-gold" />
// // // //           <span className="h-px w-10 bg-gold/50 sm:w-16" />
// // // //         </div>

// // // //         {/* Description */}
// // // //         <p
// // // //           className="
// // // //             mb-6 max-w-3xl
// // // //             text-sm leading-6
// // // //             text-[#39465C]
// // // //             sm:text-base sm:leading-7
// // // //             md:text-lg
// // // //           "
// // // //         >
// // // //           Call for papers with publication opportunities in
// // // //           Scopus / ABDC / peer-reviewed listed journals and
// // // //           conference proceedings with ISBN number.
// // // //         </p>

// // // //         {/* CTA buttons */}
// // // //         <div className="flex flex-wrap justify-center gap-3">
// // // //           <Button
// // // //             variant="primary"
// // // //             size="lg"
// // // //             href="/"
// // // //             target="_blank"
// // // //             rel="noopener noreferrer"
// // // //             className="min-w-[180px] rounded-full"
// // // //           >
// // // //             Submit Paper
// // // //             <ArrowUpRight size={18} />
// // // //           </Button>

// // // //           <Button
// // // //             variant="secondary"
// // // //             size="lg"
// // // //             onClick={downloadBrochure}
// // // //             className="
// // // //               min-w-[200px]
// // // //               rounded-full border-2
// // // //               border-navy bg-white/60
// // // //               backdrop-blur-md
// // // //             "
// // // //           >
// // // //             <Download size={18} />
// // // //             Download Brochure
// // // //           </Button>
// // // //         </div>
// // // //       </div>

// // // //       {/* Compact bottom navy and gold waves */}
// // // //       <div
// // // //         aria-hidden="true"
// // // //         className="
// // // //           pointer-events-none absolute
// // // //           bottom-0 left-0 z-20
// // // //           h-20 w-full overflow-hidden
// // // //           sm:h-24 md:h-28
// // // //         "
// // // //       >
// // // //         <svg
// // // //           viewBox="0 0 1440 180"
// // // //           preserveAspectRatio="none"
// // // //           className="absolute bottom-0 h-full w-full"
// // // //         >
// // // //           <path
// // // //             d="M0 105 C230 35 420 150 720 90 S1180 35 1440 110 L1440 180 L0 180 Z"
// // // //             fill="#E5A82B"
// // // //           />

// // // //           <path
// // // //             d="M0 120 C230 50 420 165 720 105 S1180 50 1440 125 L1440 180 L0 180 Z"
// // // //             fill="#1F3589"
// // // //           />

// // // //           <path
// // // //             d="M0 145 C240 85 430 175 720 130 S1180 80 1440 145 L1440 180 L0 180 Z"
// // // //             fill="#172967"
// // // //           />
// // // //         </svg>
// // // //       </div>
// // // //     </section>
// // // //   );
// // // // }

// // // // export default Hero;


// // // import { conference } from '../../data/conference';
// // // import { Button } from '../ui/Button';
// // // import { Badge } from '../ui/Badge';

// // // import {
// // //   MapPin,
// // //   Wifi,
// // //   ArrowUpRight,
// // //   Download,
// // // } from 'lucide-react';

// // // export function Hero() {
// // //   async function downloadBrochure() {
// // //     try {
// // //       const response = await fetch('/documents/IC-NBITS%20Brochure.pdf');

// // //       if (!response.ok) {
// // //         throw new Error('Brochure PDF not found');
// // //       }

// // //       const blob = await response.blob();
// // //       const url = window.URL.createObjectURL(blob);

// // //       const link = document.createElement('a');
// // //       link.href = url;
// // //       link.download = 'IC-NBITS Brochure.pdf';

// // //       document.body.appendChild(link);
// // //       link.click();
// // //       link.remove();

// // //       window.URL.revokeObjectURL(url);
// // //     } catch (error) {
// // //       console.error('Brochure download failed:', error);
// // //       alert('Unable to download the brochure. Please try again.');
// // //     }
// // //   }

// // //   return (
// // //     <section
// // //       id="hero"
// // //       aria-label="Conference introduction"
// // //       className="relative isolate overflow-hidden bg-[#FEF7E6]"
// // //     >
// // //       {/* Campus background */}
// // //       <div className="absolute inset-0 z-0">
// // //         <img
// // //           src="/Campus Sketch.png"
// // //           alt=""
// // //           aria-hidden="true"
// // //           fetchPriority="high"
// // //           className="absolute inset-0 h-full w-full object-cover object-center"
// // //         />

// // //         <div className="absolute inset-0 bg-[#FEF7E6]/65" />

// // //         <div className="absolute inset-0 bg-gradient-to-b from-[#FFFDF7]/80 via-transparent to-[#FEF7E6]/35" />

// // //         <div className="absolute inset-0 bg-gradient-to-br from-[#E5A82B]/10 via-transparent to-[#E5A82B]/15" />
// // //       </div>

// // //       {/* Decorative circles */}
// // //       <div
// // //         aria-hidden="true"
// // //         className="pointer-events-none absolute -left-32 -top-36 z-[1] h-[320px] w-[320px] rounded-full border-2 border-gold/35 shadow-[0_0_50px_rgba(229,168,43,0.12)]"
// // //       >
// // //         <div className="absolute inset-6 rounded-full border border-gold/25" />
// // //         <div className="absolute inset-12 rounded-full border border-gold/15" />
// // //       </div>

// // //       <div
// // //         aria-hidden="true"
// // //         className="pointer-events-none absolute -right-32 -top-32 z-[1] h-[300px] w-[300px] rounded-full border-2 border-gold/30"
// // //       >
// // //         <div className="absolute inset-6 rounded-full border border-gold/20" />
// // //         <div className="absolute inset-12 rounded-full border border-gold/15" />
// // //       </div>

// // //       {/* Dotted patterns */}
// // //       <div
// // //         aria-hidden="true"
// // //         className="pointer-events-none absolute left-5 top-1/3 z-[1] hidden h-28 w-24 opacity-40 md:block [background-image:radial-gradient(#E5A82B_2px,transparent_2px)] [background-size:16px_16px]"
// // //       />

// // //       <div
// // //         aria-hidden="true"
// // //         className="pointer-events-none absolute right-5 top-1/3 z-[1] hidden h-28 w-24 opacity-40 md:block [background-image:radial-gradient(#E5A82B_2px,transparent_2px)] [background-size:16px_16px]"
// // //       />

// // //       {/* Main content */}
// // //       <div
// // //         className="
// // //           relative z-10 mx-auto flex max-w-7xl
// // //           flex-col items-center px-4
// // //           pb-28 pt-12 text-center
// // //           sm:px-8 sm:pb-32 sm:pt-14
// // //           md:pb-36 md:pt-16
// // //           lg:pb-40 lg:pt-20
// // //         "
// // //       >
// // //         {/* Conference details */}
// // //         <Badge
// // //           variant="default"
// // //           className="
// // //             mb-5 flex flex-wrap justify-center
// // //             gap-2 border-gold/40
// // //             bg-white/75 px-4 py-2.5
// // //             shadow-[0_8px_30px_rgba(31,53,137,0.08)]
// // //             backdrop-blur-xl sm:gap-3
// // //           "
// // //         >
// // //           <span className="font-bold text-gold-dark">
// // //             2nd & 3rd April 2027
// // //           </span>

// // //           <span className="text-slate-400">·</span>

// // //           <Wifi size={14} className="text-navy" />

// // //           <span>{conference.mode} Mode</span>

// // //           <span className="text-slate-400">·</span>

// // //           <MapPin size={14} className="text-navy" />

// // //           <span>{conference.city}</span>
// // //         </Badge>

// // //         {/* Main heading */}
// // //         <h1
// // //           className="
// // //             mb-4 max-w-5xl
// // //             font-serif text-3xl
// // //             font-bold leading-[1.12]
// // //             tracking-tight text-navy
// // //             sm:text-4xl
// // //             md:text-5xl
// // //             lg:text-6xl
// // //             xl:text-7xl
// // //           "
// // //           style={{ fontFamily: 'var(--font-serif)' }}
// // //         >
// // //           Where research
// // //           <br />

// // //           <span className="relative inline-block">
// // //             meets nation-building

// // //             <span
// // //               aria-hidden="true"
// // //               className="
// // //                 absolute -bottom-2 left-1/2
// // //                 h-1 w-2/3 -translate-x-1/2
// // //                 rounded-full
// // //                 bg-gradient-to-r
// // //                 from-transparent via-gold to-transparent
// // //               "
// // //             />
// // //           </span>
// // //         </h1>

// // //         {/* Decorative divider */}
// // //         <div aria-hidden="true" className="my-5 flex items-center gap-3">
// // //           <span className="h-px w-10 bg-gold/50 sm:w-16" />
// // //           <span className="h-2 w-2 rotate-45 bg-gold" />
// // //           <span className="h-px w-10 bg-gold/50 sm:w-16" />
// // //         </div>

// // //         {/* Description */}
// // //         <p
// // //           className="
// // //             mb-6 max-w-3xl
// // //             text-sm leading-6
// // //             text-[#39465C]
// // //             sm:text-base sm:leading-7
// // //             md:text-lg
// // //           "
// // //         >
// // //           Call for papers with publication opportunities in
// // //           Scopus / ABDC / peer-reviewed listed journals and
// // //           conference proceedings with ISBN number.
// // //         </p>

// // //         {/* CTA buttons */}
// // //         <div className="flex flex-wrap justify-center gap-3">
// // //           <Button
// // //             variant="primary"
// // //             size="lg"
// // //             href="/"
// // //             target="_blank"
// // //             rel="noopener noreferrer"
// // //             className="min-w-[180px] rounded-full"
// // //           >
// // //             Submit Paper
// // //             <ArrowUpRight size={18} />
// // //           </Button>

// // //           <Button
// // //             variant="secondary"
// // //             size="lg"
// // //             onClick={downloadBrochure}
// // //             className="
// // //               min-w-[200px]
// // //               rounded-full border-2
// // //               border-navy bg-white/60
// // //               backdrop-blur-md
// // //             "
// // //           >
// // //             <Download size={18} />
// // //             Download Brochure
// // //           </Button>
// // //         </div>
// // //       </div>

// // //       {/* Compact bottom navy and gold waves */}
// // //       <div
// // //         aria-hidden="true"
// // //         className="
// // //           pointer-events-none absolute
// // //           bottom-0 left-0 z-20
// // //           h-20 w-full overflow-hidden
// // //           sm:h-24 md:h-28
// // //         "
// // //       >
// // //         <svg
// // //           viewBox="0 0 1440 180"
// // //           preserveAspectRatio="none"
// // //           className="absolute bottom-0 h-full w-full"
// // //         >
// // //           <path
// // //             d="M0 105 C230 35 420 150 720 90 S1180 35 1440 110 L1440 180 L0 180 Z"
// // //             fill="#E5A82B"
// // //           />

// // //           <path
// // //             d="M0 120 C230 50 420 165 720 105 S1180 50 1440 125 L1440 180 L0 180 Z"
// // //             fill="#1F3589"
// // //           />

// // //           <path
// // //             d="M0 145 C240 85 430 175 720 130 S1180 80 1440 145 L1440 180 L0 180 Z"
// // //             fill="#172967"
// // //           />
// // //         </svg>
// // //       </div>
// // //     </section>
// // //   );
// // // }

// // // export default Hero;



// // import { conference } from '../../data/conference';
// // import { Button } from '../ui/Button';
// // import { Badge } from '../ui/Badge';

// // import {
// //   MapPin,
// //   Wifi,
// //   ArrowUpRight,
// //   Download,
// // } from 'lucide-react';

// // export function Hero() {
// //   async function downloadBrochure() {
// //     try {
// //       const response = await fetch('/documents/IC-BD%20Brochure.pdf');

// //       if (!response.ok) {
// //         throw new Error('Brochure PDF not found');
// //       }

// //       const blob = await response.blob();
// //       const url = window.URL.createObjectURL(blob);

// //       const link = document.createElement('a');
// //       link.href = url;
// //       link.download = 'IC-BD Brochure.pdf';

// //       document.body.appendChild(link);
// //       link.click();
// //       link.remove();

// //       window.URL.revokeObjectURL(url);
// //     } catch (error) {
// //       console.error('Brochure download failed:', error);
// //       alert('Unable to download the brochure. Please try again.');
// //     }
// //   }

// //   return (
// //     <section
// //       id="hero"
// //       aria-label="Conference introduction"
// //       className="relative isolate overflow-hidden bg-[#FEF7E6]"
// //     >
// //       {/* Campus background */}
// //       <div className="absolute inset-0 z-0">
// //         <img
// //           src="/Campus Sketch.png"
// //           alt=""
// //           aria-hidden="true"
// //           fetchPriority="high"
// //           className="absolute inset-0 h-full w-full object-cover object-center"
// //         />

// //         <div className="absolute inset-0 bg-[#FEF7E6]/65" />

// //         <div className="absolute inset-0 bg-gradient-to-b from-[#FFFDF7]/80 via-transparent to-[#FEF7E6]/35" />

// //         <div className="absolute inset-0 bg-gradient-to-br from-[#E5A82B]/10 via-transparent to-[#E5A82B]/15" />
// //       </div>

// //       {/* Decorative circles */}
// //       <div
// //         aria-hidden="true"
// //         className="pointer-events-none absolute -left-32 -top-36 z-[1] h-[320px] w-[320px] rounded-full border-2 border-gold/35 shadow-[0_0_50px_rgba(229,168,43,0.12)]"
// //       >
// //         <div className="absolute inset-6 rounded-full border border-gold/25" />
// //         <div className="absolute inset-12 rounded-full border border-gold/15" />
// //       </div>

// //       <div
// //         aria-hidden="true"
// //         className="pointer-events-none absolute -right-32 -top-32 z-[1] h-[300px] w-[300px] rounded-full border-2 border-gold/30"
// //       >
// //         <div className="absolute inset-6 rounded-full border border-gold/20" />
// //         <div className="absolute inset-12 rounded-full border border-gold/15" />
// //       </div>

// //       {/* Dotted patterns */}
// //       <div
// //         aria-hidden="true"
// //         className="pointer-events-none absolute left-5 top-1/3 z-[1] hidden h-28 w-24 opacity-40 md:block [background-image:radial-gradient(#E5A82B_2px,transparent_2px)] [background-size:16px_16px]"
// //       />

// //       <div
// //         aria-hidden="true"
// //         className="pointer-events-none absolute right-5 top-1/3 z-[1] hidden h-28 w-24 opacity-40 md:block [background-image:radial-gradient(#E5A82B_2px,transparent_2px)] [background-size:16px_16px]"
// //       />

// //       {/* Main content */}
// //       <div
// //         className="
// //           relative z-10 mx-auto flex max-w-7xl
// //           flex-col items-center px-4
// //           pb-28 pt-12 text-center
// //           sm:px-8 sm:pb-32 sm:pt-14
// //           md:pb-36 md:pt-16
// //           lg:pb-40 lg:pt-20
// //         "
// //       >
// //         {/* Conference details */}
// //         <Badge
// //           variant="default"
// //           className="
// //             mb-5 flex flex-wrap justify-center
// //             gap-2 border-gold/40
// //             bg-white/75 px-4 py-2.5
// //             shadow-[0_8px_30px_rgba(31,53,137,0.08)]
// //             backdrop-blur-xl sm:gap-3
// //           "
// //         >
// //           <span className="font-bold text-gold-dark">
// //             2nd & 3rd April 2027
// //           </span>

// //           <span className="text-slate-400">·</span>

// //           <Wifi size={14} className="text-navy" />

// //           <span>{conference.mode} Mode</span>

// //           <span className="text-slate-400">·</span>

// //           <MapPin size={14} className="text-navy" />

// //           <span>{conference.city}</span>
// //         </Badge>

// //         {/* Main heading */}
// //         <h1
// //           className="
// //             mb-4 max-w-5xl
// //             font-serif text-3xl
// //             font-bold leading-[1.12]
// //             tracking-tight text-navy
// //             sm:text-4xl
// //             md:text-5xl
// //             lg:text-6xl
// //             xl:text-7xl
// //           "
// //           style={{ fontFamily: 'var(--font-serif)' }}
// //         >
// //           Beyond Digital:

// //           <br />

// //           <span className="relative inline-block">
// //             Building the Future

// //             <span
// //               aria-hidden="true"
// //               className="
// //                 absolute -bottom-2 left-1/2
// //                 h-1 w-2/3 -translate-x-1/2
// //                 rounded-full
// //                 bg-gradient-to-r
// //                 from-transparent via-gold to-transparent
// //               "
// //             />
// //           </span>
// //         </h1>

// //         {/* Decorative divider */}
// //         <div aria-hidden="true" className="my-5 flex items-center gap-3">
// //           <span className="h-px w-10 bg-gold/50 sm:w-16" />
// //           <span className="h-2 w-2 rotate-45 bg-gold" />
// //           <span className="h-px w-10 bg-gold/50 sm:w-16" />
// //         </div>

// //         {/* Description */}
// //         <p
// //           className="
// //             mb-6 max-w-3xl
// //             text-sm leading-6
// //             text-[#39465C]
// //             sm:text-base sm:leading-7
// //             md:text-lg
// //           "
// //         >
// //           Building Adaptive, Intelligent and Sustainable Organizations
// //           through innovation, emerging technologies, strategic thinking
// //           and sustainable business practices.
// //         </p>

// //         {/* CTA buttons */}
// //         <div className="flex flex-wrap justify-center gap-3">
// //           <Button
// //             variant="primary"
// //             size="lg"
// //             href="/"
// //             target="_blank"
// //             rel="noopener noreferrer"
// //             className="min-w-[180px] rounded-full"
// //           >
// //             Submit Paper
// //             <ArrowUpRight size={18} />
// //           </Button>

// //           <Button
// //             variant="secondary"
// //             size="lg"
// //             onClick={downloadBrochure}
// //             className="
// //               min-w-[200px]
// //               rounded-full border-2
// //               border-navy bg-white/60
// //               backdrop-blur-md
// //             "
// //           >
// //             <Download size={18} />
// //             Download Brochure
// //           </Button>
// //         </div>
// //       </div>

// //       {/* Compact bottom navy and gold waves */}
// //       <div
// //         aria-hidden="true"
// //         className="
// //           pointer-events-none absolute
// //           bottom-0 left-0 z-20
// //           h-20 w-full overflow-hidden
// //           sm:h-24 md:h-28
// //         "
// //       >
// //         <svg
// //           viewBox="0 0 1440 180"
// //           preserveAspectRatio="none"
// //           className="absolute bottom-0 h-full w-full"
// //         >
// //           <path
// //             d="M0 105 C230 35 420 150 720 90 S1180 35 1440 110 L1440 180 L0 180 Z"
// //             fill="#E5A82B"
// //           />

// //           <path
// //             d="M0 120 C230 50 420 165 720 105 S1180 50 1440 125 L1440 180 L0 180 Z"
// //             fill="#1F3589"
// //           />

// //           <path
// //             d="M0 145 C240 85 430 175 720 130 S1180 80 1440 145 L1440 180 L0 180 Z"
// //             fill="#172967"
// //           />
// //         </svg>
// //       </div>
// //     </section>
// //   );
// // }

// // export default Hero;




// import { useState } from 'react';
// import { createPortal } from 'react-dom';

// import { Button } from '../ui/Button';

// import {
//   ArrowUpRight,
//   Download,
//   X,
//   User,
//   Mail,
//   Building2,
//   GraduationCap,
// } from 'lucide-react';

// export function Hero() {
//   const [isModalOpen, setIsModalOpen] = useState(false);

//   const [formData, setFormData] = useState({
//     firstName: '',
//     lastName: '',
//     email: '',
//     organization: '',
//     category: '',
//   });

//   function handleChange(e) {
//     const { name, value } = e.target;

//     setFormData((prev) => ({
//       ...prev,
//       [name]: value,
//     }));
//   }

//   async function downloadBrochure() {
//     try {
//       const response = await fetch('/documents/IC-BD%20Brochure.pdf');

//       if (!response.ok) {
//         throw new Error('Brochure PDF not found');
//       }

//       const blob = await response.blob();
//       const url = window.URL.createObjectURL(blob);

//       const link = document.createElement('a');
//       link.href = url;
//       link.download = 'IC-BD Brochure.pdf';

//       document.body.appendChild(link);
//       link.click();
//       link.remove();

//       window.URL.revokeObjectURL(url);

//       setIsModalOpen(false);

//       setFormData({
//         firstName: '',
//         lastName: '',
//         email: '',
//         organization: '',
//         category: '',
//       });
//     } catch (error) {
//       console.error('Brochure download failed:', error);
//       alert('Unable to download the brochure. Please try again.');
//     }
//   }

//   async function handleSubmit(e) {
//     e.preventDefault();
//     await downloadBrochure();
//   }

//   return (
//     <section
//       id="hero"
//       aria-label="Conference introduction"
//       className="relative isolate overflow-hidden bg-[#FEF7E6]"
//     >
//       {/* Campus background */}
//       <div className="absolute inset-0 z-0">
//         <img
//           src="/Campus Sketch.png"
//           alt=""
//           aria-hidden="true"
//           fetchPriority="high"
//           className="absolute inset-0 h-full w-full object-cover object-center"
//         />

//         <div className="absolute inset-0 bg-[#FEF7E6]/65" />

//         <div className="absolute inset-0 bg-gradient-to-b from-[#FFFDF7]/80 via-transparent to-[#FEF7E6]/35" />

//         <div className="absolute inset-0 bg-gradient-to-br from-[#E5A82B]/10 via-transparent to-[#E5A82B]/15" />
//       </div>

//       {/* Decorative circles */}
//       <div
//         aria-hidden="true"
//         className="pointer-events-none absolute -left-32 -top-36 z-[1] h-[320px] w-[320px] rounded-full border-2 border-gold/35 shadow-[0_0_50px_rgba(229,168,43,0.12)]"
//       >
//         <div className="absolute inset-6 rounded-full border border-gold/25" />
//         <div className="absolute inset-12 rounded-full border border-gold/15" />
//       </div>

//       <div
//         aria-hidden="true"
//         className="pointer-events-none absolute -right-32 -top-32 z-[1] h-[300px] w-[300px] rounded-full border-2 border-gold/30"
//       >
//         <div className="absolute inset-6 rounded-full border border-gold/20" />
//         <div className="absolute inset-12 rounded-full border border-gold/15" />
//       </div>

//       {/* Dotted patterns */}
//       <div
//         aria-hidden="true"
//         className="pointer-events-none absolute left-5 top-1/3 z-[1] hidden h-28 w-24 opacity-40 md:block [background-image:radial-gradient(#E5A82B_2px,transparent_2px)] [background-size:16px_16px]"
//       />

//       <div
//         aria-hidden="true"
//         className="pointer-events-none absolute right-5 top-1/3 z-[1] hidden h-28 w-24 opacity-40 md:block [background-image:radial-gradient(#E5A82B_2px,transparent_2px)] [background-size:16px_16px]"
//       />

//       {/* Main content */}
//       <div
//         className="
//           relative z-10 mx-auto flex max-w-7xl
//           flex-col items-center px-4
//           pb-28 pt-12 text-center
//           sm:px-8 sm:pb-32 sm:pt-14
//           md:pb-36 md:pt-16
//           lg:pb-40 lg:pt-20
//         "
//       >
//         {/* Conference Name */}
//         <div className="mb-6">
//           <p
//             className="
//               font-serif text-xl font-bold
//               tracking-[0.18em] text-navy
//               sm:text-2xl md:text-3xl
//             "
//             style={{ fontFamily: 'var(--font-serif)' }}
//           >
//             International Research Conference on Beyond Digital: Building Adaptive, Intelligent and Sustainable Organizations
//           </p>

//           <div className="mx-auto mt-2 h-[2px] w-20 rounded-full bg-gradient-to-r from-transparent via-gold to-transparent" />
//         </div>

//         {/* Organiser Name */}
//         <div className="mb-5 flex flex-col items-center gap-1">
//           <span className="text-[10px] font-semibold uppercase tracking-[0.25em] text-gold-dark sm:text-xs">
//             Organised by
//           </span>

//           <p className="font-serif text-sm font-bold tracking-wide text-navy sm:text-base md:text-lg">
//             SIES College of Management Studies
//           </p>

//           <div className="mt-1 h-[2px] w-16 rounded-full bg-gradient-to-r from-transparent via-gold to-transparent" />
//         </div>

//         {/* Main heading */}
//         <h1
//           className="
//             mb-4 max-w-5xl
//             font-serif text-3xl
//             font-bold leading-[1.12]
//             tracking-tight text-navy
//             sm:text-4xl
//             md:text-5xl
//             lg:text-6xl
//             xl:text-7xl
//           "
//           style={{ fontFamily: 'var(--font-serif)' }}
//         >
//           Beyond Digital:

//           <br />

//           <span className="relative inline-block">
//             Building the Future

//             <span
//               aria-hidden="true"
//               className="
//                 absolute -bottom-2 left-1/2
//                 h-1 w-2/3 -translate-x-1/2
//                 rounded-full
//                 bg-gradient-to-r
//                 from-transparent via-gold to-transparent
//               "
//             />
//           </span>
//         </h1>

//         {/* Decorative divider */}
//         <div aria-hidden="true" className="my-5 flex items-center gap-3">
//           <span className="h-px w-10 bg-gold/50 sm:w-16" />
//           <span className="h-2 w-2 rotate-45 bg-gold" />
//           <span className="h-px w-10 bg-gold/50 sm:w-16" />
//         </div>

//         {/* Description */}
//         <p
//           className="
//             mb-6 max-w-3xl
//             text-sm leading-6
//             text-[#39465C]
//             sm:text-base sm:leading-7
//             md:text-lg
//           "
//         >
//           Building Adaptive, Intelligent and Sustainable Organizations
//           through innovation, emerging technologies, strategic thinking
//           and sustainable business practices.
//         </p>

//         {/* CTA Buttons */}
//         <div className="flex flex-wrap justify-center gap-3">
//           <Button
//             variant="primary"
//             size="lg"
//             href="/"
//             target="_blank"
//             rel="noopener noreferrer"
//             className="min-w-[180px] rounded-full"
//           >
//             Submit Paper
//             <ArrowUpRight size={18} />
//           </Button>

//           <Button
//             variant="secondary"
//             size="lg"
//             onClick={() => setIsModalOpen(true)}
//             className="
//               min-w-[200px]
//               rounded-full border-2
//               border-navy bg-white/60
//               backdrop-blur-md
//             "
//           >
//             <Download size={18} />
//             Download Brochure
//           </Button>
//         </div>
//       </div>

//       {/* Brochure Registration Modal */}
//       {isModalOpen &&
//         createPortal(
//           <div
//             className="
//               fixed inset-0 z-[99999]
//               flex items-center justify-center
//               overflow-y-auto p-4 sm:p-6
//               bg-[#101936]/45
//               backdrop-blur-lg
//             "
//             onMouseDown={(e) => {
//               if (e.target === e.currentTarget) {
//                 setIsModalOpen(false);
//               }
//             }}
//           >
//             {/* Modal Container */}
//             <div
//               role="dialog"
//               aria-modal="true"
//               aria-labelledby="brochure-modal-title"
//               className="
//                 relative my-auto w-full max-w-lg
//                 max-h-[88vh] overflow-y-auto
//                 [scrollbar-width:none]
//                 [&::-webkit-scrollbar]:hidden
//                 rounded-3xl
//                 border border-white/60
//                 bg-[#FFFCF4]/85
//                 shadow-[0_25px_80px_rgba(10,20,50,0.35)]
//                 backdrop-blur-2xl
//               "
//             >
//               {/* Modal Header */}
//               <div
//                 className="
//                   sticky top-0 z-10
//                   border-b border-white/20
//                   bg-[#1F3589]/90
//                   px-5 py-5 text-center text-white
//                   backdrop-blur-xl sm:px-7
//                 "
//               >
//                 <button
//                   type="button"
//                   onClick={() => setIsModalOpen(false)}
//                   aria-label="Close modal"
//                   className="
//                     absolute right-4 top-4
//                     rounded-full border border-white/20
//                     p-2 text-white/80
//                     transition-all duration-200
//                     hover:rotate-90 hover:bg-white/15
//                     hover:text-white
//                   "
//                 >
//                   <X size={20} />
//                 </button>

//                 <div
//                   className="
//                     mx-auto mb-2 flex h-10 w-10
//                     items-center justify-center
//                     rounded-full border border-gold/60
//                     bg-white/10 text-[#E5A82B]
//                     shadow-[0_0_25px_rgba(229,168,43,0.15)]
//                   "
//                 >
//                   <Download size={20} />
//                 </div>

//                 <p className="mb-1 text-[10px] font-semibold uppercase tracking-[0.25em] text-[#E5A82B]">
//                   IC-BD 2027
//                 </p>

//                 <h2
//                   id="brochure-modal-title"
//                   className="font-serif text-xl font-bold sm:text-2xl"
//                 >
//                   Download Conference Brochure
//                 </h2>

//                 <p className="mt-1.5 text-xs leading-5 text-white/75 sm:text-sm">
//                   Share your details to access the conference brochure.
//                 </p>
//               </div>

//               {/* Modal Form */}
//               <form
//                 onSubmit={handleSubmit}
//                 className="space-y-3.5 p-5 sm:p-7"
//               >
//                 {/* First Name and Last Name */}
//                 <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
//                   <div>
//                     <label
//                       htmlFor="firstName"
//                       className="mb-1.5 block text-sm font-semibold text-navy"
//                     >
//                       First Name <span className="text-red-500">*</span>
//                     </label>

//                     <div className="relative">
//                       <User
//                         size={17}
//                         className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
//                       />

//                       <input
//                         id="firstName"
//                         name="firstName"
//                         type="text"
//                         required
//                         autoComplete="given-name"
//                         placeholder="First name"
//                         value={formData.firstName}
//                         onChange={handleChange}
//                         className="
//                           w-full rounded-xl
//                           border border-slate-200/80
//                           bg-white/65 py-3 pl-10 pr-3
//                           text-sm text-slate-700
//                           outline-none transition
//                           placeholder:text-slate-400
//                           focus:border-[#1F3589]
//                           focus:bg-white/90
//                           focus:ring-4 focus:ring-[#1F3589]/10
//                         "
//                       />
//                     </div>
//                   </div>

//                   <div>
//                     <label
//                       htmlFor="lastName"
//                       className="mb-1.5 block text-sm font-semibold text-navy"
//                     >
//                       Last Name <span className="text-red-500">*</span>
//                     </label>

//                     <input
//                       id="lastName"
//                       name="lastName"
//                       type="text"
//                       required
//                       autoComplete="family-name"
//                       placeholder="Last name"
//                       value={formData.lastName}
//                       onChange={handleChange}
//                       className="
//                         w-full rounded-xl
//                         border border-slate-200/80
//                         bg-white/65 px-3 py-3
//                         text-sm text-slate-700
//                         outline-none transition
//                         placeholder:text-slate-400
//                         focus:border-[#1F3589]
//                         focus:bg-white/90
//                         focus:ring-4 focus:ring-[#1F3589]/10
//                       "
//                     />
//                   </div>
//                 </div>

//                 {/* Email */}
//                 <div>
//                   <label
//                     htmlFor="email"
//                     className="mb-1.5 block text-sm font-semibold text-navy"
//                   >
//                     Email Address <span className="text-red-500">*</span>
//                   </label>

//                   <div className="relative">
//                     <Mail
//                       size={17}
//                       className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
//                     />

//                     <input
//                       id="email"
//                       name="email"
//                       type="email"
//                       required
//                       autoComplete="email"
//                       placeholder="you@example.com"
//                       value={formData.email}
//                       onChange={handleChange}
//                       className="
//                         w-full rounded-xl
//                         border border-slate-200/80
//                         bg-white/65 py-3 pl-10 pr-3
//                         text-sm text-slate-700
//                         outline-none transition
//                         placeholder:text-slate-400
//                         focus:border-[#1F3589]
//                         focus:bg-white/90
//                         focus:ring-4 focus:ring-[#1F3589]/10
//                       "
//                     />
//                   </div>
//                 </div>

//                 {/* Organization */}
//                 <div>
//                   <label
//                     htmlFor="organization"
//                     className="mb-1.5 block text-sm font-semibold text-navy"
//                   >
//                     Organization / Institution
//                     <span className="ml-1 text-red-500">*</span>
//                   </label>

//                   <div className="relative">
//                     <Building2
//                       size={17}
//                       className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
//                     />

//                     <input
//                       id="organization"
//                       name="organization"
//                       type="text"
//                       required
//                       autoComplete="organization"
//                       placeholder="College, University or Company"
//                       value={formData.organization}
//                       onChange={handleChange}
//                       className="
//                         w-full rounded-xl
//                         border border-slate-200/80
//                         bg-white/65 py-3 pl-10 pr-3
//                         text-sm text-slate-700
//                         outline-none transition
//                         placeholder:text-slate-400
//                         focus:border-[#1F3589]
//                         focus:bg-white/90
//                         focus:ring-4 focus:ring-[#1F3589]/10
//                       "
//                     />
//                   </div>
//                 </div>

//                 {/* Participant Category */}
//                 <div>
//                   <label
//                     htmlFor="category"
//                     className="mb-1.5 block text-sm font-semibold text-navy"
//                   >
//                     Participant Category
//                     <span className="ml-1 text-red-500">*</span>
//                   </label>

//                   <div className="relative">
//                     <GraduationCap
//                       size={18}
//                       className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
//                     />

//                     <select
//                       id="category"
//                       name="category"
//                       required
//                       value={formData.category}
//                       onChange={handleChange}
//                       className="
//                         w-full appearance-none rounded-xl
//                         border border-slate-200/80
//                         bg-white/65 py-3 pl-10 pr-4
//                         text-sm text-slate-700
//                         outline-none transition
//                         focus:border-[#1F3589]
//                         focus:bg-white/90
//                         focus:ring-4 focus:ring-[#1F3589]/10
//                       "
//                     >
//                       <option value="" disabled>
//                         Select your category
//                       </option>
//                       <option value="Student">Student</option>
//                       <option value="Research Scholar">Research Scholar</option>
//                       <option value="Faculty">Faculty / Academician</option>
//                       <option value="Industry Professional">
//                         Industry Professional
//                       </option>
//                       <option value="Other">Other</option>
//                     </select>
//                   </div>
//                 </div>

//                 {/* Submit Button */}
//                 <button
//                   type="submit"
//                   className="
//                     mt-2 flex w-full items-center
//                     justify-center gap-2 rounded-full
//                     border border-white/20
//                     bg-[#1F3589] px-6 py-3.5
//                     text-sm font-bold text-white
//                     shadow-[0_8px_25px_rgba(31,53,137,0.2)]
//                     transition-all duration-300
//                     hover:-translate-y-0.5
//                     hover:bg-[#172967]
//                     hover:shadow-[0_12px_30px_rgba(31,53,137,0.3)]
//                     focus:outline-none focus:ring-4
//                     focus:ring-[#E5A82B]/40
//                   "
//                 >
//                   <Download size={18} />
//                   Submit & Download Brochure
//                 </button>

//                 <p className="text-center text-xs leading-5 text-slate-500">
//                   Your information is requested for conference brochure access.
//                 </p>
//               </form>

//               {/* Gold Accent */}
//               <div className="h-1.5 bg-gradient-to-r from-[#1F3589] via-[#E5A82B] to-[#1F3589]" />
//             </div>
//           </div>,
//           document.body
//         )}

//       {/* Compact bottom navy and gold waves */}
//       <div
//         aria-hidden="true"
//         className="
//           pointer-events-none absolute
//           bottom-0 left-0 z-20
//           h-20 w-full overflow-hidden
//           sm:h-24 md:h-28
//         "
//       >
//         <svg
//           viewBox="0 0 1440 180"
//           preserveAspectRatio="none"
//           className="absolute bottom-0 h-full w-full"
//         >
//           <path
//             d="M0 105 C230 35 420 150 720 90 S1180 35 1440 110 L1440 180 L0 180 Z"
//             fill="#E5A82B"
//           />

//           <path
//             d="M0 120 C230 50 420 165 720 105 S1180 50 1440 125 L1440 180 L0 180 Z"
//             fill="#1F3589"
//           />

//           <path
//             d="M0 145 C240 85 430 175 720 130 S1180 80 1440 145 L1440 180 L0 180 Z"
//             fill="#172967"
//           />
//         </svg>
//       </div>
//     </section>
//   );
// }

// export default Hero;




// import { useState } from 'react';
// import { createPortal } from 'react-dom';

// import { Button } from '../ui/Button';

// import {
//   ArrowUpRight,
//   Download,
//   X,
//   User,
//   Mail,
//   Building2,
//   GraduationCap,
// } from 'lucide-react';

// export function Hero() {
//   const [isModalOpen, setIsModalOpen] = useState(false);

//   const [formData, setFormData] = useState({
//     firstName: '',
//     lastName: '',
//     email: '',
//     organization: '',
//     category: '',
//   });

//   function handleChange(e) {
//     const { name, value } = e.target;

//     setFormData((prev) => ({
//       ...prev,
//       [name]: value,
//     }));
//   }

//   async function downloadBrochure() {
//     try {
//       const response = await fetch('/documents/IC-BD%20Brochure.pdf');

//       if (!response.ok) {
//         throw new Error('Brochure PDF not found');
//       }

//       const blob = await response.blob();
//       const url = window.URL.createObjectURL(blob);

//       const link = document.createElement('a');
//       link.href = url;
//       link.download = 'IC-BD Brochure.pdf';

//       document.body.appendChild(link);
//       link.click();
//       link.remove();

//       window.URL.revokeObjectURL(url);

//       setIsModalOpen(false);

//       setFormData({
//         firstName: '',
//         lastName: '',
//         email: '',
//         organization: '',
//         category: '',
//       });
//     } catch (error) {
//       console.error('Brochure download failed:', error);
//       alert('Unable to download the brochure. Please try again.');
//     }
//   }

//   async function handleSubmit(e) {
//     e.preventDefault();
//     await downloadBrochure();
//   }

//   return (
//     <section
//       id="hero"
//       aria-label="Conference introduction"
//       className="relative isolate overflow-hidden bg-[#FEF7E6]"
//     >
//       {/* Campus background */}
//       <div className="absolute inset-0 z-0">
//         <img
//           src="/Campus Sketch.png"
//           alt=""
//           aria-hidden="true"
//           fetchPriority="high"
//           className="absolute inset-0 h-full w-full object-cover object-center"
//         />

//         <div className="absolute inset-0 bg-[#FEF7E6]/65" />

//         <div className="absolute inset-0 bg-gradient-to-b from-[#FFFDF7]/80 via-transparent to-[#FEF7E6]/35" />

//         <div className="absolute inset-0 bg-gradient-to-br from-[#E5A82B]/10 via-transparent to-[#E5A82B]/15" />
//       </div>

//       {/* Decorative circles */}
//       <div
//         aria-hidden="true"
//         className="pointer-events-none absolute -left-32 -top-36 z-[1] h-[320px] w-[320px] rounded-full border-2 border-gold/35 shadow-[0_0_50px_rgba(229,168,43,0.12)]"
//       >
//         <div className="absolute inset-6 rounded-full border border-gold/25" />
//         <div className="absolute inset-12 rounded-full border border-gold/15" />
//       </div>

//       <div
//         aria-hidden="true"
//         className="pointer-events-none absolute -right-32 -top-32 z-[1] h-[300px] w-[300px] rounded-full border-2 border-gold/30"
//       >
//         <div className="absolute inset-6 rounded-full border border-gold/20" />
//         <div className="absolute inset-12 rounded-full border border-gold/15" />
//       </div>

//       {/* Dotted patterns */}
//       <div
//         aria-hidden="true"
//         className="pointer-events-none absolute left-5 top-1/3 z-[1] hidden h-28 w-24 opacity-40 md:block [background-image:radial-gradient(#E5A82B_2px,transparent_2px)] [background-size:16px_16px]"
//       />

//       <div
//         aria-hidden="true"
//         className="pointer-events-none absolute right-5 top-1/3 z-[1] hidden h-28 w-24 opacity-40 md:block [background-image:radial-gradient(#E5A82B_2px,transparent_2px)] [background-size:16px_16px]"
//       />

//       {/* Main content */}
//       <div
//         className="
//           relative z-10 mx-auto flex max-w-7xl
//           flex-col items-center px-4
//           pb-28 pt-12 text-center
//           sm:px-8 sm:pb-32 sm:pt-14
//           md:pb-36 md:pt-16
//           lg:pb-40 lg:pt-20
//         "
//       >
//         {/* Conference Title */}
//         <div className="mb-6 max-w-5xl">
//           <p
//             className="
//               font-serif text-sm font-semibold
//               uppercase tracking-[0.18em]
//               text-[#1F3589]
//               sm:text-base md:text-lg
//             "
//             style={{ fontFamily: 'var(--font-serif)' }}
//           >
//             International Research Conference
//           </p>

//           <h1
//             className="
//               mt-3 font-serif
//               text-3xl font-bold leading-tight
//               tracking-tight text-[#1F3589]
//               sm:text-4xl md:text-5xl lg:text-6xl
//             "
//             style={{ fontFamily: 'var(--font-serif)' }}
//           >
//             Beyond Digital
//           </h1>

//           <p
//             className="
//               mx-auto mt-3 max-w-4xl
//               text-sm font-medium leading-relaxed
//               text-[#39465C]
//               sm:text-base md:text-lg
//             "
//           >
//             Building Adaptive, Intelligent and Sustainable Organizations
//           </p>

//           <div className="mx-auto mt-4 h-[2px] w-20 rounded-full bg-gradient-to-r from-transparent via-[#E5A82B] to-transparent" />
//         </div>

//         {/* Organiser Name */}
//         <div className="mb-5 flex flex-col items-center gap-1">
//           <span className="text-[10px] font-semibold uppercase tracking-[0.25em] text-gold-dark sm:text-xs">
//             Organised by
//           </span>

//           <p className="font-serif text-sm font-bold tracking-wide text-navy sm:text-base md:text-lg">
//             SIES College of Management Studies
//           </p>

//           <div className="mt-1 h-[2px] w-16 rounded-full bg-gradient-to-r from-transparent via-gold to-transparent" />
//         </div>

//         {/* Decorative divider */}
//         <div aria-hidden="true" className="my-5 flex items-center gap-3">
//           <span className="h-px w-10 bg-gold/50 sm:w-16" />
//           <span className="h-2 w-2 rotate-45 bg-gold" />
//           <span className="h-px w-10 bg-gold/50 sm:w-16" />
//         </div>

//         {/* Description */}
//         <p
//           className="
//             mb-6 max-w-3xl
//             text-sm leading-6
//             text-[#39465C]
//             sm:text-base sm:leading-7
//             md:text-lg
//           "
//         >
//           Exploring how innovation, emerging technologies and strategic
//           thinking can shape sustainable organizations.
//         </p>

//         {/* CTA Buttons */}
//         <div className="flex flex-wrap justify-center gap-3">
//           <Button
//             variant="primary"
//             size="lg"
//             href="/"
//             target="_blank"
//             rel="noopener noreferrer"
//             className="min-w-[180px] rounded-full"
//           >
//             Submit Paper
//             <ArrowUpRight size={18} />
//           </Button>

//           <Button
//             variant="secondary"
//             size="lg"
//             onClick={() => setIsModalOpen(true)}
//             className="
//               min-w-[200px]
//               rounded-full border-2
//               border-navy bg-white/60
//               backdrop-blur-md
//             "
//           >
//             <Download size={18} />
//             Download Brochure
//           </Button>
//         </div>
//       </div>

//       {/* Brochure Registration Modal */}
//       {isModalOpen &&
//         createPortal(
//           <div
//             className="
//               fixed inset-0 z-[99999]
//               flex items-center justify-center
//               overflow-y-auto p-4 sm:p-6
//               bg-[#101936]/45
//               backdrop-blur-lg
//             "
//             onMouseDown={(e) => {
//               if (e.target === e.currentTarget) {
//                 setIsModalOpen(false);
//               }
//             }}
//           >
//             {/* Modal Container */}
//             <div
//               role="dialog"
//               aria-modal="true"
//               aria-labelledby="brochure-modal-title"
//               className="
//                 relative my-auto w-full max-w-lg
//                 max-h-[88vh] overflow-y-auto
//                 [scrollbar-width:none]
//                 [&::-webkit-scrollbar]:hidden
//                 rounded-3xl
//                 border border-white/60
//                 bg-[#FFFCF4]/85
//                 shadow-[0_25px_80px_rgba(10,20,50,0.35)]
//                 backdrop-blur-2xl
//               "
//             >
//               {/* Modal Header */}
//               <div
//                 className="
//                   sticky top-0 z-10
//                   border-b border-white/20
//                   bg-[#1F3589]/90
//                   px-5 py-5 text-center text-white
//                   backdrop-blur-xl sm:px-7
//                 "
//               >
//                 <button
//                   type="button"
//                   onClick={() => setIsModalOpen(false)}
//                   aria-label="Close modal"
//                   className="
//                     absolute right-4 top-4
//                     rounded-full border border-white/20
//                     p-2 text-white/80
//                     transition-all duration-200
//                     hover:rotate-90 hover:bg-white/15
//                     hover:text-white
//                   "
//                 >
//                   <X size={20} />
//                 </button>

//                 <div
//                   className="
//                     mx-auto mb-2 flex h-10 w-10
//                     items-center justify-center
//                     rounded-full border border-gold/60
//                     bg-white/10 text-[#E5A82B]
//                     shadow-[0_0_25px_rgba(229,168,43,0.15)]
//                   "
//                 >
//                   <Download size={20} />
//                 </div>

//                 <p className="mb-1 text-[10px] font-semibold uppercase tracking-[0.25em] text-[#E5A82B]">
//                   IC-BD 2027
//                 </p>

//                 <h2
//                   id="brochure-modal-title"
//                   className="font-serif text-xl font-bold sm:text-2xl"
//                 >
//                   Download Conference Brochure
//                 </h2>

//                 <p className="mt-1.5 text-xs leading-5 text-white/75 sm:text-sm">
//                   Share your details to access the conference brochure.
//                 </p>
//               </div>

//               {/* Modal Form */}
//               <form
//                 onSubmit={handleSubmit}
//                 className="space-y-3.5 p-5 sm:p-7"
//               >
//                 {/* First Name and Last Name */}
//                 <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
//                   <div>
//                     <label
//                       htmlFor="firstName"
//                       className="mb-1.5 block text-sm font-semibold text-navy"
//                     >
//                       First Name <span className="text-red-500">*</span>
//                     </label>

//                     <div className="relative">
//                       <User
//                         size={17}
//                         className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
//                       />

//                       <input
//                         id="firstName"
//                         name="firstName"
//                         type="text"
//                         required
//                         autoComplete="given-name"
//                         placeholder="First name"
//                         value={formData.firstName}
//                         onChange={handleChange}
//                         className="
//                           w-full rounded-xl
//                           border border-slate-200/80
//                           bg-white/65 py-3 pl-10 pr-3
//                           text-sm text-slate-700
//                           outline-none transition
//                           placeholder:text-slate-400
//                           focus:border-[#1F3589]
//                           focus:bg-white/90
//                           focus:ring-4 focus:ring-[#1F3589]/10
//                         "
//                       />
//                     </div>
//                   </div>

//                   <div>
//                     <label
//                       htmlFor="lastName"
//                       className="mb-1.5 block text-sm font-semibold text-navy"
//                     >
//                       Last Name <span className="text-red-500">*</span>
//                     </label>

//                     <input
//                       id="lastName"
//                       name="lastName"
//                       type="text"
//                       required
//                       autoComplete="family-name"
//                       placeholder="Last name"
//                       value={formData.lastName}
//                       onChange={handleChange}
//                       className="
//                         w-full rounded-xl
//                         border border-slate-200/80
//                         bg-white/65 px-3 py-3
//                         text-sm text-slate-700
//                         outline-none transition
//                         placeholder:text-slate-400
//                         focus:border-[#1F3589]
//                         focus:bg-white/90
//                         focus:ring-4 focus:ring-[#1F3589]/10
//                       "
//                     />
//                   </div>
//                 </div>

//                 {/* Email */}
//                 <div>
//                   <label
//                     htmlFor="email"
//                     className="mb-1.5 block text-sm font-semibold text-navy"
//                   >
//                     Email Address <span className="text-red-500">*</span>
//                   </label>

//                   <div className="relative">
//                     <Mail
//                       size={17}
//                       className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
//                     />

//                     <input
//                       id="email"
//                       name="email"
//                       type="email"
//                       required
//                       autoComplete="email"
//                       placeholder="you@example.com"
//                       value={formData.email}
//                       onChange={handleChange}
//                       className="
//                         w-full rounded-xl
//                         border border-slate-200/80
//                         bg-white/65 py-3 pl-10 pr-3
//                         text-sm text-slate-700
//                         outline-none transition
//                         placeholder:text-slate-400
//                         focus:border-[#1F3589]
//                         focus:bg-white/90
//                         focus:ring-4 focus:ring-[#1F3589]/10
//                       "
//                     />
//                   </div>
//                 </div>

//                 {/* Organization */}
//                 <div>
//                   <label
//                     htmlFor="organization"
//                     className="mb-1.5 block text-sm font-semibold text-navy"
//                   >
//                     Organization / Institution
//                     <span className="ml-1 text-red-500">*</span>
//                   </label>

//                   <div className="relative">
//                     <Building2
//                       size={17}
//                       className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
//                     />

//                     <input
//                       id="organization"
//                       name="organization"
//                       type="text"
//                       required
//                       autoComplete="organization"
//                       placeholder="College, University or Company"
//                       value={formData.organization}
//                       onChange={handleChange}
//                       className="
//                         w-full rounded-xl
//                         border border-slate-200/80
//                         bg-white/65 py-3 pl-10 pr-3
//                         text-sm text-slate-700
//                         outline-none transition
//                         placeholder:text-slate-400
//                         focus:border-[#1F3589]
//                         focus:bg-white/90
//                         focus:ring-4 focus:ring-[#1F3589]/10
//                       "
//                     />
//                   </div>
//                 </div>

//                 {/* Participant Category */}
//                 <div>
//                   <label
//                     htmlFor="category"
//                     className="mb-1.5 block text-sm font-semibold text-navy"
//                   >
//                     Participant Category
//                     <span className="ml-1 text-red-500">*</span>
//                   </label>

//                   <div className="relative">
//                     <GraduationCap
//                       size={18}
//                       className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
//                     />

//                     <select
//                       id="category"
//                       name="category"
//                       required
//                       value={formData.category}
//                       onChange={handleChange}
//                       className="
//                         w-full appearance-none rounded-xl
//                         border border-slate-200/80
//                         bg-white/65 py-3 pl-10 pr-4
//                         text-sm text-slate-700
//                         outline-none transition
//                         focus:border-[#1F3589]
//                         focus:bg-white/90
//                         focus:ring-4 focus:ring-[#1F3589]/10
//                       "
//                     >
//                       <option value="" disabled>
//                         Select your category
//                       </option>
//                       <option value="Student">Student</option>
//                       <option value="Research Scholar">Research Scholar</option>
//                       <option value="Faculty">Faculty / Academician</option>
//                       <option value="Industry Professional">
//                         Industry Professional
//                       </option>
//                       <option value="Other">Other</option>
//                     </select>
//                   </div>
//                 </div>

//                 {/* Submit Button */}
//                 <button
//                   type="submit"
//                   className="
//                     mt-2 flex w-full items-center
//                     justify-center gap-2 rounded-full
//                     border border-white/20
//                     bg-[#1F3589] px-6 py-3.5
//                     text-sm font-bold text-white
//                     shadow-[0_8px_25px_rgba(31,53,137,0.2)]
//                     transition-all duration-300
//                     hover:-translate-y-0.5
//                     hover:bg-[#172967]
//                     hover:shadow-[0_12px_30px_rgba(31,53,137,0.3)]
//                     focus:outline-none focus:ring-4
//                     focus:ring-[#E5A82B]/40
//                   "
//                 >
//                   <Download size={18} />
//                   Submit & Download Brochure
//                 </button>

//                 <p className="text-center text-xs leading-5 text-slate-500">
//                   Your information is requested for conference brochure access.
//                 </p>
//               </form>

//               {/* Gold Accent */}
//               <div className="h-1.5 bg-gradient-to-r from-[#1F3589] via-[#E5A82B] to-[#1F3589]" />
//             </div>
//           </div>,
//           document.body
//         )}

//       {/* Compact bottom navy and gold waves */}
//       <div
//         aria-hidden="true"
//         className="
//           pointer-events-none absolute
//           bottom-0 left-0 z-20
//           h-20 w-full overflow-hidden
//           sm:h-24 md:h-28
//         "
//       >
//         <svg
//           viewBox="0 0 1440 180"
//           preserveAspectRatio="none"
//           className="absolute bottom-0 h-full w-full"
//         >
//           <path
//             d="M0 105 C230 35 420 150 720 90 S1180 35 1440 110 L1440 180 L0 180 Z"
//             fill="#E5A82B"
//           />

//           <path
//             d="M0 120 C230 50 420 165 720 105 S1180 50 1440 125 L1440 180 L0 180 Z"
//             fill="#1F3589"
//           />

//           <path
//             d="M0 145 C240 85 430 175 720 130 S1180 80 1440 145 L1440 180 L0 180 Z"
//             fill="#172967"
//           />
//         </svg>
//       </div>
//     </section>
//   );
// }

// export default Hero;



import { useState } from 'react';
import { createPortal } from 'react-dom';

import { Button } from '../ui/Button';

import {
  ArrowUpRight,
  Download,
  X,
  User,
  Mail,
  Building2,
  GraduationCap,
} from 'lucide-react';

export function Hero() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    organization: '',
    category: '',
  });

  function handleChange(e) {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  }

  async function downloadBrochure() {
    try {
      const response = await fetch('/documents/IC-BD%20Brochure.pdf');

      if (!response.ok) {
        throw new Error('Brochure PDF not found');
      }

      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);

      const link = document.createElement('a');
      link.href = url;
      link.download = 'IC-BD Brochure.pdf';

      document.body.appendChild(link);
      link.click();
      link.remove();

      window.URL.revokeObjectURL(url);

      setIsModalOpen(false);

      setFormData({
        firstName: '',
        lastName: '',
        email: '',
        phone: '',
        organization: '',
        category: '',
      });
    } catch (error) {
      console.error('Brochure download failed:', error);
      alert('Unable to download the brochure. Please try again.');
    }
  }

  async function handleSubmit(e) {
    e.preventDefault();
    await downloadBrochure();
  }

  return (
    <section
      id="hero"
      aria-label="Conference introduction"
      className="relative isolate overflow-hidden bg-[#FEF7E6]"
    >
      {/* Campus background */}
      <div className="absolute inset-0 z-0">
        <img
          src="/Campus Sketch.png"
          alt=""
          aria-hidden="true"
          fetchPriority="high"
          className="absolute inset-0 h-full w-full object-cover object-center"
        />

        <div className="absolute inset-0 bg-[#FEF7E6]/65" />

        <div className="absolute inset-0 bg-gradient-to-b from-[#FFFDF7]/80 via-transparent to-[#FEF7E6]/35" />

        <div className="absolute inset-0 bg-gradient-to-br from-[#E5A82B]/10 via-transparent to-[#E5A82B]/15" />
      </div>

      {/* Decorative circles */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-32 -top-36 z-[1] h-[320px] w-[320px] rounded-full border-2 border-gold/35 shadow-[0_0_50px_rgba(229,168,43,0.12)]"
      >
        <div className="absolute inset-6 rounded-full border border-gold/25" />
        <div className="absolute inset-12 rounded-full border border-gold/15" />
      </div>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 -top-32 z-[1] h-[300px] w-[300px] rounded-full border-2 border-gold/30"
      >
        <div className="absolute inset-6 rounded-full border border-gold/20" />
        <div className="absolute inset-12 rounded-full border border-gold/15" />
      </div>

      {/* Dotted patterns */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-5 top-1/3 z-[1] hidden h-28 w-24 opacity-40 md:block [background-image:radial-gradient(#E5A82B_2px,transparent_2px)] [background-size:16px_16px]"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-5 top-1/3 z-[1] hidden h-28 w-24 opacity-40 md:block [background-image:radial-gradient(#E5A82B_2px,transparent_2px)] [background-size:16px_16px]"
      />

      {/* Main content */}
      <div
        className="
          relative z-10 mx-auto flex max-w-7xl
          flex-col items-center px-4
          pb-28 pt-12 text-center
          sm:px-8 sm:pb-32 sm:pt-14
          md:pb-36 md:pt-16
          lg:pb-40 lg:pt-20
        "
      >
        {/* Conference Title */}
        <div className="mb-6 max-w-5xl">
          <p
            className="
              font-serif text-sm font-semibold
              uppercase tracking-[0.18em]
              text-[#1F3589]
              sm:text-base md:text-lg
            "
            style={{ fontFamily: 'var(--font-serif)' }}
          >
            International Research Conference
          </p>

          <h1
            className="
              mt-3 font-serif
              text-3xl font-bold leading-tight
              tracking-tight text-[#1F3589]
              sm:text-4xl md:text-5xl lg:text-6xl
            "
            style={{ fontFamily: 'var(--font-serif)' }}
          >
            Beyond Digital
          </h1>

          <p
            className="
              mx-auto mt-3 max-w-4xl
              text-sm font-medium leading-relaxed
              text-[#39465C]
              sm:text-base md:text-lg
            "
          >
            Building Adaptive, Intelligent and Sustainable Organizations
          </p>

          <div className="mx-auto mt-4 h-[2px] w-20 rounded-full bg-gradient-to-r from-transparent via-[#E5A82B] to-transparent" />
        </div>

        {/* Organiser Name */}
        <div className="mb-5 flex flex-col items-center gap-1">
          <span className="text-[10px] font-semibold uppercase tracking-[0.25em] text-gold-dark sm:text-xs">
            Organised by
          </span>

          <p className="font-serif text-sm font-bold tracking-wide text-navy sm:text-base md:text-lg">
            SIES College of Management Studies
          </p>

          <div className="mt-1 h-[2px] w-16 rounded-full bg-gradient-to-r from-transparent via-gold to-transparent" />
        </div>

        {/* Decorative divider */}
        <div aria-hidden="true" className="my-5 flex items-center gap-3">
          <span className="h-px w-10 bg-gold/50 sm:w-16" />
          <span className="h-2 w-2 rotate-45 bg-gold" />
          <span className="h-px w-10 bg-gold/50 sm:w-16" />
        </div>

        {/* Description */}
        <p
          className="
            mb-6 max-w-3xl
            text-sm leading-6
            text-[#39465C]
            sm:text-base sm:leading-7
            md:text-lg
          "
        >
          Exploring how innovation, emerging technologies and strategic
          thinking can shape sustainable organizations.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-wrap justify-center gap-3">
          <Button
            variant="primary"
            size="lg"
            href="/"
            target="_blank"
            rel="noopener noreferrer"
            className="min-w-[180px] rounded-full"
          >
            Submit Paper
            <ArrowUpRight size={18} />
          </Button>

          <Button
            variant="secondary"
            size="lg"
            onClick={() => setIsModalOpen(true)}
            className="
              min-w-[200px]
              rounded-full border-2
              border-navy bg-white/60
              backdrop-blur-md
            "
          >
            <Download size={18} />
            Download Brochure
          </Button>
        </div>

        {/* Microsoft CMT Acknowledgement */}
        <div className="mt-5 w-full rounded-lg border border-[#1F3589]/10 bg-white/40 px-4 py-2.5 sm:px-6">
          <p className="text-center text-[10px] leading-5 text-[#1F3589] sm:text-xs">
            The Microsoft CMT service was used for managing the peer-reviewing process for this conference.
            This service was provided free of charge by Microsoft, covering Azure cloud services, software development and support.
          </p>
        </div>
      </div>

      {/* Brochure Registration Modal */}
      {isModalOpen &&
        createPortal(
          <div
            className="
              fixed inset-0 z-[99999]
              flex items-center justify-center
              overflow-y-auto p-4 sm:p-6
              bg-[#101936]/45
              backdrop-blur-lg
            "
            onMouseDown={(e) => {
              if (e.target === e.currentTarget) {
                setIsModalOpen(false);
              }
            }}
          >
            {/* Modal Container */}
            <div
              role="dialog"
              aria-modal="true"
              aria-labelledby="brochure-modal-title"
              className="
                relative my-auto w-full max-w-lg
                max-h-[88vh] overflow-y-auto
                [scrollbar-width:none]
                [&::-webkit-scrollbar]:hidden
                rounded-3xl
                border border-white/60
                bg-[#FFFCF4]/85
                shadow-[0_25px_80px_rgba(10,20,50,0.35)]
                backdrop-blur-2xl
              "
            >
              {/* Modal Header */}
              <div
                className="
                  sticky top-0 z-10
                  border-b border-white/20
                  bg-[#1F3589]/90
                  px-5 py-5 text-center text-white
                  backdrop-blur-xl sm:px-7
                "
              >
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  aria-label="Close modal"
                  className="
                    absolute right-4 top-4
                    rounded-full border border-white/20
                    p-2 text-white/80
                    transition-all duration-200
                    hover:rotate-90 hover:bg-white/15
                    hover:text-white
                  "
                >
                  <X size={20} />
                </button>

                <div
                  className="
                    mx-auto mb-2 flex h-10 w-10
                    items-center justify-center
                    rounded-full border border-gold/60
                    bg-white/10 text-[#E5A82B]
                    shadow-[0_0_25px_rgba(229,168,43,0.15)]
                  "
                >
                  <Download size={20} />
                </div>

                <p className="mb-1 text-[10px] font-semibold uppercase tracking-[0.25em] text-[#E5A82B]">
                  IC-BD 2027
                </p>

                <h2
                  id="brochure-modal-title"
                  className="font-serif text-xl font-bold sm:text-2xl"
                >
                  Download Conference Brochure
                </h2>

                <p className="mt-1.5 text-xs leading-5 text-white/75 sm:text-sm">
                  Share your details to access the conference brochure.
                </p>
              </div>

              {/* Modal Form */}
              <form
                onSubmit={handleSubmit}
                className="space-y-3.5 p-5 sm:p-7"
              >
                {/* First Name and Last Name */}
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="firstName"
                      className="mb-1.5 block text-sm font-semibold text-navy"
                    >
                      First Name <span className="text-red-500">*</span>
                    </label>

                    <div className="relative">
                      <User
                        size={17}
                        className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                      />

                      <input
                        id="firstName"
                        name="firstName"
                        type="text"
                        required
                        autoComplete="given-name"
                        placeholder="First name"
                        value={formData.firstName}
                        onChange={handleChange}
                        className="
                          w-full rounded-xl
                          border border-slate-200/80
                          bg-white/65 py-3 pl-10 pr-3
                          text-sm text-slate-700
                          outline-none transition
                          placeholder:text-slate-400
                          focus:border-[#1F3589]
                          focus:bg-white/90
                          focus:ring-4 focus:ring-[#1F3589]/10
                        "
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="lastName"
                      className="mb-1.5 block text-sm font-semibold text-navy"
                    >
                      Last Name <span className="text-red-500">*</span>
                    </label>

                    <input
                      id="lastName"
                      name="lastName"
                      type="text"
                      required
                      autoComplete="family-name"
                      placeholder="Last name"
                      value={formData.lastName}
                      onChange={handleChange}
                      className="
                        w-full rounded-xl
                        border border-slate-200/80
                        bg-white/65 px-3 py-3
                        text-sm text-slate-700
                        outline-none transition
                        placeholder:text-slate-400
                        focus:border-[#1F3589]
                        focus:bg-white/90
                        focus:ring-4 focus:ring-[#1F3589]/10
                      "
                    />
                  </div>
                </div>

                {/* Email */}
                <div>
                  <label
                    htmlFor="email"
                    className="mb-1.5 block text-sm font-semibold text-navy"
                  >
                    Email Address <span className="text-red-500">*</span>
                  </label>

                  <div className="relative">
                    <Mail
                      size={17}
                      className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                    />

                    <input
                      id="email"
                      name="email"
                      type="email"
                      required
                      autoComplete="email"
                      placeholder="you@example.com"
                      value={formData.email}
                      onChange={handleChange}
                      className="
                        w-full rounded-xl
                        border border-slate-200/80
                        bg-white/65 py-3 pl-10 pr-3
                        text-sm text-slate-700
                        outline-none transition
                        placeholder:text-slate-400
                        focus:border-[#1F3589]
                        focus:bg-white/90
                        focus:ring-4 focus:ring-[#1F3589]/10
                      "
                    />
                  </div>
                </div>

                {/* Phone Number */}
                <div>
                  <label
                    htmlFor="phone"
                    className="mb-1.5 block text-sm font-semibold text-navy"
                  >
                    Phone Number <span className="text-red-500">*</span>
                  </label>

                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    required
                    autoComplete="tel"
                    placeholder="Enter your phone number"
                    value={formData.phone}
                    onChange={handleChange}
                    className="
                      w-full rounded-xl
                      border border-slate-200/80
                      bg-white/65 px-3 py-3
                      text-sm text-slate-700
                      outline-none transition
                      placeholder:text-slate-400
                      focus:border-[#1F3589]
                      focus:bg-white/90
                      focus:ring-4 focus:ring-[#1F3589]/10
                    "
                  />
                </div>

                {/* Organization */}
                <div>
                  <label
                    htmlFor="organization"
                    className="mb-1.5 block text-sm font-semibold text-navy"
                  >
                    Organization / Institution
                    <span className="ml-1 text-red-500">*</span>
                  </label>

                  <div className="relative">
                    <Building2
                      size={17}
                      className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                    />

                    <input
                      id="organization"
                      name="organization"
                      type="text"
                      required
                      autoComplete="organization"
                      placeholder="College, University or Company"
                      value={formData.organization}
                      onChange={handleChange}
                      className="
                        w-full rounded-xl
                        border border-slate-200/80
                        bg-white/65 py-3 pl-10 pr-3
                        text-sm text-slate-700
                        outline-none transition
                        placeholder:text-slate-400
                        focus:border-[#1F3589]
                        focus:bg-white/90
                        focus:ring-4 focus:ring-[#1F3589]/10
                      "
                    />
                  </div>
                </div>

                {/* Participant Category */}
                <div>
                  <label
                    htmlFor="category"
                    className="mb-1.5 block text-sm font-semibold text-navy"
                  >
                    Participant Category
                    <span className="ml-1 text-red-500">*</span>
                  </label>

                  <div className="relative">
                    <GraduationCap
                      size={18}
                      className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                    />

                    <select
                      id="category"
                      name="category"
                      required
                      value={formData.category}
                      onChange={handleChange}
                      className="
                        w-full appearance-none rounded-xl
                        border border-slate-200/80
                        bg-white/65 py-3 pl-10 pr-4
                        text-sm text-slate-700
                        outline-none transition
                        focus:border-[#1F3589]
                        focus:bg-white/90
                        focus:ring-4 focus:ring-[#1F3589]/10
                      "
                    >
                      <option value="" disabled>
                        Select your category
                      </option>
                      <option value="Student">Student</option>
                      <option value="Research Scholar">Research Scholar</option>
                      <option value="Faculty">Faculty / Academician</option>
                      <option value="Industry Professional">
                        Industry Professional
                      </option>
                      <option value="Other">Other</option>
                    </select>
                  </div>
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  className="
                    mt-2 flex w-full items-center
                    justify-center gap-2 rounded-full
                    border border-white/20
                    bg-[#1F3589] px-6 py-3.5
                    text-sm font-bold text-white
                    shadow-[0_8px_25px_rgba(31,53,137,0.2)]
                    transition-all duration-300
                    hover:-translate-y-0.5
                    hover:bg-[#172967]
                    hover:shadow-[0_12px_30px_rgba(31,53,137,0.3)]
                    focus:outline-none focus:ring-4
                    focus:ring-[#E5A82B]/40
                  "
                >
                  <Download size={18} />
                  Submit & Download Brochure
                </button>

                <p className="text-center text-xs leading-5 text-slate-500">
                  Your information is requested for conference brochure access.
                </p>
              </form>

              {/* Gold Accent */}
              <div className="h-1.5 bg-gradient-to-r from-[#1F3589] via-[#E5A82B] to-[#1F3589]" />
            </div>
          </div>,
          document.body
        )}

      {/* Compact bottom navy and gold waves */}
      <div
        aria-hidden="true"
        className="
          pointer-events-none absolute
          bottom-0 left-0 z-20
          h-20 w-full overflow-hidden
          sm:h-24 md:h-28
        "
      >
        <svg
          viewBox="0 0 1440 180"
          preserveAspectRatio="none"
          className="absolute bottom-0 h-full w-full"
        >
          <path
            d="M0 105 C230 35 420 150 720 90 S1180 35 1440 110 L1440 180 L0 180 Z"
            fill="#E5A82B"
          />

          <path
            d="M0 120 C230 50 420 165 720 105 S1180 50 1440 125 L1440 180 L0 180 Z"
            fill="#1F3589"
          />

          <path
            d="M0 145 C240 85 430 175 720 130 S1180 80 1440 145 L1440 180 L0 180 Z"
            fill="#172967"
          />
        </svg>
      </div>
    </section>
  );
}

export default Hero;
