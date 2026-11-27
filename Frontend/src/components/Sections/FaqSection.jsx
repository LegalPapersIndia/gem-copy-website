// src/components/Sections/FaqSection.jsx

export default function FaqSection() {
  return (
    <section
      id="faq"
      className="py-2 md:py-4"
    >
      <div className="w-full">
        
        {/* Heading */}
        <div className="text-center mb-10 md:mb-14">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-navy-900 tracking-tight max-w-4xl mx-auto">
            GeM Registration – Frequently Asked Questions
          </h2>
          <span className="mx-auto mt-4 block h-1 w-16 rounded-full bg-orange-500"></span>
        </div>

        <div className="grid md:grid-cols-2 items-start gap-4 lg:gap-6">
          
          {/* LEFT COLUMN */}
          <div className="space-y-4">
            {[
              {
                title: "What is GeM?",
                content:
                  "GeM (Government e-Marketplace) is an online platform of the Government of India used by government departments, PSUs and institutions to buy goods and services from registered sellers.",
              },
              {
                title: "Who can register as a seller on GeM?",
                content:
                  "Manufacturers, OEMs, traders, resellers, service providers, MSMEs, startups and other eligible businesses can register as sellers, subject to GeM's eligibility rules and document verification.",
              },
              {
                title: "What are the different seller categories?",
                content: (
                  <>
                    <p>Sellers are generally registered under these categories:</p>
                    <ul className="list-disc pl-6 mt-2 space-y-1 marker:text-orange-500">
                      <li><b>OEM</b> – Manufacturer of the product</li>
                      <li><b>Reseller</b> – Authorised dealer / distributor / trader</li>
                      <li><b>Service Provider</b> – Provides services to government buyers</li>
                    </ul>
                  </>
                ),
              },
              {
                title: "Is this the official GeM website?",
                content:
                  "No. This is a private consultancy portal that assists businesses with GeM seller registration and related compliance. We are not affiliated with GeM or the Government of India. The official GeM portal is gem.gov.in.",
              },
              {
                title: "Does GeM charge a registration fee?",
                content:
                  "As per GeM's policy, seller registration on the official portal does not carry a registration fee. Other charges, if any, such as transaction charges, are as notified by GeM from time to time. The fee on this portal is our consultancy fee for assistance, and it is separate.",
              },
              {
                title: "How long does it take to get registered?",
                content:
                  "Once the application is submitted with correct documents, registration usually takes a few working days, subject to verification and approvals on the GeM side.",
              },
            ].map((faq, i) => (
              <details
                key={i}
                className="group bg-white rounded-xl border border-slate-200 shadow-sm transition-all duration-300 hover:border-navy-200 hover:shadow-md open:border-navy-200 open:shadow-md"
              >
                <summary className="flex items-center justify-between gap-4 px-5 py-4 md:px-6 list-none cursor-pointer rounded-xl group-open:rounded-b-none font-semibold text-[15px] md:text-base text-navy-900 transition-colors group-open:bg-navy-50">
                  {faq.title}
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-slate-100 text-xl leading-none text-navy-700 transition-all duration-300 group-open:rotate-45 group-open:bg-orange-600 group-open:text-white">
                    +
                  </span>
                </summary>

                <div className="border-t border-slate-100 px-5 md:px-6 pb-5 pt-4 text-sm md:text-[15px] leading-relaxed text-slate-600">
                  {faq.content}
                </div>
              </details>
            ))}
          </div>

          {/* RIGHT COLUMN */}
          <div className="space-y-4">
            {[
              {
                title: "What documents are required for GeM registration?",
                content: (
                  <>
                    <p>Commonly required documents include:</p>
                    <ul className="list-disc pl-6 mt-2 space-y-1 marker:text-orange-500">
                      <li>PAN Card of the seller / business</li>
                      <li>Aadhaar of the authorised person (mobile linked)</li>
                      <li>GST certificate, where applicable</li>
                      <li>Business address proof</li>
                      <li>Bank account details &amp; cancelled cheque</li>
                      <li>Udyam registration (optional, for MSE benefits)</li>
                    </ul>
                  </>
                ),
              },
              {
                title: "Is GST registration compulsory for GeM sellers?",
                content:
                  "GST details are generally required for sellers who are liable to be registered under GST. Certain sellers may be exempt as per rules. Our team will guide you based on your business type.",
              },
              {
                title: "Do I need a Digital Signature Certificate (DSC)?",
                content:
                  "A DSC may be required for certain activities such as bid participation or signing contracts, depending on GeM's current process. Our team can guide you on whether you need one.",
              },
              {
                title: "Can MSMEs and startups get special benefits on GeM?",
                content:
                  "GeM provides certain facilities for MSEs and startups, subject to valid Udyam registration / recognition and GeM's prevailing policy. Please check the latest rules on the official GeM portal.",
              },
              {
                title: "Can I update my GeM seller profile later?",
                content:
                  "Yes. You can update details such as address, bank account, GST and catalogue information. You can choose the Profile Update option in our form if you need assistance with changes.",
              },
              {
                title: "Can I deactivate my GeM seller account?",
                content:
                  "Yes. If you no longer wish to sell on GeM, you can request deactivation as per GeM's process. Our team can assist you; please select the Deactivation option in the application form.",
              },
            ].map((faq, i) => (
              <details
                key={i}
                className="group bg-white rounded-xl border border-slate-200 shadow-sm transition-all duration-300 hover:border-navy-200 hover:shadow-md open:border-navy-200 open:shadow-md"
              >
                <summary className="flex items-center justify-between gap-4 px-5 py-4 md:px-6 list-none cursor-pointer rounded-xl group-open:rounded-b-none font-semibold text-[15px] md:text-base text-navy-900 transition-colors group-open:bg-navy-50">
                  {faq.title}
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-slate-100 text-xl leading-none text-navy-700 transition-all duration-300 group-open:rotate-45 group-open:bg-orange-600 group-open:text-white">
                    +
                  </span>
                </summary>

                <div className="border-t border-slate-100 px-5 md:px-6 pb-5 pt-4 text-sm md:text-[15px] leading-relaxed text-slate-600">
                  {faq.content}
                </div>
              </details>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}