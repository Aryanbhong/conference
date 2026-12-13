
// // // import { SectionHeading } from '../ui/SectionHeading';
// // // import { Accordion } from '../ui/Accordion';

// // // const authorGuidelineItems = [
// // //   {
// // //     id: 'ag1',
// // //     title: 'Paper Format & Length',
// // //     content: (
// // //       <ul className="list-disc pl-5 space-y-1 text-sm">
// // //         <li>Papers must be submitted in MS Word (.docx) format using the provided template.</li>
// // //         <li>Full papers: 3,000–6,000 words (excluding references and abstract).</li>
// // //         <li>Abstract: 200–300 words with 5–7 keywords.</li>
// // //         <li>Font: Times New Roman 12pt, single-spaced, 1-inch margins.</li>
// // //         <li>Tables and figures must be numbered and captioned.</li>
// // //         <li>References in APA 7th edition format.</li>
// // //       </ul>
// // //     ),
// // //   },
// // //   {
// // //     id: 'ag2',
// // //     title: 'Originality & Ethics',
// // //     content: (
// // //       <ul className="list-disc pl-5 space-y-1 text-sm">
// // //         <li>All submissions must be original and unpublished work.</li>
// // //         <li>Papers must not be under review at any other journal or conference.</li>
// // //         <li>Plagiarism will result in immediate disqualification (max. 15% similarity).</li>
// // //         <li>AI-generated content must be disclosed in the author statement.</li>
// // //         <li>All authors must have made a genuine intellectual contribution to the work.</li>
// // //       </ul>
// // //     ),
// // //   },
// // //   {
// // //     id: 'ag3',
// // //     title: 'Abstract Submission',
// // //     content: (
// // //       <ul className="list-disc pl-5 space-y-1 text-sm">
// // //         <li>Submit the abstract separately before the full paper deadline.</li>
// // //         <li>Include: research objectives, methodology, expected/actual findings, and implications.</li>
// // //         <li>Abstract acceptance does not guarantee full-paper acceptance.</li>
// // //       </ul>
// // //     ),
// // //   },
// // //   {
// // //     id: 'ag4',
// // //     title: 'Review Process',
// // //     content: (
// // //       <ul className="list-disc pl-5 space-y-1 text-sm">
// // //         <li>All submissions undergo double-blind peer review.</li>
// // //         <li>Authors should remove all identifying information before submission.</li>
// // //         <li>Reviewers assess: originality, relevance, methodology, clarity, and contribution.</li>
// // //         <li>Acceptance decisions are final and communicated by email.</li>
// // //       </ul>
// // //     ),
// // //   },
// // // ];

// // // const submissionGuidelineItems = [
// // //   {
// // //     id: 'sg1',
// // //     title: 'How to Submit',
// // //     content: (
// // //       <ol className="list-decimal pl-5 space-y-1 text-sm">
// // //         <li>Create an account on the paper submission portal.</li>
// // //         <li>Complete your profile with name, affiliation, and contact details.</li>
// // //         <li>Select the appropriate track for your paper.</li>
// // //         <li>Upload your anonymised full paper in the prescribed template.</li>
// // //         <li>Pay the submission fee (if applicable) through the portal.</li>
// // //         <li>You will receive a confirmation email with your paper ID.</li>
// // //       </ol>
// // //     ),
// // //   },
// // //   {
// // //     id: 'sg2',
// // //     title: 'File Requirements',
// // //     content: (
// // //       <ul className="list-disc pl-5 space-y-1 text-sm">
// // //         <li>File format: MS Word (.docx) only.</li>
// // //         <li>Maximum file size: 10 MB.</li>
// // //         <li>File name: <code className="bg-grey-blue px-1 rounded">ICNBITS2027_TrackName_ShortTitle.docx</code></li>
// // //         <li>Remove all author details from the main document for blind review.</li>
// // //         <li>Author details entered separately in the submission portal.</li>
// // //       </ul>
// // //     ),
// // //   },
// // //   {
// // //     id: 'sg3',
// // //     title: 'Camera-Ready Submission',
// // //     content: (
// // //       <ul className="list-disc pl-5 space-y-1 text-sm">
// // //         <li>Camera-ready papers must incorporate all reviewer comments.</li>
// // //         <li>Include full author details in the final version.</li>
// // //         <li>Sign and submit the copyright transfer form.</li>
// // //         <li>At least one author must be registered for the paper to appear in proceedings.</li>
// // //       </ul>
// // //     ),
// // //   },
// // // ];

// // // export function Guidelines() {
// // //   return (
// // //     <section
// // //       id="guidelines"
// // //       aria-labelledby="guidelines-heading"
// // //       className="py-20 px-4 md:px-8"
// // //       style={{ background: 'var(--color-white)' }}
// // //     >
// // //       <div className="max-w-4xl mx-auto flex flex-col items-center gap-12">
// // //         <SectionHeading
// // //           eyebrow="Guidelines"
// // //           title="Author & Submission Guidelines"
// // //           id="guidelines-heading"
// // //         />

// // //         <div className="w-full flex flex-col gap-8">
// // //           <div>
// // //             <h3
// // //               className="font-bold text-navy text-lg mb-4"
// // //               style={{ fontFamily: 'var(--font-serif)' }}
// // //             >
// // //               Author Guidelines
// // //             </h3>
// // //             <Accordion items={authorGuidelineItems} />
// // //           </div>

// // //           <div>
// // //             <h3
// // //               className="font-bold text-navy text-lg mb-4"
// // //               style={{ fontFamily: 'var(--font-serif)' }}
// // //             >
// // //               Submission Guidelines
// // //             </h3>
// // //             <Accordion items={submissionGuidelineItems} />
// // //           </div>
// // //         </div>
// // //       </div>
// // //     </section>
// // //   );
// // // }

// // // export default Guidelines;




// // import { SectionHeading } from '../ui/SectionHeading';
// // import { Accordion } from '../ui/Accordion';

