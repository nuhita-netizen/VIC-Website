import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ChevronsRight, MapPin, Phone, Mail, Clock } from 'lucide-react'
import { FaWhatsapp, FaInstagram, FaLinkedinIn } from 'react-icons/fa'
import { social, whatsappUrl } from '../config/social'
import { officeContact } from '../data/contact'
import { PrivacyModal, TermsModal } from './LegalModals'

export default function Footer() {
  const [privacyOpen, setPrivacyOpen] = useState(false)
  const [termsOpen, setTermsOpen] = useState(false)

  return (
    <>
      <footer className="bg-[#091230] text-white pt-16 pb-10 border-t border-white/10">
        <div className="container-shell grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand Column */}
          <div className="space-y-4">
            <Link
              to="/"
              className="inline-flex items-center group"
              aria-label="VIC Overseas Education - Vidya International Consultants, home"
            >
              <img
                src="/images/vic-logo-official.png"
                alt="VIC Overseas Education - Vidya International Consultants"
                className="logo-blink h-14 sm:h-16 w-auto max-w-[280px] object-contain transition-transform duration-200 group-hover:scale-[1.03]"
              />
            </Link>
            <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#FCA5A5]">
              Best Guidance for Bright Future
            </p>
            <p className="text-sm leading-7 text-white/70">
              Trusted study abroad consultancy guiding ambitious students from India to prestigious universities across the USA, UK, Canada, Australia, New Zealand, and Europe.
            </p>
            {/* Follow Us Row */}
            <div className="pt-2">
              <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#FCA5A5] mb-3">
                Connect With Us
              </p>
              <div className="flex items-center gap-3">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Open VIC Overseas on WhatsApp"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-white/20 text-white transition hover:-translate-y-0.5 hover:border-[#25D366] hover:bg-[#25D366]"
                >
                  <FaWhatsapp size={17} />
                </a>
                <a
                  href={social.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Open VIC Overseas on Instagram"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-white/20 text-white transition hover:-translate-y-0.5 hover:border-[#E4405F] hover:bg-[#E4405F]"
                >
                  <FaInstagram size={16} />
                </a>
                <a
                  href={social.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Open VIC Overseas on LinkedIn"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-white/20 text-white transition hover:-translate-y-0.5 hover:border-[#0A66C2] hover:bg-[#0A66C2]"
                >
                  <FaLinkedinIn size={15} />
                </a>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#FCA5A5]">Explore</h3>
            <ul className="mt-5 space-y-3 text-sm text-white/75">
              <li>
                <Link to="/" className="hover:text-[#FCA5A5] transition">Home</Link>
              </li>
              <li>
                <Link to="/destinations" className="hover:text-[#FCA5A5] transition">Destinations</Link>
              </li>
              <li>
                <Link to="/services" className="hover:text-[#FCA5A5] transition">All Services</Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-[#FCA5A5] transition">About Us</Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-[#FCA5A5] transition">Contact & Locations</Link>
              </li>
              <li>
                <Link to="/#reviews" className="hover:text-[#FCA5A5] transition">Student & Parent Reviews</Link>
              </li>
            </ul>
          </div>

          {/* Services List */}
          <div>
            <h3 className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#FCA5A5]">Our Services</h3>
            <ul className="mt-5 space-y-3 text-sm text-white/75">
              <li>
                <Link to="/services#counselling" className="hover:text-[#FCA5A5] transition">Career & Course Counselling</Link>
              </li>
              <li>
                <Link to="/services#university-shortlisting" className="hover:text-[#FCA5A5] transition">University Shortlisting</Link>
              </li>
              <li>
                <Link to="/services#application-assistance" className="hover:text-[#FCA5A5] transition">SOP & Application Support</Link>
              </li>
              <li>
                <Link to="/services#test-preparation" className="hover:text-[#FCA5A5] transition">IELTS, GRE & Test Prep</Link>
              </li>
              <li>
                <Link to="/services#scholarships-funding" className="hover:text-[#FCA5A5] transition">Scholarships & Education Loans</Link>
              </li>
              <li>
                <Link to="/services#visa-guidance" className="hover:text-[#FCA5A5] transition">Visa Filing & Mock Interviews</Link>
              </li>
              <li>
                <Link to="/services#pre-departure" className="hover:text-[#FCA5A5] transition">Pre-Departure & Accommodation</Link>
              </li>
            </ul>
          </div>

          {/* Contact Details & Visit Us Column */}
          <div className="lg:border-l lg:border-white/15 lg:pl-7">
            <h3 className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#FCA5A5]">Get In Touch</h3>
            <div className="mt-5 space-y-3.5 text-sm text-white/75">
              <div className="flex items-start gap-2.5">
                <MapPin size={17} className="text-[#FCA5A5] shrink-0 mt-0.5" />
                <a
                  href={officeContact.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition leading-snug group"
                  aria-label="Open VIC Overseas Devarayamjal office location in Google Maps"
                >
                  <span className="font-bold text-white block group-hover:text-[#FCA5A5]">
                    Area: {officeContact.area}
                  </span>
                  <span className="text-white/75">{officeContact.state} {officeContact.postalCode}</span>
                  <span className="block text-[11px] text-[#FCA5A5] font-bold mt-1 group-hover:underline">
                    Open in Google Maps ↗
                  </span>
                </a>
              </div>

              <div className="pt-3 border-t border-white/10 space-y-2.5">
                <div className="flex items-center gap-2.5">
                  <Phone size={15} className="text-[#FCA5A5] shrink-0" />
                  <a href={`tel:${officeContact.phoneTel}`} className="hover:text-white transition font-medium">
                    {officeContact.phone}
                  </a>
                </div>
                <div className="flex items-center gap-2.5">
                  <FaWhatsapp size={15} className="text-[#25D366] shrink-0" />
                  <a href={officeContact.whatsappUrl} target="_blank" rel="noopener noreferrer" className="hover:text-[#25D366] transition">
                    WhatsApp Chat (+91 91085 60255)
                  </a>
                </div>
                <div className="flex items-center gap-2.5">
                  <Mail size={15} className="text-[#FCA5A5] shrink-0" />
                  <a href={`mailto:${officeContact.email}`} className="hover:text-white transition">
                    {officeContact.email}
                  </a>
                </div>
                <div className="flex items-start gap-2.5 pt-1">
                  <Clock size={15} className="text-white/55 shrink-0 mt-0.5" />
                  <span className="text-xs text-white/70 leading-relaxed">
                    {officeContact.hours.weekdays}<br />
                    {officeContact.hours.saturday}
                  </span>
                </div>
              </div>

              <div className="pt-2">
                <Link
                  to="/contact#book-counselling"
                  className="btn-cream-pill !py-1.5 !pl-4 !pr-1.5 !text-xs"
                >
                  <span>Book Consultation</span>
                  <span className="pill-icon !w-7 !h-7">
                    <ChevronsRight size={14} />
                  </span>
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Sub-bar */}
        <div className="container-shell mt-12 pt-6 border-t border-white/15 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/65">
          <p>© {new Date().getFullYear()} VIC – Vidya International Consultants. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <button
              type="button"
              onClick={() => setPrivacyOpen(true)}
              className="hover:text-white underline underline-offset-4 transition"
            >
              Privacy Policy
            </button>
            <button
              type="button"
              onClick={() => setTermsOpen(true)}
              className="hover:text-white underline underline-offset-4 transition"
            >
              Terms of Service
            </button>
          </div>
        </div>
      </footer>

      <PrivacyModal isOpen={privacyOpen} onClose={() => setPrivacyOpen(false)} />
      <TermsModal isOpen={termsOpen} onClose={() => setTermsOpen(false)} />
    </>
  )
}
