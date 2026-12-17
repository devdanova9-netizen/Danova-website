import { useState } from 'react';
import { ArrowUpRight, FileText } from 'lucide-react';
import { FOUNDER_CV, FOUNDER_CV_FILENAME, FOUNDER_PHOTO } from '../constants/assets';

export function CvPreviewCard() {
  const [page, setPage] = useState<1 | 2>(1);

  return (
    <div className="danova-cv-group relative mx-auto w-full max-w-[460px]">
      <div
        aria-hidden="true"
        className="danova-cv-back pointer-events-none absolute inset-x-3 top-12 bottom-0 hidden rounded-2xl border border-[#7C3AED]/30 bg-[#0D1633] sm:block"
      />

      <div className="danova-cv-frame relative overflow-hidden rounded-2xl border border-white/15 bg-[#0B132B]">
        <div className="flex items-center justify-between gap-3 border-b border-white/[0.08] bg-[#070C1D] px-4 py-3">
          <div className="flex min-w-0 items-center gap-2 text-xs text-slate-300">
            <FileText className="h-3.5 w-3.5 shrink-0 text-[#38BDF8]" />
            <span className="truncate font-mono text-[11px]">{FOUNDER_CV_FILENAME}</span>
          </div>

          <div
            role="tablist"
            aria-label="CV preview page"
            className="flex shrink-0 items-center gap-1 rounded-lg border border-white/10 bg-[#0B132B] p-0.5"
          >
            {([1, 2] as const).map((num) => (
              <button
                key={num}
                type="button"
                role="tab"
                aria-selected={page === num}
                onClick={() => setPage(num)}
                className={`cursor-pointer rounded-md px-2.5 py-1 text-[11px] font-medium whitespace-nowrap transition-colors ${
                  page === num
                    ? 'bg-[#3B82F6] text-white'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                Page {num}
              </button>
            ))}
          </div>
        </div>

        <a
          href={FOUNDER_CV}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Open Amoo Daniel Damilare CV PDF in a new tab"
          className="group relative block aspect-[1/1.38] w-full overflow-hidden bg-white text-left text-[#1E293B]"
        >
          <div className="grid h-full w-full grid-cols-12">
            {/* Left sidebar matching the uploaded FlowCV PDF layout */}
            <div className="col-span-5 flex flex-col bg-[#142D3E] px-3.5 py-4 text-white sm:px-4 sm:py-5">
              {page === 1 && (
                <>
                  <p className="font-display text-[11px] font-bold leading-tight tracking-wide text-white sm:text-[13px]">
                    AMOO DANIEL
                    <br />
                    DAMILARE
                  </p>
                  <p className="mt-1 text-[8px] leading-snug text-slate-200 sm:text-[9px]">
                    Website Designer | Freelancer | Founder of Danova
                  </p>

                  <div className="my-3 flex justify-center sm:my-3.5">
                    <div className="h-14 w-14 overflow-hidden rounded-full border border-white/25 sm:h-16 sm:w-16">
                      <img
                        src={FOUNDER_PHOTO}
                        alt=""
                        aria-hidden="true"
                        referrerPolicy="no-referrer"
                        className="h-full w-full object-cover object-top"
                      />
                    </div>
                  </div>

                  <div className="space-y-1 text-[7px] leading-tight text-slate-200 sm:text-[7.5px]">
                    <p className="truncate">danielamoo030@gmail.com</p>
                    <p className="tabular-nums">2347078773913</p>
                    <p>Nigeria</p>
                    <p className="truncate">linkedin.com/in/amoo-daniel-054580456</p>
                    <p className="truncate">behance.net/danieldev6</p>
                  </div>

                  <div className="mt-3.5 bg-white/10 px-2 py-1 text-center text-[7px] font-semibold tracking-wider text-white sm:mt-4 sm:text-[7.5px]">
                    PROFESSIONAL SUMMARY
                  </div>
                  <p className="mt-2 text-[7px] leading-[1.45] text-slate-200/95 sm:text-[7.5px]">
                    A creative and strategic Website Designer and Freelancer with an interest in
                    building modern, responsive and professional websites for businesses, startups
                    and digital brands. Founder of Danova, a personal brand focused on website
                    design and creating effective digital experiences.
                  </p>
                </>
              )}
            </div>

            {/* Right main content column */}
            <div className="col-span-7 flex flex-col gap-3 bg-white px-3.5 py-4 text-[#1E293B] sm:gap-3.5 sm:px-4 sm:py-5">
              {page === 1 ? (
                <>
                  <div>
                    <div className="bg-[#EFEFEF] px-2 py-1 text-center text-[7.5px] font-bold tracking-wider text-[#142D3E] sm:text-[8px]">
                      PROFESSIONAL EXPERIENCE
                    </div>
                    <p className="mt-2 text-[8.5px] font-bold text-[#0F172A] sm:text-[9px]">Danova</p>
                    <p className="text-[7.5px] text-slate-600">Freelance Website Designer · Nigeria</p>
                    <p className="mt-1.5 text-[7px] leading-[1.45] text-slate-700 sm:text-[7.5px]">
                      Design and develop modern websites for businesses and individuals. Create
                      responsive websites across desktop, tablet and mobile devices. Design landing
                      pages focused on clarity, user experience and conversions, and improve online
                      presence through website redesigns.
                    </p>
                  </div>

                  <div>
                    <div className="bg-[#EFEFEF] px-2 py-1 text-center text-[7.5px] font-bold tracking-wider text-[#142D3E] sm:text-[8px]">
                      EDUCATION
                    </div>
                    <div className="mt-2 space-y-2 text-[7px] leading-snug sm:text-[7.5px]">
                      <div>
                        <p className="font-bold text-[#0F172A]">Secondary Education</p>
                        <p className="text-slate-700">Government Day Secondary School</p>
                        <p className="text-slate-500">2023 | Kwara state Airport</p>
                      </div>
                      <div>
                        <p className="font-bold text-[#0F172A]">
                          Undergraduate Studies – Marketing (100-Level Student)
                        </p>
                        <p className="text-slate-700">University Of Nsuuka</p>
                        <p className="text-slate-500">2026 | Nigeria</p>
                      </div>
                    </div>
                  </div>

                  <div>
                    <div className="bg-[#EFEFEF] px-2 py-1 text-center text-[7.5px] font-bold tracking-wider text-[#142D3E] sm:text-[8px]">
                      TECHNICAL SKILLS
                    </div>
                    <ul className="mt-2 grid grid-cols-1 gap-0.5 text-[7px] leading-[1.38] text-slate-700 sm:text-[7.5px]">
                      <li>• Website Design</li>
                      <li>• WordPress and Elementor</li>
                      <li>• Wix Website Design</li>
                      <li>• Landing Page Design</li>
                      <li>• Responsive Web Design</li>
                      <li>• Website Redesign</li>
                      <li>• Website Content Organisation</li>
                      <li>• Basic On-Page SEO</li>
                      <li>• Website User Experience (UX)</li>
                      <li>• No-Code Website Building</li>
                    </ul>
                  </div>
                </>
              ) : (
                <>
                  <div>
                    <div className="bg-[#EFEFEF] px-2 py-1 text-center text-[7.5px] font-bold tracking-wider text-[#142D3E] sm:text-[8px]">
                      PROFESSIONAL SKILLS
                    </div>
                    <ul className="mt-2 grid grid-cols-1 gap-0.5 text-[7px] leading-[1.38] text-slate-700 sm:text-[7.5px]">
                      <li>• Strategic Thinking</li>
                      <li>• Communication</li>
                      <li>• Problem-Solving</li>
                      <li>• Client Relationship Management</li>
                      <li>• Creative Thinking</li>
                      <li>• Research and Learning</li>
                      <li>• Business Understanding</li>
                      <li>• Time Management</li>
                      <li>• Attention to Detail</li>
                    </ul>
                  </div>

                  <div>
                    <div className="bg-[#EFEFEF] px-2 py-1 text-center text-[7.5px] font-bold tracking-wider text-[#142D3E] sm:text-[8px]">
                      AREAS OF INTEREST
                    </div>
                    <ul className="mt-2 grid grid-cols-1 gap-0.5 text-[7px] leading-[1.38] text-slate-700 sm:text-[7.5px]">
                      <li>• Digital Marketing</li>
                      <li>• Brand Development</li>
                      <li>• Consumer Behaviour</li>
                      <li>• Business Strategy</li>
                      <li>• Entrepreneurship</li>
                      <li>• Technology and Innovation</li>
                      <li>• Digital Business Development</li>
                    </ul>
                  </div>

                  <div>
                    <div className="bg-[#EFEFEF] px-2 py-1 text-center text-[7.5px] font-bold tracking-wider text-[#142D3E] sm:text-[8px]">
                      PROJECTS AND BRAND
                    </div>
                    <p className="mt-1.5 text-[7.5px] font-bold text-[#0F172A]">
                      Danova – Personal Brand
                    </p>
                    <p className="mt-0.5 text-[7px] leading-[1.4] text-slate-700">
                      An independent professional brand focused on website design, digital
                      experiences and helping businesses establish a credible online presence.
                    </p>
                  </div>

                  <div>
                    <div className="bg-[#EFEFEF] px-2 py-1 text-center text-[7.5px] font-bold tracking-wider text-[#142D3E] sm:text-[8px]">
                      CAREER OBJECTIVE
                    </div>
                    <p className="mt-1.5 text-[7px] leading-[1.4] text-slate-700">
                      To continuously develop my professional abilities, gain practical experience,
                      collaborate with international clients and businesses, and combine website
                      design with marketing principles to create meaningful business value.
                    </p>
                  </div>

                  <div>
                    <div className="bg-[#EFEFEF] px-2 py-1 text-center text-[7.5px] font-bold tracking-wider text-[#142D3E] sm:text-[8px]">
                      REFERENCES
                    </div>
                    <p className="mt-1 text-[7px] text-slate-700">Available upon request.</p>
                  </div>
                </>
              )}
            </div>
          </div>

          <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between bg-gradient-to-t from-[#060A18]/85 via-[#060A18]/35 to-transparent px-4 pt-12 pb-3 opacity-95 transition-opacity duration-200 group-hover:opacity-100">
            <span className="font-mono text-[11px] tabular-nums text-slate-200">
              Page {page} of 2
            </span>
            <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#38BDF8]">
              Open full PDF
              <ArrowUpRight className="h-3.5 w-3.5" />
            </span>
          </div>
        </a>
      </div>
    </div>
  );
}