// // const authorGuidelineItems = [
// //   {
// //     id: 'ag1',
// //     title: 'Paper Format & Length',
// //     content: (
// //       <ul className="list-disc space-y-2 pl-5 text-sm leading-7 text-[var(--color-text-body)]">
// //         <li>Papers must be submitted in MS Word (.docx) format using the provided template.</li>
// //         <li>Full papers: 3,000–6,000 words (excluding references and abstract).</li>
// //         <li>Abstract: 200–300 words with 5–7 keywords.</li>
// //         <li>Font: Times New Roman 12pt, single-spaced, 1-inch margins.</li>
// //         <li>Tables and figures must be numbered and captioned.</li>
// //         <li>References in APA 7th edition format.</li>
// //       </ul>
// //     ),
// //   },
// //   {
// //     id: 'ag2',
// //     title: 'Originality & Ethics',
// //     content: (
// //       <ul className="list-disc space-y-2 pl-5 text-sm leading-7 text-[var(--color-text-body)]">
// //         <li>All submissions must be original and unpublished work.</li>
// //         <li>Papers must not be under review at any other journal or conference.</li>
// //         <li>Plagiarism will result in immediate disqualification (max. 15% similarity).</li>
// //         <li>AI-generated content must be disclosed in the author statement.</li>
// //         <li>All authors must have made a genuine intellectual contribution to the work.</li>
// //       </ul>
// //     ),
// //   },
// //   {
// //     id: 'ag3',
// //     title: 'Abstract Submission',
// //     content: (
// //       <ul className="list-disc space-y-2 pl-5 text-sm leading-7 text-[var(--color-text-body)]">
// //         <li>Submit the abstract separately before the full paper deadline.</li>
// //         <li>Include: research objectives, methodology, expected/actual findings, and implications.</li>
// //         <li>Abstract acceptance does not guarantee full-paper acceptance.</li>
// //       </ul>
// //     ),
// //   },
// //   {
// //     id: 'ag4',
// //     title: 'Review Process',
// //     content: (
// //       <ul className="list-disc space-y-2 pl-5 text-sm leading-7 text-[var(--color-text-body)]">
// //         <li>All submissions undergo double-blind peer review.</li>
// //         <li>Authors should remove all identifying information before submission.</li>
// //         <li>Reviewers assess: originality, relevance, methodology, clarity, and contribution.</li>
// //         <li>Acceptance decisions are final and communicated by email.</li>
// //       </ul>
// //     ),
// //   },
// // ];

// // const submissionGuidelineItems = [
// //   {
// //     id: 'sg1',
// //     title: 'How to Submit',
// //     content: (
// //       <ol className="list-decimal space-y-2 pl-5 text-sm leading-7 text-[var(--color-text-body)]">
// //         <li>Create an account on the paper submission portal.</li>
// //         <li>Complete your profile with name, affiliation, and contact details.</li>
// //         <li>Select the appropriate track for your paper.</li>
// //         <li>Upload your anonymised full paper in the prescribed template.</li>
// //         <li>Pay the submission fee (if applicable) through the portal.</li>
// //         <li>You will receive a confirmation email with your paper ID.</li>
// //       </ol>
// //     ),
// //   },
// //   {
// //     id: 'sg2',
// //     title: 'File Requirements',
// //     content: (
// //       <ul className="list-disc space-y-2 pl-5 text-sm leading-7 text-[var(--color-text-body)]">
// //         <li>File format: MS Word (.docx) only.</li>
// //         <li>Maximum file size: 10 MB.</li>
// //         <li>
// //           File name:{' '}
// //           <code className="break-all rounded bg-grey-blue px-2 py-1 text-xs">
// //             ICNBITS2027_TrackName_ShortTitle.docx
// //           </code>
// //         </li>
// //         <li>Remove all author details from the main document for blind review.</li>
// //         <li>Author details entered separately in the submission portal.</li>
// //       </ul>
// //     ),
// //   },
// //   {
// //     id: 'sg3',
// //     title: 'Camera-Ready Submission',
// //     content: (
// //       <ul className="list-disc space-y-2 pl-5 text-sm leading-7 text-[var(--color-text-body)]">
// //         <li>Camera-ready papers must incorporate all reviewer comments.</li>
// //         <li>Include full author details in the final version.</li>
// //         <li>Sign and submit the copyright transfer form.</li>
// //         <li>At least one author must be registered for the paper to appear in proceedings.</li>
// //       </ul>
// //     ),
// //   },
// // ];

// // export function Guidelines() {
// //   return (
// //     <section
// //       id="guidelines"
// //       aria-labelledby="guidelines-heading"
// //       className="
// //         relative isolate overflow-hidden
// //         px-4 py-14 sm:px-6 sm:py-16
// //         md:px-8 md:py-20 lg:px-10
// //         xl:px-12
// //       "
// //       style={{ background: 'var(--color-white)' }}
// //     >
// //       {/* Background Decorations */}
// //       <div
// //         className="
// //           pointer-events-none absolute
// //           -left-40 top-20 h-96 w-96
// //           rounded-full bg-[#E5A82B]/[0.06] blur-3xl
// //         "
// //         aria-hidden="true"
// //       />

// //       <div
// //         className="
// //           pointer-events-none absolute
// //           -right-40 bottom-10 h-96 w-96
// //           rounded-full bg-[#1F3589]/[0.05] blur-3xl
// //         "
// //         aria-hidden="true"
// //       />

// //       {/* Main Container */}
// //       <div
// //         className="
// //           relative z-10 mx-auto flex w-full
// //           max-w-[1440px] flex-col items-center
// //           gap-10 px-2 sm:px-4
// //           lg:gap-12 lg:px-6 xl:px-8
// //         "
// //       >
// //         {/* Section Heading */}
// //         <SectionHeading
// //           eyebrow="Guidelines"
// //           title="Author & Submission Guidelines"
// //           id="guidelines-heading"
// //         />

// //         {/* Guidelines Content */}
// //         <div className="flex w-full flex-col gap-8 lg:gap-10">

// //           {/* Author Guidelines */}
// //           <div
// //             className="
// //               rounded-2xl border border-[#1F3589]/10
// //               bg-gradient-to-br from-white to-[#F8F5ED]/70
// //               p-5 shadow-sm
// //               sm:p-7 lg:p-9
// //             "
// //           >
// //             <div className="mb-6 flex items-center gap-4">
// //               <div
// //                 className="
// //                   flex h-11 w-11 shrink-0
// //                   items-center justify-center rounded-xl
// //                   bg-[#1F3589]/[0.08]
// //                   text-[#1F3589]
// //                   font-bold text-lg
// //                 "
// //               >
// //                 01
// //               </div>

