// src/components/Sections/Training.jsx

import { 
  FaChalkboardTeacher, 
  FaVideo, 
  FaBalanceScale, 
  FaFileInvoice, 
  FaGlobe, 
  FaClock, 
  FaCertificate, 
  FaCheckCircle, 
  FaFileAlt, 
  FaHandsHelping 
} from 'react-icons/fa';

export default function TrainingWebinarSection() {
  return (
    <section
      id="training"
      className="py-2 md:py-4"
    >
      <div className="w-full">

        {/* Heading with Icon */}
        <div className="text-center mb-12 md:mb-14">
          <div className="inline-flex items-center justify-center w-14 h-14 bg-navy-900 rounded-2xl mb-5 shadow-sm">
            <FaChalkboardTeacher className="text-2xl text-white" aria-hidden="true" />
          </div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-navy-900 mb-4 tracking-tight">
            Training &amp; Webinars
          </h2>
          <div className="w-16 h-1 bg-orange-500 mx-auto mb-5 rounded-full"></div>
          <p className="text-base md:text-lg text-slate-600 max-w-3xl mx-auto">
            Expert-led GeM training programs and informative webinars to help sellers 
            understand the GeM marketplace, catalogue management, bidding and order handling.
          </p>
        </div>

        {/* Training Programs */}
        <div className="mb-14 md:mb-16">
          <h3 className="text-xl md:text-2xl font-bold text-center text-navy-900 mb-8 md:mb-10 flex items-center justify-center gap-3">
            <FaChalkboardTeacher className="text-orange-600" aria-hidden="true" />
            Our GeM Training Programs
          </h3>

          <div className="grid md:grid-cols-2 gap-5 md:gap-6 lg:gap-8">
            {/* Card 1 */}
            <div className="bg-white rounded-2xl p-6 md:p-8 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300 border border-slate-200 group">
              <div className="w-14 h-14 bg-navy-900 text-white rounded-xl flex items-center justify-center mb-5">
                <FaFileInvoice size={26} aria-hidden="true" title="GeM Seller Onboarding" />
              </div>
              <h4 className="text-lg md:text-xl font-bold text-navy-900 mb-3">GeM Seller Onboarding &amp; Profile</h4>
              <p className="text-slate-600 text-sm md:text-base leading-relaxed mb-5">
                Complete training on GeM seller registration, choosing the right seller category (OEM / Reseller / Service Provider), 
                profile completion and document verification.
              </p>
              <div className="flex items-center gap-2 pt-4 border-t border-slate-100 text-sm font-semibold text-orange-700">
                <FaClock aria-hidden="true" /> <span>3 Hours • Practical Session</span>
              </div>
            </div>

            {/* Card 2 */}
            <div className="bg-white rounded-2xl p-6 md:p-8 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300 border border-slate-200 group">
              <div className="w-14 h-14 bg-navy-900 text-white rounded-xl flex items-center justify-center mb-5">
                <FaBalanceScale size={26} aria-hidden="true" title="Bidding & Reverse Auction" />
              </div>
              <h4 className="text-lg md:text-xl font-bold text-navy-900 mb-3">Bidding &amp; Reverse Auction</h4>
              <p className="text-slate-600 text-sm md:text-base leading-relaxed mb-5">
                Hands-on training on finding bids, participating in bids and reverse auctions, 
                pricing strategy and avoiding common bid rejection mistakes.
              </p>
              <div className="flex items-center gap-2 pt-4 border-t border-slate-100 text-sm font-semibold text-orange-700">
                <FaClock aria-hidden="true" /> <span>3.5 Hours • Live Demo</span>
              </div>
            </div>

            {/* Card 3 */}
            <div className="bg-white rounded-2xl p-6 md:p-8 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300 border border-slate-200 group">
              <div className="w-14 h-14 bg-navy-900 text-white rounded-xl flex items-center justify-center mb-5">
                <FaGlobe size={26} aria-hidden="true" title="Catalogue Management" />
              </div>
              <h4 className="text-lg md:text-xl font-bold text-navy-900 mb-3">Catalogue Creation &amp; Management</h4>
              <p className="text-slate-600 text-sm md:text-base leading-relaxed mb-5">
                In-depth session on creating product and service catalogues, pricing updates, 
                category selection and keeping your listings approved and visible.
              </p>
              <div className="flex items-center gap-2 pt-4 border-t border-slate-100 text-sm font-semibold text-orange-700">
                <FaClock aria-hidden="true" /> <span>3 Hours • Case Studies</span>
              </div>
            </div>

            {/* Card 4 */}
            <div className="bg-white rounded-2xl p-6 md:p-8 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300 border border-slate-200 group">
              <div className="w-14 h-14 bg-navy-900 text-white rounded-xl flex items-center justify-center mb-5">
                <FaFileAlt size={26} aria-hidden="true" title="Order & Payment Management" />
              </div>
              <h4 className="text-lg md:text-xl font-bold text-navy-900 mb-3">Order, Invoicing &amp; Payment Handling</h4>
              <p className="text-slate-600 text-sm md:text-base leading-relaxed mb-5">
                Special training on accepting orders, delivery and acceptance process, 
                invoice submission and tracking your payments on GeM.
              </p>
              <div className="flex items-center gap-2 pt-4 border-t border-slate-100 text-sm font-semibold text-orange-700">
                <FaClock aria-hidden="true" /> <span>4 Hours • Real Examples</span>
              </div>
            </div>
          </div>
        </div>

        {/* Webinars Section */}
        <div className="mb-14 md:mb-16">
          <h3 className="text-xl md:text-2xl font-bold text-center text-navy-900 mb-8 md:mb-10 flex items-center justify-center gap-3">
            <FaVideo className="text-orange-600" aria-hidden="true" />
            Popular Webinars
          </h3>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6 lg:gap-8">
            {[
              {
                icon: <FaFileAlt className="text-navy-700" size={22} aria-hidden="true" title="Registration Guide" />,
                title: "How to Register as a Seller on GeM in 2026",
                desc: "Step-by-step guide for new GeM seller registration with latest requirements and common mistakes to avoid."
              },
              {
                icon: <FaBalanceScale className="text-navy-700" size={22} aria-hidden="true" title="Seller Types" />,
                title: "OEM vs Reseller vs Service Provider on GeM",
                desc: "Clear comparison to help you choose the right seller category for your business."
              },
              {
                icon: <FaFileInvoice className="text-navy-700" size={22} aria-hidden="true" title="Latest Updates" />,
                title: "Latest GeM Updates & Policy Changes",
                desc: "Periodic webinar covering recent changes, new features and important GeM notifications."
              },
              {
                icon: <FaCheckCircle className="text-navy-700" size={22} aria-hidden="true" title="Bid Winning Tips" />,
                title: "How to Win Bids on GeM Effectively",
                desc: "Practical tips on bid documents, pricing, technical compliance and avoiding rejection."
              },
              {
                icon: <FaCertificate className="text-navy-700" size={22} aria-hidden="true" title="Beginner Session" />,
                title: "GeM Basics for MSMEs & Startups",
                desc: "Easy-to-understand session designed for new entrepreneurs and small businesses entering government procurement."
              }
            ].map((webinar, index) => (
              <div 
                key={index}
                className="bg-white p-6 md:p-8 rounded-2xl shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300 border border-slate-200 group"
              >
                <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-navy-50 ring-1 ring-navy-100">
                  {webinar.icon}
                </div>
                <h4 className="font-bold text-lg md:text-xl text-navy-900 mb-3">
                  {webinar.title}
                </h4>
                <p className="text-slate-600 text-sm md:text-base leading-relaxed">
                  {webinar.desc}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Training Highlights */}
        <div className="bg-navy-900 rounded-2xl p-8 md:p-12 shadow-sm">
          <h4 className="text-xl md:text-2xl font-bold text-center text-white mb-8 md:mb-10 flex items-center justify-center gap-3">
            <FaCertificate className="text-orange-400" aria-hidden="true" />
            Why Join Our GeM Training?
          </h4>
          
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 text-center">
            <div className="flex flex-col items-center">
              <div className="w-14 h-14 bg-white/10 text-orange-400 ring-1 ring-white/15 rounded-xl flex items-center justify-center mb-4">
                <FaVideo size={28} aria-hidden="true" title="Live Sessions" />
              </div>
              <strong className="block text-base md:text-lg text-white">Live Interactive</strong>
              <p className="text-sm text-slate-300 mt-1">Real-time doubt clearing sessions</p>
            </div>

            <div className="flex flex-col items-center">
              <div className="w-14 h-14 bg-white/10 text-orange-400 ring-1 ring-white/15 rounded-xl flex items-center justify-center mb-4">
                <FaHandsHelping size={28} aria-hidden="true" title="Expert Guidance" />
              </div>
              <strong className="block text-base md:text-lg text-white">Expert Trainers</strong>
              <p className="text-sm text-slate-300 mt-1">Professionals with practical GeM experience</p>
            </div>

            <div className="flex flex-col items-center">
              <div className="w-14 h-14 bg-white/10 text-orange-400 ring-1 ring-white/15 rounded-xl flex items-center justify-center mb-4">
                <FaCertificate size={28} aria-hidden="true" title="Certificate" />
              </div>
              <strong className="block text-base md:text-lg text-white">Certificate</strong>
              <p className="text-sm text-slate-300 mt-1">Participation certificate provided</p>
            </div>

            <div className="flex flex-col items-center">
              <div className="w-14 h-14 bg-white/10 text-orange-400 ring-1 ring-white/15 rounded-xl flex items-center justify-center mb-4">
                <FaClock size={28} aria-hidden="true" title="Flexible Duration" />
              </div>
              <strong className="block text-base md:text-lg text-white">Flexible Timing</strong>
              <p className="text-sm text-slate-300 mt-1">2 to 4 hour sessions with recordings</p>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}