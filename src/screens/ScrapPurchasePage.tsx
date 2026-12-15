import { useEffect, useState, type FormEvent } from 'react';
import {
  CheckCircle2,
  ClipboardCheck,
  IndianRupee,
  MapPin,
  MessageCircle,
  Phone,
  ShieldCheck,
  Truck,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { SafeImage } from '../components/SafeImage.tsx';
import { useSite } from '../context/SiteContext.tsx';
import { submitEnquiry } from '../lib/api.ts';
import { buildWhatsAppUrl } from '../lib/utils.ts';

const faqs = [
  {
    question: 'Who are the car scrap buyers in Delhi?',
    answer:
      'Car scrap buyers in Delhi evaluate old, damaged, accidental and non-running vehicles before arranging collection or a suitable handover. Rawal Motors can help owners request a scrap quotation and understand the available next steps.',
  },
  {
    question: 'How can I sell my old car for scrap in Delhi?',
    answer:
      'Submit the registration number, vehicle make and model, manufacturing year, condition and your contact details through the enquiry form. The team can then contact you to explain the evaluation and collection process.',
  },
  {
    question: 'How is the scrap value of my car calculated?',
    answer:
      'Value depends on vehicle weight, make and model, manufacturing year, condition, metal market movements and any reusable components identified during inspection. A final offer should only be confirmed after physical or documented evaluation.',
  },
  {
    question: 'Can I sell an accidental car for scrap?',
    answer:
      'Yes. Accidental and damaged vehicles can be considered for scrap purchase, subject to ownership documents and an evaluation of the vehicle and any reusable components.',
  },
  {
    question: 'Do you accept non-running vehicles?',
    answer:
      'Non-running vehicles may be considered for scrap evaluation. Collection may require towing or recovery arrangements, which should be confirmed during quotation.',
  },
  {
    question: 'What documents are required to scrap a car in Delhi?',
    answer:
      'Requirements can vary by the vehicle and the authorized facility. Common documents include proof of identity and ownership, the registration certificate, insurance and pollution documents if available, and a valid transfer or scrapping application. Confirm the exact checklist with the facility handling the transaction.',
  },
  {
    question: 'Can I request a car scrap quotation online?',
    answer:
      'Yes. Use the online enquiry form or contact Rawal Motors through WhatsApp or phone. Provide accurate vehicle details so the team can respond with the appropriate next step.',
  },
  {
    question: 'How does the car pickup process work?',
    answer:
      'After the initial enquiry and quotation discussion, pickup arrangements are confirmed according to vehicle condition and location. The owner should receive clear information about inspection, towing, payment and documentation before the vehicle is released.',
  },
  {
    question: 'Does the age of a vehicle affect its scrap value?',
    answer:
      'Age and manufacturing year can affect weight, usable components and regulatory considerations. The total estimate is not based on age alone and should follow a proper evaluation.',
  },
  {
    question: 'Can I sell a car without its original registration certificate?',
    answer:
      'You should not assume the vehicle can be transferred or scrapped without the original registration certificate. A replacement or relevant administrative procedure may be required. Ask the authorized facility or transport authority to confirm the process.',
  },
  {
    question: 'How is vehicle deregistration completed?',
    answer:
      'Deregistration generally requires the vehicle and ownership record to be processed through the applicable transport and scrapping authority. Keep copies of submitted forms and certificates and verify the status through official channels.',
  },
  {
    question: 'How can I contact Rawal Motors for a car scrap quotation?',
    answer:
      'Call 9813750000, send a WhatsApp message or submit the form on this page. You can also provide photos and the registration number to help the team review the enquiry.',
  },
];

const scrapImages = {
  suv: '/src/assets/images/scrap_luxury_suv_1796144081930.webp',
  sedan: '/src/assets/images/scrap_luxury_sedan_1796144080624.webp',
  luxurySedan: '/src/assets/images/car_sell_luxury_sedan_1796128743693.webp',
};

function getResponsiveImageSrcSet(src: string): string {
  const base = src.replace(/\.webp$/, '');
  return `${base}-480.webp 480w, ${base}-768.webp 768w, ${src} 1200w`;
}

export function ScrapPurchasePage() {
  const { settings, applySeoPage } = useSite();
  const [registrationNumber, setRegistrationNumber] = useState('');
  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('');
  const [carBrand, setCarBrand] = useState('');
  const [carModel, setCarModel] = useState('');
  const [carYear, setCarYear] = useState('');
  const [condition, setCondition] = useState('Non-running');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [done, setDone] = useState(false);

  useEffect(() => {
    applySeoPage(
      'scrap',
      'Car Scrap Buyers in Delhi | Sell Your Old Car – Rawal Motors',
      'Looking for reliable car scrap buyers in Delhi? Contact Rawal Motors to request a quotation for old, accidental and damaged cars. Get in touch today.'
    );
  }, [applySeoPage]);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setError(null);
    try {
      await submitEnquiry({
        type: 'scrap',
        customerName,
        phone,
        carBrand,
        carModel,
        carYear,
        productName: 'Car Scrap Enquiry',
        message: `Registration: ${registrationNumber || 'Not provided'}; Condition: ${condition}`,
      });
      setDone(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to submit the scrap enquiry.');
    } finally {
      setSubmitting(false);
    }
  };

  const phoneNumber = settings?.contactPhone || '9813750000';
  const phoneHref = `tel:+91${phoneNumber.replace(/\D/g, '').replace(/^91/, '')}`;
  const whatsappUrl = buildWhatsAppUrl(
    settings?.whatsappNumber || '919813750000',
    `Hi ${settings?.brandName || 'Rawal Motor'}, I want a scrap car quote. Registration: ${registrationNumber}, ${carBrand} ${carModel}, ${carYear}, ${condition}.`
  );

  return (
    <div className="bg-[#F4F5F7]">
      <nav aria-label="Breadcrumb" className="bg-white border-b border-black/5">
        <ol className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-11 flex items-center gap-2 text-xs text-[#64748B]">
          <li><Link to="/" className="hover:text-[#EA580C]">Home</Link></li>
          <li aria-hidden="true">/</li>
          <li aria-current="page" className="font-medium text-[#141619]">Car Scrap Buyers in Delhi</li>
        </ol>
      </nav>

      <section className="bg-[#F8F9FA]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-1.5 rounded-full border border-[#F3C7B8] bg-[#FFF1EC] px-3 py-1.5 text-[10px] font-bold tracking-[0.08em] text-[#C43D12]">
                <MapPin className="w-3.5 h-3.5" />
                DELHI'S CAR SCRAP BUYERS
              </div>
              <h1 className="mt-4 max-w-3xl text-3xl sm:text-[42px] sm:leading-[1.08] font-bold tracking-[-0.035em] text-[#141619] text-balance">
                Trusted Car Scrap Buyers in Delhi – Get the Best Value for Your Old Car
              </h1>
              <p className="mt-5 max-w-2xl text-sm sm:text-base leading-7 text-[#526174]">
                Rawal Motors helps vehicle owners in Delhi request quotations for old, accidental, damaged and non-running cars.
                Share accurate vehicle details for an evaluation based on condition, components and current market factors.
              </p>

              <div className="mt-6 max-w-xl rounded-2xl border border-black/7 bg-white p-5 shadow-[0_10px_30px_rgba(15,23,42,0.06)]">
                {done ? (
                  <div className="py-5 text-center">
                    <CheckCircle2 className="w-11 h-11 mx-auto text-[#16A34A]" />
                    <h2 className="mt-3 text-lg font-bold text-[#141619]">Your scrap enquiry has been submitted</h2>
                    <p className="mt-2 text-sm text-[#64748B]">Our team can contact you to discuss the next step.</p>
                    <a href={whatsappUrl} target="_blank" rel="noopener noreferrer"
                      className="mt-4 h-10 px-4 rounded-lg bg-[#16A34A] text-white text-sm font-semibold inline-flex items-center gap-2">
                      <MessageCircle className="w-4 h-4" /> Send Photos on WhatsApp
                    </a>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-3">
                    <h2 className="text-lg font-bold text-[#141619]">Get My Scrap Car Quote</h2>
                    {error && <p className="rounded-lg bg-red-50 border border-red-200 px-3 py-2 text-xs text-red-700">{error}</p>}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <label className="text-xs font-semibold text-[#475569]">
                        Vehicle Registration Number *
                        <input required value={registrationNumber} onChange={(e) => setRegistrationNumber(e.target.value)}
                          placeholder="DL 3C XX 1234"
                          className="mt-1.5 h-11 w-full rounded-xl border border-black/8 bg-[#F8F9FA] px-3 text-sm text-[#141619] outline-none focus:ring-2 focus:ring-[#EA580C]/30" />
                      </label>
                      <label className="text-xs font-semibold text-[#475569]">
                        Customer Name *
                        <input required value={customerName} onChange={(e) => setCustomerName(e.target.value)}
                          placeholder="Full name"
                          className="mt-1.5 h-11 w-full rounded-xl border border-black/8 bg-[#F8F9FA] px-3 text-sm text-[#141619] outline-none focus:ring-2 focus:ring-[#EA580C]/30" />
                      </label>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      <label className="text-xs font-semibold text-[#475569]">
                        Car Brand *
                        <input required value={carBrand} onChange={(e) => setCarBrand(e.target.value)}
                          placeholder="Maruti Suzuki"
                          className="mt-1.5 h-11 w-full rounded-xl border border-black/8 bg-[#F8F9FA] px-3 text-sm text-[#141619] outline-none focus:ring-2 focus:ring-[#EA580C]/30" />
                      </label>
                      <label className="text-xs font-semibold text-[#475569]">
                        Car Model *
                        <input required value={carModel} onChange={(e) => setCarModel(e.target.value)}
                          placeholder="Swift"
                          className="mt-1.5 h-11 w-full rounded-xl border border-black/8 bg-[#F8F9FA] px-3 text-sm text-[#141619] outline-none focus:ring-2 focus:ring-[#EA580C]/30" />
                      </label>
                      <label className="text-xs font-semibold text-[#475569]">
                        Manufacturing Year *
                        <input required value={carYear} onChange={(e) => setCarYear(e.target.value)}
                          placeholder="2018"
                          inputMode="numeric"
                          className="mt-1.5 h-11 w-full rounded-xl border border-black/8 bg-[#F8F9FA] px-3 text-sm text-[#141619] outline-none focus:ring-2 focus:ring-[#EA580C]/30" />
                      </label>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <label className="text-xs font-semibold text-[#475569]">
                        Vehicle Condition *
                        <select value={condition} onChange={(e) => setCondition(e.target.value)}
                          className="mt-1.5 h-11 w-full rounded-xl border border-black/8 bg-[#F8F9FA] px-3 text-sm text-[#141619] outline-none focus:ring-2 focus:ring-[#EA580C]/30">
                          <option>Non-running</option>
                          <option>Accidental</option>
                          <option>Scrap</option>
                          <option>End of Life</option>
                        </select>
                      </label>
                      <label className="text-xs font-semibold text-[#475569]">
                        Phone Number *
                        <input required value={phone} onChange={(e) => setPhone(e.target.value)}
                          placeholder="+91 98765 43210"
                          inputMode="tel"
                          className="mt-1.5 h-11 w-full rounded-xl border border-black/8 bg-[#F8F9FA] px-3 text-sm text-[#141619] outline-none focus:ring-2 focus:ring-[#EA580C]/30" />
                      </label>
                    </div>
                    <button type="submit" disabled={submitting}
                      className="h-11 w-full rounded-xl bg-[#EA580C] hover:bg-[#C84D0A] disabled:opacity-60 text-white text-sm font-bold shadow-sm">
                      {submitting ? 'Submitting...' : 'Get My Scrap Car Quote'}
                    </button>
                  </form>
                )}
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="relative">
                <SafeImage
                  src={scrapImages.suv}
                  srcSet={getResponsiveImageSrcSet(scrapImages.suv)}
                  sizes="(max-width: 639px) calc(100vw - 32px), (max-width: 1023px) calc(100vw - 48px), (max-width: 1152px) calc(41.6667vw - 45px), 435px"
                  alt="Old vehicle prepared for professional scrap collection in Delhi"
                  width={1200}
                  height={896}
                  className="h-[390px] w-full rounded-3xl object-cover"
                />
                <div className="absolute bottom-4 left-4 right-4 rounded-2xl bg-white/95 px-4 py-3 shadow-xl flex items-center gap-3">
                  <span className="w-9 h-9 rounded-full bg-[#FFF1EC] flex items-center justify-center">
                    <Truck className="w-5 h-5 text-[#EA580C]" />
                  </span>
                  <div>
                    <p className="text-xs font-bold text-[#141619]">Vehicle Inspection and Collection</p>
                    <p className="text-[11px] text-[#64748B] mt-0.5">Clear confirmation of evaluation and pickup arrangements</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div>
        <section className="bg-white py-12">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#141619]">Estimated Car Scrap Value in Delhi</h2>
            <p className="mt-3 max-w-3xl text-sm leading-7 text-[#64748B]">
              Scrap value is not a fixed quote. Vehicle weight, model, manufacturing year, condition, metal value and reusable components all influence an estimate.
              A final value requires a documented enquiry and suitable evaluation; Rawal Motors does not publish a fabricated live price.
            </p>
            <div className="mt-7 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                ['Small Cars & Hatchbacks', 'Older hatchbacks may contain reusable parts, while final value depends on weight and condition.', scrapImages.sedan],
                ['Sedans & Mid-Size Cars', 'Sedan valuation considers body panels, usable assemblies and the completeness of the vehicle.', scrapImages.luxurySedan],
                ['SUVs & MUVs', 'Vehicle size and weight can influence scrap metal quantity, along with component condition.', scrapImages.suv],
                ['Luxury & Accidental Cars', 'Damaged luxury vehicles may have valuable reusable components in addition to recycled material.', scrapImages.luxurySedan],
              ].map(([title, copy, image]) => (
                <article key={title} className="overflow-hidden rounded-2xl border border-black/7 bg-[#F8F9FA]">
                  <SafeImage
                    src={image}
                    srcSet={getResponsiveImageSrcSet(image)}
                    sizes="(max-width: 639px) calc(100vw - 32px), (max-width: 1023px) calc((100vw - 64px) / 2), (max-width: 1152px) calc(25vw - 28px), 260px"
                    width={1200}
                    height={896}
                    alt={`${title} scrap valuation enquiry`}
                    className="h-36 w-full object-cover"
                  />
                  <div className="p-4">
                    <h3 className="text-sm font-bold text-[#141619]">{title}</h3>
                    <p className="mt-2 text-xs leading-5 text-[#64748B]">{copy}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="py-12">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#141619]">How to Sell Your Old Car for Scrap in Delhi</h2>
            <div className="mt-7 grid grid-cols-1 md:grid-cols-3 gap-5">
              {[
                ['Step 1: Submit Your Car Details', 'Share the registration number, make, model, manufacturing year, condition and phone number. Photos can help explain damage or missing parts.', ClipboardCheck],
                ['Step 2: Vehicle Inspection and Pickup', 'The team discusses the evaluation and verifies vehicle details. Where pickup is available, collection and towing arrangements are confirmed before release.', Truck],
                ['Step 3: Payment and Documentation', 'Agreed payment terms, identity checks and handover documents should be clear before the vehicle is collected. Keep proof of all completed forms.', IndianRupee],
              ].map(([title, copy, Icon]) => (
                <article key={String(title)} className="rounded-2xl border border-black/7 bg-white p-5">
                  <span className="w-11 h-11 rounded-xl bg-[#FFF1EC] flex items-center justify-center">
                    <Icon className="w-5 h-5 text-[#EA580C]" />
                  </span>
                  <h3 className="mt-4 text-base font-bold text-[#141619]">{String(title)}</h3>
                  <p className="mt-2 text-sm leading-6 text-[#64748B]">{String(copy)}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-white py-12">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              <div className="lg:col-span-5">
                <h2 className="text-2xl sm:text-3xl font-bold text-[#141619]">Why Choose Rawal Motors?</h2>
                <p className="mt-4 text-sm leading-7 text-[#64748B]">
                  Owners can use one simple enquiry for old and damaged vehicle evaluation. Rawal Motors aims to explain the assessment,
                  possible pickup arrangements and required documentation before a handover is confirmed.
                </p>
              </div>
              <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-3">
                {[
                  ['Easy Enquiry', 'Submit vehicle details without an in-person first visit.'],
                  ['Clear Evaluation', 'Ask which factors influence the valuation and whether inspection is needed.'],
                  ['Pickup Discussion', 'Collection options are confirmed based on location and vehicle condition.'],
                  ['Documentation Guidance', 'Receive guidance on the records and forms relevant to your handover.'],
                  ['Customer Support', 'Speak by call or WhatsApp and keep a clear record of the enquiry.'],
                  ['Old and Damaged Cars', 'Enquiries are considered for running, accidental, non-running and end-of-life vehicles.'],
                ].map(([title, copy]) => (
                  <div key={title} className="rounded-xl border border-black/6 p-4">
                    <h3 className="text-sm font-bold text-[#141619]">{title}</h3>
                    <p className="mt-1.5 text-xs leading-5 text-[#64748B]">{copy}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="py-12">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#141619]">Types of Cars We Buy</h2>
            <p className="mt-3 text-sm leading-7 text-[#64748B]">
              Requests for the following vehicle categories can be assessed based on ownership, condition and documentation.
            </p>
            <div className="mt-7 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {[
                ['Old Cars', 'Vehicles that are no longer economical to use or repair can be considered for scrap evaluation.'],
                ['Accidental Cars', 'Damaged vehicles may contain reusable components as well as recyclable material.'],
                ['Damaged Cars', 'Flood, fire or collision damage should be described clearly during the quotation request.'],
                ['Non-Running Cars', 'Engine or gearbox failure may make a vehicle suitable for towing and scrap assessment.'],
                ['End-of-Life Vehicles', 'End-of-life status should be reviewed alongside applicable Delhi and RTO requirements.'],
                ['Luxury Cars', 'Luxury make, model and reusable assemblies may affect component and vehicle evaluation.'],
              ].map(([title, copy]) => (
                <article key={title} className="rounded-2xl bg-white border border-black/7 p-5">
                  <h3 className="text-base font-bold text-[#141619]">{title}</h3>
                  <p className="mt-2 text-sm leading-6 text-[#64748B]">{copy}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-white py-12">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#141619]">Delhi Vehicle Scrapping and RTO Documentation Guide</h2>
            <div className="mt-5 grid grid-cols-1 lg:grid-cols-[1.4fr_1fr] gap-8">
              <div className="space-y-4 text-sm leading-7 text-[#64748B]">
                <p>
                  Scrapping a vehicle in Delhi requires the owner to follow the applicable registration, deregistration and scrapping process.
                  The owner should verify the registration status and confirm which documents are accepted by the authorized scrapping facility or RTO.
                </p>
                <p>
                  An eligible vehicle owner should generally have proof of identity, ownership and the registration certificate.
                  Insurance and pollution records may also assist with verification. The exact checklist should be confirmed from current official government guidance,
                  because rules and facility requirements can change.
                </p>
                <p>
                  The vehicle should be handed only after payment and handover terms are understood. Keep copies of the application,
                  acknowledgements and certificates issued through the process. If deregistration or Certificate of Deposit status is unclear,
                  verify it through the relevant transport authority or authorized facility.
                </p>
              </div>
              <aside className="rounded-2xl border border-[#F3C7B8] bg-[#FFF8F5] p-5">
                <ShieldCheck className="w-6 h-6 text-[#EA580C]" />
                <h3 className="mt-3 text-base font-bold text-[#141619]">Verify authorization before handover</h3>
                <p className="mt-2 text-sm leading-6 text-[#64748B]">
                  Rawal Motors is not represented here as a registered RVSF or RTO authority unless separately verified.
                  Customers should confirm the handling facility and obtain official documents for the deregistration process.
                </p>
              </aside>
            </div>
          </div>
        </section>

        <section className="py-12">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#141619]">Car Scrap Buyers Serving Different Areas of Delhi</h2>
            <p className="mt-3 text-sm leading-7 text-[#64705B]">
              These are areas for which Delhi vehicle owners may submit an enquiry. Availability of inspection or collection must be confirmed for the exact locality.
            </p>
            <p className="mt-3 text-sm leading-7 text-[#64748B]">
              Outside Delhi, see our{' '}
              <Link to="/car-scrap-buyers-in-gurugram/" className="font-semibold text-[#C2410C] hover:underline">Gurugram car scrap enquiries</Link>
              {' '}or contact our{' '}
              <Link to="/scrap-car-buyers-near-me/" className="font-semibold text-[#C2410C] hover:underline">scrap car buyers near you</Link>
              {' '}to check availability. For collision damage, see{' '}
              <Link to="/accident-car-scrap-buyers/" className="font-semibold text-[#C2410C] hover:underline">accident car scrap buyers</Link>.
            </p>
            <ul className="mt-6 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
              {['Rohini','Dwarka','Janakpuri','Pitampura','Paschim Vihar','Uttam Nagar','Karol Bagh','Lajpat Nagar','Saket','Vasant Kunj','Shahdara','Mayur Vihar'].map((area) => (
                <li key={area} className="rounded-xl border border-black/7 bg-white px-4 py-3 text-sm font-semibold text-[#475569] flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-[#EA580C]" /> {area}
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="bg-white py-12">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#141619]">Our Car Scrap Process</h2>
            <div className="mt-7 grid grid-cols-1 md:grid-cols-4 gap-3">
              {[
                ['1', 'Enquiry', 'Owner submits registration and vehicle details.'],
                ['2', 'Evaluation', 'Make, model, condition and documents are reviewed.'],
                ['3', 'Collection', 'Inspection and vehicle pickup are arranged if confirmed.'],
                ['4', 'Handover', 'Payment and documentation steps are completed transparently.'],
              ].map(([number, title, copy]) => (
                <article key={title} className="rounded-2xl border border-black/7 p-5">
                  <span className="w-8 h-8 rounded-full bg-[#EA580C] text-white text-sm font-bold flex items-center justify-center">{number}</span>
                  <h3 className="mt-4 font-bold text-[#141619]">{title}</h3>
                  <p className="mt-2 text-xs leading-5 text-[#64705B]">{copy}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="py-12">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#141619]">Frequently Asked Questions</h2>
            <div className="mt-7 grid grid-cols-1 md:grid-cols-2 gap-3">
              {faqs.map((faq) => (
                <details key={faq.question} className="group rounded-2xl border border-black/7 bg-white px-5 py-4">
                  <summary className="cursor-pointer list-none text-sm font-bold text-[#141619] flex items-center justify-between gap-3">
                    {faq.question}
                    <span className="text-[#EA580C] text-xl leading-none group-open:rotate-45 transition-transform">+</span>
                  </summary>
                  <p className="mt-3 text-sm leading-6 text-[#64748B]">{faq.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className="pb-12">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="rounded-3xl bg-[#141619] px-6 py-9 sm:px-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
              <div>
                <h2 className="text-2xl sm:text-3xl font-bold text-white">Looking for Reliable Car Scrap Buyers in Delhi?</h2>
                <p className="mt-3 max-w-2xl text-sm leading-6 text-[#CBD5E1]">
                  Request a scrap car quotation and discuss vehicle condition, evaluation and collection with Rawal Motors.
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <Link to="/scrap-sell/" className="h-11 px-4 rounded-xl bg-[#EA580C] text-white text-sm font-bold inline-flex items-center">
                  Get Scrap Car Quote
                </Link>
                <a href={phoneHref} className="h-11 px-4 rounded-xl border border-white/20 text-white text-sm font-semibold inline-flex items-center gap-2">
                  <Phone className="w-4 h-4" /> Call Rawal Motors
                </a>
                <a href={whatsappUrl} target="_blank" rel="noopener noreferrer"
                  className="h-11 px-4 rounded-xl bg-[#16A34A] text-white text-sm font-semibold inline-flex items-center gap-2">
                  <MessageCircle className="w-4 h-4" /> Chat on WhatsApp
                </a>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