// //               <div>
// //                 <h3
// //                   className="text-lg font-bold text-navy sm:text-xl"
// //                   style={{ fontFamily: 'var(--font-serif)' }}
// //                 >
// //                   Author Guidelines
// //                 </h3>
// //                 <p className="mt-1 text-xs text-[var(--color-text-body)] sm:text-sm">
// //                   Formatting, originality and review requirements
// //                 </p>
// //               </div>
// //             </div>

// //             <Accordion items={authorGuidelineItems} />
// //           </div>

// //           {/* Submission Guidelines */}
// //           <div
// //             className="
// //               rounded-2xl border border-[#1F3589]/10
// //               bg-gradient-to-br from-white to-[#F8F5ED]/70
// //               p-5 shadow-sm
// //               sm:p-7 lg:p-9
// //             "
// //           >
// //             <div className="mb-6 flex items-center gap-4">
// //               <div
// //                 className="
// //                   flex h-11 w-11 shrink-0
// //                   items-center justify-center rounded-xl
// //                   bg-[#E5A82B]/[0.13]
// //                   text-[#9A7010]
// //                   font-bold text-lg
// //                 "
// //               >
// //                 02
// //               </div>

// //               <div>
// //                 <h3
// //                   className="text-lg font-bold text-navy sm:text-xl"
// //                   style={{ fontFamily: 'var(--font-serif)' }}
// //                 >
// //                   Submission Guidelines
// //                 </h3>
// //                 <p className="mt-1 text-xs text-[var(--color-text-body)] sm:text-sm">
// //                   Submission procedure and final paper requirements
// //                 </p>
// //               </div>
// //             </div>

// //             <Accordion items={submissionGuidelineItems} />
// //           </div>
// //         </div>

// //         {/* Bottom Accent */}
// //         <div className="flex w-full max-w-sm items-center gap-4 opacity-60">
// //           <div className="h-px flex-1 bg-gradient-to-r from-transparent to-[#E5A82B]" />
// //           <div className="h-2 w-2 rotate-45 bg-[#E5A82B]" />
// //           <div className="h-px flex-1 bg-gradient-to-l from-transparent to-[#E5A82B]" />
// //         </div>
// //       </div>
// //     </section>
// //   );
// // }

// // export default Guidelines;



// // import { motion } from "motion/react";
// // import { SectionHeading } from "../ui/SectionHeading";
// // import { Accordion } from "../ui/Accordion";
// // import { Stepper } from "../ui/Stepper";

// // const authorGuidelineItems = [
// //   {
// //     id: "ag1",
// //     title: "Paper Format & Length",
// //     content: (
// //       <ul className="list-disc space-y-2 pl-5 text-sm leading-7 text-[var(--color-text-body)]">
// //         <li>Papers must be submitted in MS Word (.docx) format using the provided template.</li>
// //         <li>Full papers: 3,000–4,000 words (excluding references and abstract).</li>
// //         <li>Abstract: 200–300 words with 5–7 keywords.</li>
// //         <li>Font: Times New Roman 12pt, single-spaced, 1-inch margins.</li>
// //         <li>Tables and figures must be numbered and captioned.</li>
// //         <li>References in APA 7th edition format.</li>
// //       </ul>
// //     ),
// //   },
// //   {
// //     id: "ag2",
// //     title: "Originality & Ethics",
// //     content: (
// //       <ul className="list-disc space-y-2 pl-5 text-sm leading-7 text-[var(--color-text-body)]">
// //         <li>All submissions must be original and unpublished work.</li>
// //         <li>Papers must not be under review at any other journal or conference.</li>
// //         <li>Plagiarism will result in immediate disqualification (max. 15% similarity).</li>
// //         <li>AI-generated content must be disclosed in the author statement.</li>
// //         <li>All authors must have made a genuine intellectual contribution to the work.</li>
// //       </ul>
// //     ),
// //   },
// //   {
// //     id: "ag3",
// //     title: "Abstract Submission",
// //     content: (
// //       <ul className="list-disc space-y-2 pl-5 text-sm leading-7 text-[var(--color-text-body)]">
// //         <li>Submit the abstract separately before the full paper deadline.</li>
// //         <li>Include: research objectives, methodology, expected/actual findings, and implications.</li>
// //         <li>Abstract acceptance does not guarantee full-paper acceptance.</li>
// //       </ul>
// //     ),
// //   },
// //   {
// //     id: "ag4",
// //     title: "Review Process",
// //     content: (
// //       <ul className="list-disc space-y-2 pl-5 text-sm leading-7 text-[var(--color-text-body)]">
// //         <li>All submissions undergo double-blind peer review.</li>
// //         <li>Authors should remove all identifying information before submission.</li>
// //         <li>Reviewers assess: originality, relevance, methodology, clarity, and contribution.</li>
// //         <li>Acceptance decisions are final and communicated by email.</li>
// //       </ul>
// //     ),
// //   },
// // ];

// // const steps = [
// //   {
// //     id: 1,
// //     title: "Create account",
// //     description: "Register on the paper submission portal",
// //     isHighlighted: false,
// //   },
// //   {
// //     id: 2,
// //     title: "Submit paper",
// //     description: "Upload your paper in the prescribed format",
// //     isHighlighted: false,
// //   },
// //   {
// //     id: 3,
// //     title: "Review & acceptance",
// //     description: "Intimation within one week of submission",
// //     isHighlighted: false,
// //   },
// //   {
// //     id: 4,
// //     title: "Register & present",
// //     description: "Pay the fee and present at the conference",
// //     isHighlighted: true,
// //   },
// // ];

