// src/components/Sections/BenefitsSection.jsx

export default function BenefitsSection() {
  return (
    <section
      id="benefits"
      className="py-2 md:py-4"
    >
      <div className="w-full">

        {/* Heading */}
        <div className="text-center mb-10 md:mb-14">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-navy-900 tracking-tight max-w-4xl mx-auto">
            Learn More About GeM Seller Registration in India
          </h2>
          <span className="mx-auto mt-4 block h-1 w-16 rounded-full bg-orange-500"></span>
        </div>

        <div className="grid md:grid-cols-2 items-start gap-4 lg:gap-6">

          {/* LEFT COLUMN */}
          <div className="space-y-4">
            {[
              {
                title: "What is GeM (Government e-Marketplace)?",
                content: (
                  <>
                    <p>
                      GeM is the Government of India's online marketplace through which government 
                      departments, PSUs and institutions buy goods and services. Sellers can register, 
                      list their products / services and sell directly to government buyers.
                    </p>
                  </>
                ),
              },
              {
                title: "Who can register as a seller on GeM?",
                content: (
                  <>
                    <p>Registration is open to a wide range of sellers, including:</p>
                    <ul className="list-disc pl-6 mt-3 space-y-1.5 marker:text-orange-500">
                      <li>Manufacturers and OEMs</li>
                      <li>Traders, resellers, dealers and distributors</li>
                      <li>Service providers and contractors</li>
                      <li>MSMEs, startups and women entrepreneurs</li>
                      <li>Proprietorships, firms, LLPs and companies</li>
                    </ul>
                  </>
                ),
              },
              {
                title: "What are the benefits of selling on GeM?",
                content: (
                  <>
                    <p>Selling on GeM can help your business with:</p>
                    <ul className="list-disc pl-6 mt-3 space-y-1.5 marker:text-orange-500">
                      <li>Direct access to central and state government buyers</li>
                      <li>A transparent and paperless purchase process</li>
                      <li>Opportunity to participate in bids and reverse auctions</li>
                      <li>Nationwide visibility without a physical office visit</li>
                      <li>Support schemes and benefits for MSEs and startups, as per GeM policy</li>
                    </ul>
                  </>
                ),
              },
              {
                title: "What are the types of sellers on GeM?",
                content: (
                  <>
                    <p>GeM seller registration is generally done under one of these categories:</p>
                    <ul className="list-disc pl-6 mt-3 space-y-1.5 marker:text-orange-500">
                      <li><strong>OEM</strong> – Original Equipment Manufacturer of the product</li>
                      <li><strong>Reseller</strong> – Authorised dealer / distributor / trader</li>
                      <li><strong>Service Provider</strong> – Businesses offering services to government buyers</li>
                    </ul>
                  </>
                ),
              },
              {
                title: "What documents are required for GeM registration?",
                content: (
                  <>
                    <p>Commonly required documents include:</p>
                    <ul className="list-disc pl-6 mt-3 space-y-1.5 marker:text-orange-500">
                      <li>PAN Card of the seller / business</li>
                      <li>Aadhaar of the authorised person (mobile linked)</li>
                      <li>GST certificate, where applicable</li>
                      <li>Business address proof and bank account details</li>
                      <li>Udyam registration (optional, for MSE benefits)</li>
                    </ul>
                  </>
                ),
              },
            ].map((item, index) => (
              <details
                key={index}
                className="group bg-white rounded-xl border border-slate-200 shadow-sm transition-all duration-300 hover:border-navy-200 hover:shadow-md open:border-navy-200 open:shadow-md"
              >
                <summary className="flex items-center justify-between gap-4 px-5 py-4 md:px-6 list-none cursor-pointer rounded-xl group-open:rounded-b-none font-semibold text-[15px] md:text-base text-navy-900 transition-colors group-open:bg-navy-50">
                  {item.title}
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-slate-100 text-xl leading-none text-navy-700 transition-all duration-300 group-open:rotate-45 group-open:bg-orange-600 group-open:text-white">
                    +
                  </span>
                </summary>

                <div className="border-t border-slate-100 px-5 md:px-6 pb-5 pt-4 text-sm md:text-[15px] leading-relaxed text-slate-600">
                  {item.content}
                </div>
              </details>
            ))}
          </div>

          {/* RIGHT COLUMN */}
          <div className="space-y-4">
            {[
              {
                title: "Is GeM registration mandatory for sellers?",
                content:
                  "No, it is not compulsory to register as a seller. However, if you want to sell to government buyers through the GeM marketplace, you need to be a registered seller on GeM.",
              },
              {
                title: "How are orders and bids received on GeM?",
                content:
                  "Government buyers can purchase through direct orders, bids and reverse auctions. Registered sellers with approved catalogues can receive orders or participate in bids based on the buyer's requirement.",
              },
              {
                title: "How long does GeM registration take?",
                content:
                  "Usually, once the application is submitted with correct documents and verification is completed, the registration process takes a few working days. The exact time depends on verification and approvals on the GeM side.",
              },
              {
                title: "Do MSMEs and startups get any special benefits?",
                content:
                  "GeM offers certain facilities and relaxations for MSEs and startups, subject to valid Udyam registration / recognition and GeM's prevailing policy. Please check the latest rules on the official GeM portal.",
              },
              {
                title: "Do I need to update my GeM profile later?",
                content:
                  "Yes. You should keep your seller profile, bank details, address, GST and catalogue information updated so that your account remains active and your orders and payments are not affected.",
              },
            ].map((item, index) => (
              <details
                key={index}
                className="group bg-white rounded-xl border border-slate-200 shadow-sm transition-all duration-300 hover:border-navy-200 hover:shadow-md open:border-navy-200 open:shadow-md"
              >
                <summary className="flex items-center justify-between gap-4 px-5 py-4 md:px-6 list-none cursor-pointer rounded-xl group-open:rounded-b-none font-semibold text-[15px] md:text-base text-navy-900 transition-colors group-open:bg-navy-50">
                  {item.title}
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-slate-100 text-xl leading-none text-navy-700 transition-all duration-300 group-open:rotate-45 group-open:bg-orange-600 group-open:text-white">
                    +
                  </span>
                </summary>

                <div className="border-t border-slate-100 px-5 md:px-6 pb-5 pt-4 text-sm md:text-[15px] leading-relaxed text-slate-600">
                  {item.content}
                </div>
              </details>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}