// // export function Guidelines() {
// //   return (
// //     <section
// //       id="guidelines"
// //       aria-labelledby="guidelines-heading"
// //       className="
// //         relative isolate overflow-hidden
// //         px-4 py-14 sm:px-6 sm:py-16
// //         md:px-8 md:py-20 lg:px-10
// //         xl:px-12
// //       "
// //       style={{ background: "var(--color-white)" }}
// //     >
// //       {/* Background Decorations */}
// //       <div
// //         className="
// //           pointer-events-none absolute
// //           -left-40 top-20 h-96 w-96
// //           rounded-full bg-[#E5A82B]/[0.06] blur-3xl
// //         "
// //         aria-hidden="true"
// //       />

// //       <div
// //         className="
// //           pointer-events-none absolute
// //           -right-40 bottom-10 h-96 w-96
// //           rounded-full bg-[#1F3589]/[0.05] blur-3xl
// //         "
// //         aria-hidden="true"
// //       />

// //       {/* Main Container */}
// //       <div
// //         className="
// //           relative z-10 mx-auto flex w-full
// //           max-w-[1440px] flex-col items-center
// //           gap-10 px-2 sm:px-4
// //           lg:gap-12 lg:px-6 xl:px-8
// //         "
// //       >
// //         {/* Section Heading */}
// //         <SectionHeading
// //           eyebrow="Guidelines"
// //           title="Author Guidelines"
// //           id="guidelines-heading"
// //         />

// //         {/* Author Guidelines */}
// //         <div
// //           className="
// //             w-full rounded-2xl border border-[#1F3589]/10
// //             bg-gradient-to-br from-white to-[#F8F5ED]/70
// //             p-5 shadow-sm
// //             sm:p-7 lg:p-9
// //           "
// //         >
// //           <div className="mb-6 flex items-center gap-4">
// //             <div
// //               className="
// //                 flex h-11 w-11 shrink-0
// //                 items-center justify-center rounded-xl
// //                 bg-[#1F3589]/[0.08]
// //                 text-[#1F3589]
// //                 font-bold text-lg
// //               "
// //             >
// //               01
// //             </div>

// //             <div>
// //               <h3
// //                 className="text-lg font-bold text-navy sm:text-xl"
// //                 style={{ fontFamily: "var(--font-serif)" }}
// //               >
// //                 Author Guidelines
// //               </h3>
// //               <p className="mt-1 text-xs text-[var(--color-text-body)] sm:text-sm">
// //                 Formatting, originality and review requirements
// //               </p>
// //             </div>
// //           </div>

// //           <Accordion items={authorGuidelineItems} />
// //         </div>

// //         {/* Submission Process */}
// //         <div className="relative w-full">
// //           <motion.div
// //             initial={{ opacity: 0, y: 30 }}
// //             whileInView={{ opacity: 1, y: 0 }}
// //             viewport={{ once: true }}
// //             transition={{ duration: 0.7, ease: "easeOut" }}
// //             className="w-full text-center"
// //           >
// //             <SectionHeading
// //               title="Submission Process"
// //               id="submission-process-heading"
// //             />

// //             <motion.div
// //               initial={{ width: 0 }}
// //               whileInView={{ width: 100 }}
// //               viewport={{ once: true }}
// //               transition={{ delay: 0.4, duration: 0.8 }}
// //               className="mx-auto mt-4 h-[3px] rounded-full"
// //               style={{
// //                 background: "linear-gradient(90deg, #1F3589, #E5A82B)",
// //                 boxShadow: "0 0 14px rgba(229, 168, 43, 0.4)",
// //               }}
// //             />
// //           </motion.div>

// //           <motion.div
// //             initial={{ opacity: 0, y: 35 }}
// //             whileInView={{ opacity: 1, y: 0 }}
// //             viewport={{ once: true }}
// //             transition={{ duration: 0.8, delay: 0.2 }}
// //             className="relative mt-10 w-full rounded-2xl border p-5 sm:p-6 md:p-8 lg:p-9"
// //             style={{
// //               background: "rgba(255, 255, 255, 0.72)",
// //               borderColor: "rgba(31, 53, 137, 0.12)",
// //               boxShadow:
// //                 "0 20px 60px rgba(31, 53, 137, 0.08), inset 0 1px 0 rgba(255,255,255,0.9)",
// //               backdropFilter: "blur(16px)",
// //             }}
// //           >
// //             {/* Top Label */}
// //             <div className="mb-7 flex items-center justify-between sm:mb-8">
// //               <span
// //                 className="text-[10px] font-bold uppercase tracking-[0.25em] sm:text-xs"
// //                 style={{ color: "#1F3589" }}
// //               >
// //                 Your journey
// //               </span>

// //               <span
// //                 className="rounded-full border px-3 py-1 text-[10px] font-semibold sm:px-4 sm:py-1.5 sm:text-xs"
// //                 style={{
// //                   color: "#B8860B",
// //                   background: "rgba(229, 168, 43, 0.08)",
// //                   borderColor: "rgba(229, 168, 43, 0.3)",
// //                 }}
// //               >
// //                 4 simple steps
// //               </span>
// //             </div>

// //             {/* Stepper */}
// //             <div className="relative z-10 w-full">
// //               <Stepper steps={steps} className="w-full" />
// //             </div>

// //             {/* Bottom Glowing Accent */}
// //             <motion.div
// //               animate={{
// //                 opacity: [0.35, 0.8, 0.35],
// //                 scaleX: [0.85, 1, 0.85],
// //               }}
// //               transition={{
// //                 duration: 4,
// //                 repeat: Infinity,
// //                 ease: "easeInOut",
// //               }}
// //               className="mx-auto mt-8 h-[2px] w-2/3 rounded-full"
// //               style={{
// //                 background:
// //                   "linear-gradient(90deg, transparent, #E5A82B, #1F3589, transparent)",
// //                 boxShadow: "0 0 15px rgba(229, 168, 43, 0.4)",
// //               }}
// //             />
// //           </motion.div>

// //           {/* Footer Message */}
// //           <motion.p
// //             initial={{ opacity: 0, y: 15 }}
// //             whileInView={{ opacity: 1, y: 0 }}
// //             viewport={{ once: true }}
// //             transition={{ delay: 0.5, duration: 0.6 }}
// //             className="mx-auto mt-8 max-w-2xl text-center text-xs leading-6 sm:text-sm sm:leading-7"
// //             style={{ color: "rgba(31, 53, 137, 0.7)" }}
// //           >
// //             From submitting your research to presenting your ideas,
// //             <span className="font-semibold" style={{ color: "#B8860B" }}>
// //               {" "}every step brings you closer{" "}
// //             </span>
// //             to the conference.
// //           </motion.p>
// //         </div>

// //         {/* Bottom Accent */}
// //         <div className="flex w-full max-w-sm items-center gap-4 opacity-60">
// //           <div className="h-px flex-1 bg-gradient-to-r from-transparent to-[#E5A82B]" />
// //           <div className="h-2 w-2 rotate-45 bg-[#E5A82B]" />
// //           <div className="h-px flex-1 bg-gradient-to-l from-transparent to-[#E5A82B]" />
// //         </div>
// //       </div>
// //     </section>
// //   );
// // }

// // export default Guidelines;



// import { motion } from "motion/react";
// import { SectionHeading } from "../ui/SectionHeading";
// import { Accordion } from "../ui/Accordion";

// const authorGuidelineItems = [
//   {
//     id: "ag1",
//     title: "Paper Format & Length",
//     content: (
//       <ul className="list-disc space-y-2 pl-5 text-sm leading-7 text-[var(--color-text-body)]">
//         <li>Papers must be submitted in MS Word (.docx) format using the provided template.</li>
//         <li>Full papers: 3,000–4,000 words (excluding references and abstract).</li>
//         <li>Abstract: 200–300 words with 5–7 keywords.</li>
//         <li>Font: Times New Roman 12pt, single-spaced, 1-inch margins.</li>
//         <li>Tables and figures must be numbered and captioned.</li>
//         <li>References in APA 7th edition format.</li>
//       </ul>
//     ),
//   },
//   {
//     id: "ag2",
//     title: "Originality & Ethics",
//     content: (
//       <ul className="list-disc space-y-2 pl-5 text-sm leading-7 text-[var(--color-text-body)]">
//         <li>All submissions must be original and unpublished work.</li>
//         <li>Papers must not be under review at any other journal or conference.</li>
//         <li>Plagiarism will result in immediate disqualification (max. 15% similarity).</li>
//         <li>AI-generated content must be disclosed in the author statement.</li>
//         <li>All authors must have made a genuine intellectual contribution to the work.</li>
//       </ul>
//     ),
//   },
//   {
//     id: "ag3",
//     title: "Abstract Submission",
//     content: (
//       <ul className="list-disc space-y-2 pl-5 text-sm leading-7 text-[var(--color-text-body)]">
//         <li>Submit the abstract separately before the full paper deadline.</li>
//         <li>Include: research objectives, methodology, expected/actual findings, and implications.</li>
//         <li>Abstract acceptance does not guarantee full-paper acceptance.</li>
//       </ul>
//     ),
//   },
//   {
//     id: "ag4",
//     title: "Review Process",
//     content: (
//       <ul className="list-disc space-y-2 pl-5 text-sm leading-7 text-[var(--color-text-body)]">
//         <li>All submissions undergo double-blind peer review.</li>
//         <li>Authors should remove all identifying information before submission.</li>
//         <li>Reviewers assess: originality, relevance, methodology, clarity, and contribution.</li>
//         <li>Acceptance decisions are final and communicated by email.</li>
//       </ul>
//     ),
//   },
// ];

// export function Guidelines() {
//   const submissionResources = [
//     {
//       number: "01",
//       title: "CMT Submission Portal",
//       description:
//         "The Microsoft CMT submission link for this conference will be available shortly.",
//       action: "CMT link coming shortly",
//       available: false,
//     },
//     {
//       number: "02",
//       title: "Create Your CMT Account",
//       description:
//         "Authors who do not have a Microsoft CMT account can follow the official account creation guide.",
//       action: "Account Creation Guide",
//       href: "https://cmt3.research.microsoft.com/docs/help/general/account-creation.html",
//       available: true,
//     },
//     {
//       number: "03",
//       title: "Submit Your Paper",
//       description:
//         "Refer to the official Microsoft CMT author guide for instructions on submitting your research paper.",
//       action: "Author Submission Guide",
//       href: "https://cmt3.research.microsoft.com/docs/help/author/author-submission-form.html",
//       available: true,
//     },
//     {
//       number: "04",
//       title: "Copyright Form",
//       description:
//         "Authors are required to complete the copyright form as part of the submission requirements.",
//       action: "View Copyright Form",
//       href: "https://siescms-my.sharepoint.com/:b:/g/personal/diptip_sies_edu_in/IQCDMRxJxGImQ5e5i5TOg057Af5gM_SJ6YNAQwpon8qc25Q?e=Z6rNvA",
//       available: true,
//     },
//   ];

//   return (
//     <section
//       id="guidelines"
//       aria-labelledby="guidelines-heading"
//       className="
//         relative isolate overflow-hidden
//         px-4 py-14 sm:px-6 sm:py-16
//         md:px-8 md:py-20 lg:px-10
//         xl:px-12
//       "
//       style={{ background: "var(--color-white)" }}
//     >
//       {/* Background Decorations */}
//       <div
//         className="
//           pointer-events-none absolute
//           -left-40 top-20 h-96 w-96
//           rounded-full bg-[#E5A82B]/[0.06] blur-3xl
//         "
//         aria-hidden="true"
//       />

//       <div
//         className="
//           pointer-events-none absolute
//           -right-40 bottom-10 h-96 w-96
//           rounded-full bg-[#1F3589]/[0.05] blur-3xl
//         "
//         aria-hidden="true"
//       />

//       {/* Main Container */}
//       <div
//         className="
//           relative z-10 mx-auto flex w-full
//           max-w-[1440px] flex-col items-center
//           gap-10 px-2 sm:px-4
//           lg:gap-12 lg:px-6 xl:px-8
//         "
//       >
//         {/* Section Heading */}
//         <SectionHeading
//           eyebrow="Guidelines"
//           title="Author Guidelines"
//           id="guidelines-heading"
//         />

//         {/* Author Guidelines */}
//         <div
//           className="
//             w-full rounded-2xl border border-[#1F3589]/10
//             bg-gradient-to-br from-white to-[#F8F5ED]/70
//             p-5 shadow-sm
//             sm:p-7 lg:p-9
//           "
//         >
//           <div className="mb-6 flex items-center gap-4">
//             <div
//               className="
//                 flex h-11 w-11 shrink-0
//                 items-center justify-center rounded-xl
//                 bg-[#1F3589]/[0.08]
//                 text-[#1F3589]
//                 font-bold text-lg
//               "
//             >
//               01
//             </div>

//             <div>
//               <h3
//                 className="text-lg font-bold text-navy sm:text-xl"
//                 style={{ fontFamily: "var(--font-serif)" }}
//               >
//                 Author Guidelines
//               </h3>
//               <p className="mt-1 text-xs text-[var(--color-text-body)] sm:text-sm">
//                 Formatting, originality and review requirements
//               </p>
//             </div>
//           </div>

//           <Accordion items={authorGuidelineItems} />

//           {/* Microsoft CMT Acknowledgement */}
//           <div
//             className="
//               mt-6 rounded-xl border border-[#1F3589]/10
//               bg-[#1F3589]/[0.04] p-4 sm:p-5
//             "
//           >
//             <p className="text-sm leading-7 text-[var(--color-text-body)]">
//               <strong className="font-semibold text-[#1F3589]">
//                 Microsoft CMT Acknowledgement:
//               </strong>{" "}
//               The Microsoft CMT service was used for managing the peer-reviewing
//               process for this conference. This service was provided for free by
//               Microsoft and they bore all expenses, including costs for Azure cloud
//               services as well as for software development and support.
//             </p>
//           </div>
//         </div>

//         {/* Submission Guidelines */}
//         <div className="relative w-full">
//           <motion.div
//             initial={{ opacity: 0, y: 30 }}
//             whileInView={{ opacity: 1, y: 0 }}
//             viewport={{ once: true }}
//             transition={{ duration: 0.7, ease: "easeOut" }}
//             className="w-full text-center"
//           >
//             <SectionHeading
//               title="Submission Guidelines"
//               id="submission-guidelines-heading"
//             />

//             <motion.div
//               initial={{ width: 0 }}
//               whileInView={{ width: 100 }}
//               viewport={{ once: true }}
//               transition={{ delay: 0.4, duration: 0.8 }}
//               className="mx-auto mt-4 h-[3px] rounded-full"
//               style={{
//                 background: "linear-gradient(90deg, #1F3589, #E5A82B)",
//                 boxShadow: "0 0 14px rgba(229, 168, 43, 0.4)",
//               }}
//             />
//           </motion.div>

//           <motion.div
//             initial={{ opacity: 0, y: 35 }}
//             whileInView={{ opacity: 1, y: 0 }}
//             viewport={{ once: true }}
//             transition={{ duration: 0.8, delay: 0.2 }}
//             className="
//               relative mt-10 w-full rounded-2xl border
//               p-5 sm:p-6 md:p-8 lg:p-9
//             "
//             style={{
//               background: "rgba(255, 255, 255, 0.72)",
//               borderColor: "rgba(31, 53, 137, 0.12)",
//               boxShadow:
//                 "0 20px 60px rgba(31, 53, 137, 0.08), inset 0 1px 0 rgba(255,255,255,0.9)",
//               backdropFilter: "blur(16px)",
//             }}
//           >
//             {/* Intro */}
//             <div className="mb-7">
//               <p className="text-sm leading-7 text-[var(--color-text-body)] sm:text-base">
//                 The submission process for the conference is managed through
//                 the <strong className="text-[#1F3589]">Microsoft CMT system.</strong>
//                 Authors are requested to follow the instructions and resources
//                 provided below for successful paper submission.
//               </p>
//             </div>

//             {/* Submission Resources */}
//             <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
//               {submissionResources.map((resource, index) => (
//                 <motion.div
//                   key={resource.number}
//                   initial={{ opacity: 0, y: 20 }}
//                   whileInView={{ opacity: 1, y: 0 }}
//                   viewport={{ once: true }}
//                   transition={{
//                     duration: 0.5,
//                     delay: index * 0.1,
//                   }}
//                   className="
//                     flex h-full flex-col rounded-xl
//                     border border-[#1F3589]/10
//                     bg-white p-5 sm:p-6
//                     transition-all duration-300
//                     hover:-translate-y-1 hover:shadow-lg
//                     hover:shadow-[#1F3589]/[0.06]
//                   "
//                 >
//                   <div className="mb-4 flex items-center gap-3">
//                     <div
//                       className="
//                         flex h-10 w-10 shrink-0 items-center
//                         justify-center rounded-lg
//                         bg-[#1F3589]/[0.08]
//                         text-sm font-bold text-[#1F3589]
//                       "
//                     >
//                       {resource.number}
//                     </div>

//                     <h3
//                       className="text-base font-bold text-navy sm:text-lg"
//                       style={{ fontFamily: "var(--font-serif)" }}
//                     >
//                       {resource.title}
//                     </h3>
//                   </div>

//                   <p className="mb-5 flex-1 text-sm leading-7 text-[var(--color-text-body)]">
//                     {resource.description}
//                   </p>

//                   {resource.available ? (
//                     <a
//                       href={resource.href}
//                       target="_blank"
//                       rel="noopener noreferrer"
//                       className="
//                         inline-flex w-fit items-center gap-2
//                         rounded-lg bg-[#1F3589]
//                         px-4 py-2.5 text-sm font-semibold
//                         text-white transition-colors
//                         hover:bg-[#162866]
//                       "
//                     >
//                       {resource.action}
//                       <span aria-hidden="true">↗</span>
//                     </a>
//                   ) : (
//                     <span
//                       className="
//                         inline-flex w-fit items-center
//                         rounded-lg border border-[#E5A82B]/30
//                         bg-[#E5A82B]/[0.08]
//                         px-4 py-2.5 text-sm font-semibold
//                         text-[#9A6D0A]
//                       "
//                     >
//                       {resource.action}
//                     </span>
//                   )}
//                 </motion.div>
//               ))}
//             </div>

//             {/* Contact Information */}
//             <div
//               className="
//                 mt-6 rounded-xl border border-[#1F3589]/10
//                 bg-[#1F3589]/[0.04] p-4 sm:p-5
//               "
//             >
//               <p className="text-sm leading-7 text-[var(--color-text-body)]">
//                 <strong className="text-[#1F3589]">
//                   For submission-related queries:
//                 </strong>{" "}
//                 <a
//                   href="mailto:siescomsicnbits@sies.edu.in"
//                   className="font-semibold text-[#1F3589] underline decoration-[#E5A82B] underline-offset-4 hover:text-[#B8860B]"
//                 >
//                   comsirc@sies.edu.in
//                 </a>
//               </p>
//             </div>
//           </motion.div>
//         </div>

//         {/* Bottom Accent */}
//         <div className="flex w-full max-w-sm items-center gap-4 opacity-60">
//           <div className="h-px flex-1 bg-gradient-to-r from-transparent to-[#E5A82B]" />
//           <div className="h-2 w-2 rotate-45 bg-[#E5A82B]" />
//           <div className="h-px flex-1 bg-gradient-to-l from-transparent to-[#E5A82B]" />
//         </div>
//       </div>
//     </section>
//   );
// }

// export default Guidelines;



import { motion } from "motion/react";
import { SectionHeading } from "../ui/SectionHeading";
import { Accordion } from "../ui/Accordion";


const authorGuidelineItems = [
  {
    id: "ag1",
    title: "Paper Format & Length",
    content: (
      <ul className="list-disc space-y-2 pl-5 text-sm leading-7 text-[var(--color-text-body)]">
        <li>Papers must be submitted in MS Word (.docx) format using the provided template.</li>
        <li>Full papers: 3,000–4,000 words (excluding references and abstract).</li>
        <li>Abstract: 200–300 words with 5–7 keywords.</li>
        <li>Font: Times New Roman 12pt, single-spaced, 1-inch margins.</li>
        <li>Tables and figures must be numbered and captioned.</li>
        <li>References in APA 7th edition format.</li>
      </ul>
    ),
  },
  {
    id: "ag2",
    title: "Originality & Ethics",
    content: (
      <ul className="list-disc space-y-2 pl-5 text-sm leading-7 text-[var(--color-text-body)]">
        <li>All submissions must be original and unpublished work.</li>
        <li>Papers must not be under review at any other journal or conference.</li>
        <li>Plagiarism will result in immediate disqualification (max. 15% similarity).</li>
        <li>AI-generated content must be disclosed in the author statement.</li>
        <li>All authors must have made a genuine intellectual contribution to the work.</li>
      </ul>
    ),
  },
  {
    id: "ag3",
    title: "Abstract Submission",
    content: (
      <ul className="list-disc space-y-2 pl-5 text-sm leading-7 text-[var(--color-text-body)]">
        <li>Submit the abstract separately before the full paper deadline.</li>
        <li>Include: research objectives, methodology, expected/actual findings, and implications.</li>
        <li>Abstract acceptance does not guarantee full-paper acceptance.</li>
      </ul>
    ),
  },
  {
    id: "ag4",
    title: "Review Process",
    content: (
      <ul className="list-disc space-y-2 pl-5 text-sm leading-7 text-[var(--color-text-body)]">
        <li>All submissions undergo double-blind peer review.</li>
        <li>Authors should remove all identifying information before submission.</li>
        <li>Reviewers assess: originality, relevance, methodology, clarity, and contribution.</li>
        <li>Acceptance decisions are final and communicated by email.</li>
      </ul>
    ),
  },
];


function CmtAcknowledgement() {
  return (
    <div className="mt-6 rounded-xl border border-[#1F3589]/10 bg-[#1F3589]/[0.04] p-4 sm:p-5">
      <p className="text-sm leading-7 text-[#1F3589]">
        The Microsoft CMT service was used for managing the peer-reviewing
        process for this conference. This service was provided for free by
        Microsoft and they bore all expenses, including costs for Azure cloud
        services as well as for software development and support.
      </p>
    </div>
  );
}

function AuthorGuidelines() {
  return (
    <div className="w-full rounded-2xl border border-[#1F3589]/10 bg-gradient-to-br from-white to-[#F8F5ED]/70 p-5 shadow-sm sm:p-7 lg:p-9">
      <div className="mb-6 flex items-center gap-4">
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#1F3589]/[0.08] text-lg font-bold text-[#1F3589]">
          01
        </div>

        <div>
          <h3
            className="text-lg font-bold text-navy sm:text-xl"
            style={{ fontFamily: "var(--font-serif)" }}
          >
            Author Guidelines
          </h3>

          <p className="mt-1 text-xs text-[var(--color-text-body)] sm:text-sm">
            Formatting, originality and review requirements
          </p>
        </div>
      </div>

      <Accordion items={authorGuidelineItems} />

      <CmtAcknowledgement />
    </div>
  );
}

/* =========================================
   SUBMISSION GUIDELINES COMPONENTS
========================================= */

function ResourceLink({ href, children }) {
  const isEmail = href.startsWith("mailto:");

  return (
    <a
      href={href}
      target={isEmail ? undefined : "_blank"}
      rel={isEmail ? undefined : "noopener noreferrer"}
      className="mt-4 inline-flex items-center gap-2 rounded-lg border border-[#1F3589]/15 bg-[#1F3589]/[0.04] px-4 py-2 text-sm font-semibold text-[#1F3589] transition-all duration-300 hover:border-[#E5A82B]/60 hover:bg-[#E5A82B]/10 hover:text-[#B8860B]"
    >
      {children}
      <span aria-hidden="true">↗</span>
    </a>
  );
}

function SubmissionItem({
  number,
  title,
  description,
  link,
  linkText,
  badge,
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="group relative flex gap-4 overflow-hidden rounded-xl border border-[#1F3589]/10 bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#E5A82B]/50 hover:shadow-md sm:gap-5 sm:p-6"
    >
      {/* Left Accent */}
      <div className="absolute left-0 top-0 h-full w-1 origin-top scale-y-0 bg-[#E5A82B] transition-transform duration-300 group-hover:scale-y-100" />

      {/* Number */}
      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#1F3589]/[0.07] text-sm font-bold text-[#1F3589] transition-all duration-300 group-hover:bg-[#1F3589] group-hover:text-white">
        {number}
      </div>

      {/* Content */}
      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-center gap-3">
          <h4 className="text-base font-bold text-[#1F3589] sm:text-lg">
            {title}
          </h4>

          {badge && (
            <span className="inline-flex items-center gap-2 rounded-full border border-[#E5A82B]/40 bg-[#E5A82B]/10 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-[#9A7015]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#E5A82B]" />
              {badge}
            </span>
          )}
        </div>

        <p className="mt-2 max-w-3xl text-sm leading-7 text-[var(--color-text-body)]">
          {description}
        </p>

        {link && (
          <ResourceLink href={link}>
            {linkText}
          </ResourceLink>
        )}
      </div>
    </motion.div>
  );
}

function SubmissionHeader() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.7, ease: "easeOut" }}
      className="w-full text-center"
    >
      <SectionHeading
        title="Submission Guidelines"
        id="submission-guidelines-heading"
      />

      <motion.div
        initial={{ width: 0 }}
        whileInView={{ width: 100 }}
        viewport={{ once: true }}
        transition={{ delay: 0.4, duration: 0.8 }}
        className="mx-auto mt-4 h-[3px] rounded-full"
        style={{
          background: "linear-gradient(90deg, #1F3589, #E5A82B)",
        }}
      />
    </motion.div>
  );
}

function SubmissionIntro() {
  return (
    <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#B8860B]">
          Paper Submission
        </p>

        <h3 className="mt-1 text-xl font-bold text-[#1F3589] sm:text-2xl">
          How to Submit Your Paper
        </h3>

        <p className="mt-2 max-w-2xl text-sm leading-6 text-[var(--color-text-body)]">
          Follow the instructions below to complete your research paper
          submission through Microsoft CMT.
        </p>
      </div>

      <div className="inline-flex w-fit shrink-0 items-center gap-2 rounded-full border border-[#E5A82B]/40 bg-[#E5A82B]/10 px-4 py-2 text-xs font-semibold text-[#8A6410]">
        <span className="h-2 w-2 rounded-full bg-[#E5A82B]" />
        2027 Conference
      </div>
    </div>
  );
}

/* =========================================
   SUBMISSION INSTRUCTIONS
========================================= */

function SubmissionInstructions() {
  const submissionItems = [
    {
      number: "01",
      title: "CMT Submission Portal",
      description:
        "The submission link for the conference will be available shortly. Authors can access the portal once it is announced.",
      badge: "Coming Soon",
    },
    {
      number: "02",
      title: "Create a Microsoft CMT Account",
      description:
        "Authors who do not have an existing Microsoft CMT account should create one before submitting their research paper.",
      link: "https://cmt3.research.microsoft.com/docs/help/general/account-creation.html",
      linkText: "Account Creation Guide",
    },
    {
      number: "03",
      title: "Submit Your Research Paper",
      description:
        "Once registered, authors can submit their research papers through the Microsoft CMT platform by following the official submission instructions.",
      link: "https://cmt3.research.microsoft.com/docs/help/author/author-submission-form.html",
      linkText: "Author Submission Guide",
    },
    {
      number: "04",
      title: "Complete the Copyright Form",
      description:
        "Authors are required to complete the copyright form as part of the conference submission requirements.",
      link: "https://siescms-my.sharepoint.com/:b:/g/personal/diptip_sies_edu_in/IQCDMRxJxGImQ5e5i5TOg057Af5gM_SJ6YNAQwpon8qc25Q?e=Z6rNvA",
      linkText: "View Copyright Form",
    },
    {
      number: "05",
      title: "Submission Queries",
      description:
        "For any assistance or queries regarding paper submission, authors may contact the conference organising team.",
      link: "mailto:siescomsicnbits@sies.edu.in",
      linkText: "comsirc@sies.edu.in",
    },
  ];

  return (
    <div className="flex flex-col gap-4">
      {submissionItems.map((item) => (
        <SubmissionItem
          key={item.number}
          {...item}
        />
      ))}
    </div>
  );
}

function SubmissionGuidelines() {
  return (
    <div className="relative w-full">
      <SubmissionHeader />

      <motion.div
        initial={{ opacity: 0, y: 25 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7, delay: 0.2 }}
        className="mt-10 w-full rounded-2xl border border-[#1F3589]/10 bg-gradient-to-br from-white to-[#F8F9FC] p-5 shadow-sm sm:p-8 lg:p-10"
      >
        <SubmissionIntro />
        <SubmissionInstructions />
      </motion.div>
    </div>
  );
}

/* =========================================
   MAIN GUIDELINES SECTION
========================================= */

export function Guidelines() {
  return (
    <section
      id="guidelines"
      aria-labelledby="guidelines-heading"
      className="relative isolate overflow-hidden px-4 py-14 sm:px-6 sm:py-16 md:px-8 md:py-20 lg:px-10 xl:px-12"
      style={{ background: "var(--color-white)" }}
    >
      {/* Background Decorations */}
      <div
        className="pointer-events-none absolute -left-40 top-20 h-96 w-96 rounded-full bg-[#E5A82B]/[0.06] blur-3xl"
        aria-hidden="true"
      />

      <div
        className="pointer-events-none absolute -right-40 bottom-10 h-96 w-96 rounded-full bg-[#1F3589]/[0.05] blur-3xl"
        aria-hidden="true"
      />

      {/* Main Container */}
      <div className="relative z-10 mx-auto flex w-full max-w-[1440px] flex-col items-center gap-10 px-2 sm:px-4 lg:gap-12 lg:px-6 xl:px-8">
        <SectionHeading
          eyebrow="Guidelines"
          title="Author Guidelines"
          id="guidelines-heading"
        />

        <AuthorGuidelines />

        <SubmissionGuidelines />

        {/* Bottom Accent */}
        <div className="flex w-full max-w-sm items-center gap-4 opacity-60">
          <div className="h-px flex-1 bg-gradient-to-r from-transparent to-[#E5A82B]" />
          <div className="h-2 w-2 rotate-45 bg-[#E5A82B]" />
          <div className="h-px flex-1 bg-gradient-to-l from-transparent to-[#E5A82B]" />
        </div>
      </div>
    </section>
  );
}

export default Guidelines;
