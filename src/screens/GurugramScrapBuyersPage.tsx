import { useEffect, useState, type FormEvent } from 'react';
import {
  CheckCircle2,
  ClipboardCheck,
  FileCheck2,
  MapPin,
  MessageCircle,
  Phone,
  ShieldCheck,
  Truck,
  Wrench,
  CarFront,
  CircleHelp,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { SafeImage } from '../components/SafeImage.tsx';
import { useSite } from '../context/SiteContext.tsx';
import { submitEnquiry } from '../lib/api.ts';
import { buildWhatsAppUrl } from '../lib/utils.ts';
import { GURUGRAM_SCRAP_FAQS } from '../lib/gurugramScrapFaq.ts';

const serviceAreas = [
  'DLF Phase 1',
  'DLF Phase 2',
  'DLF Phase 3',
  'DLF Phase 4',
  'Sector 14',
  'Sector 17',
  'Sector 18',
  'Sector 29',
  'Sector 31',
  'Sector 37',
  'Udyog Vihar',
  'Palam Vihar',
  'Sohna Road',
  'Golf Course Road',
  'Golf Course Extension Road',
  'IMT Manesar',
];

const carTypes = [
  {
    title: 'Old Cars',
    detail: 'Enquire about older cars that are no longer practical to keep or repair.',
    Icon: CarFront,
  },
  {
    title: 'Accident Cars',
    detail: 'Share the extent of collision damage and the vehicle’s present condition.',
    Icon: ShieldCheck,
  },
  {
    title: 'Damaged Cars',
    detail: 'Cars with mechanical, body or other damage can be considered for evaluation.',
    Icon: Wrench,
  },
  {
    title: 'Luxury Cars',
    detail: 'Luxury make, model, condition and reusable components inform the review.',
    Icon: FileCheck2,
  },
  {
    title: 'Non-Running Cars',
    detail: 'Tell us why the car does not run and where it is currently located.',
    Icon: Truck,
  },
  {
    title: 'Unwanted Vehicles',
    detail: 'Discuss a vehicle you no longer need and the available handover options.',
    Icon: ClipboardCheck,
  },
];

const reasons = [
  ['Professional assistance', 'Get a clear point of contact to discuss your vehicle and the next steps.'],
  ['Convenient enquiry', 'Start with the vehicle details you have; you can ask what else is needed.'],
  ['Vehicle evaluation', 'Discuss condition, completeness and factors that may affect the valuation.'],
  ['Transparent communication', 'Clarify the offer, inspection and handover arrangements before proceeding.'],
  ['Customer support', 'Reach the team by phone, WhatsApp or the enquiry form on this page.'],
  ['Hassle-free coordination', 'Confirm location, vehicle access and collection arrangements in advance.'],
];

const processSteps = [
  ['1', 'Share vehicle details', 'Send the make, model, year, registration details, location and condition.'],
  ['2', 'Connect with our team', 'A team member can follow up to understand your enquiry and answer questions.'],
  ['3', 'Discuss condition and value', 'Review the vehicle information and clarify whether further evaluation is needed.'],
  ['4', 'Coordinate next steps', 'Agree on any inspection, collection, documentation and handover arrangements.'],
];

export function GurugramScrapBuyersPage() {
  const { settings, applySeoPage } = useSite();
  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('');
  const [carBrand, setCarBrand] = useState('');
  const [carModel, setCarModel] = useState('');
  const [carYear, setCarYear] = useState('');
  const [registrationNumber, setRegistrationNumber] = useState('');
  const [condition, setCondition] = useState('Old / unwanted');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    applySeoPage(
      'scrap',
      'Car Scrap Buyers in Gurugram | Sell Old & Damaged Cars – Rawal Motors',
      'Looking for car scrap buyers in Gurugram? Contact Rawal Motors to sell old, damaged, accident and unwanted cars. Enquire today for vehicle evaluation.'
    );
    const keywords = document.querySelector<HTMLMetaElement>('meta[name="keywords"]');
    if (keywords) {
      keywords.content =
        'Car Scrap Buyers in Gurugram, Car Scrap Buyers in Gurgaon, Car Scrap Dealers in Gurugram, Old Car Scrap Buyers in Gurgaon, Sell Old Car for Scrap in Gurgaon, Luxury Car Scrap Buyers in Gurgaon, Accident Car Scrap Buyers in Gurgaon, Damaged Car Buyers in Gurugram, Scrap Car Buyers Near Me Gurgaon, Car Scrapping Services in Gurugram, Vehicle Scrap Dealers in Gurgaon';
    }
  }, [applySeoPage]);

  const phoneNumber = settings?.contactPhone || '9813750000';
  const phoneHref = `tel:+91${phoneNumber.replace(/\D/g, '').replace(/^91/, '')}`;
  const whatsappUrl = buildWhatsAppUrl(
    settings?.whatsappNumber || '919813750000',
    `Hi ${settings?.brandName || 'Rawal Motors'}, I would like a scrap car valuation in Gurugram. Vehicle: ${carBrand} ${carModel}, ${carYear}. Condition: ${condition}.`
  );

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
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
        productName: 'Gurugram Car Scrap Enquiry',
        message: `Location: Gurugram; Registration: ${registrationNumber || 'Not provided'}; Condition: ${condition}`,
      });
      setSubmitted(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to submit the scrap enquiry.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="bg-[#F4F5F7]">
      <nav aria-label="Breadcrumb" className="border-b border-black/5 bg-white">
        <ol className="mx-auto flex h-11 max-w-6xl items-center gap-2 px-4 text-xs text-[#64748B] sm:px-6 lg:px-8">
          <li><Link to="/" className="hover:text-[#EA580C]">Home</Link></li>
          <li aria-hidden="true">/</li>
          <li aria-current="page" className="font-medium text-[#141619]">Car Scrap Buyers in Gurugram</li>
        </ol>
      </nav>

      <section className="bg-[#F8F9FA]">
        <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-1.5 rounded-full border border-[#F3C7B8] bg-[#FFF1EC] px-3 py-1.5 text-[10px] font-bold tracking-[0.08em] text-[#C43D12]">
                <MapPin className="h-3.5 w-3.5" />
                GURUGRAM CAR SCRAP ENQUIRIES
              </div>
              <h1 className="mt-4 max-w-3xl text-balance text-3xl font-bold tracking-[-0.035em] text-[#141619] sm:text-[42px] sm:leading-[1.08]">
                Car Scrap Buyers in Gurugram – Sell Your Old, Damaged &amp; Accident Car
              </h1>
              <p className="mt-5 max-w-2xl text-sm leading-7 text-[#526174] sm:text-base">
                Have an old car taking up space, a vehicle that no longer runs, or one damaged in an accident?
                Rawal Motors helps Gurugram owners enquire about a vehicle evaluation and discuss suitable next
                steps. Share the car’s details for a considered conversation about its condition, value and
                handover requirements.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <a href="#quote" className="inline-flex h-11 items-center rounded-xl bg-[#EA580C] px-4 text-sm font-bold text-white hover:bg-[#C84D0A]">
                  Get a Scrap Car Quote
                </a>
                <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="inline-flex h-11 items-center gap-2 rounded-xl bg-[#16A34A] px-4 text-sm font-semibold text-white hover:bg-[#15803D]">
                  <MessageCircle className="h-4 w-4" /> WhatsApp Enquiry
                </a>
                <a href={phoneHref} className="inline-flex h-11 items-center gap-2 rounded-xl border border-black/10 bg-white px-4 text-sm font-semibold text-[#141619] hover:bg-[#F4F5F7]">
                  <Phone className="h-4 w-4 text-[#EA580C]" /> Call Now
                </a>
              </div>
              <p className="mt-4 text-xs leading-5 text-[#64748B]">
                Looking for car scrap buyers in Gurgaon? Enquiries are reviewed based on the vehicle and its location.
              </p>
            </div>
            <div className="lg:col-span-5">
              <div className="relative">
                <SafeImage
                  src="/src/assets/images/scrap_luxury_suv_1796144081930.webp"
                  alt="Luxury SUV shown for a car scrap evaluation enquiry"
                  eager
                  priority
                  className="h-[320px] w-full rounded-3xl object-cover sm:h-[390px]"
                />
                <div className="absolute bottom-4 left-4 right-4 flex items-center gap-3 rounded-2xl bg-white/95 px-4 py-3 shadow-xl">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#FFF1EC]">
                    <Truck className="h-5 w-5 text-[#EA580C]" />
                  </span>
                  <div>
                    <p className="text-xs font-bold text-[#141619]">Vehicle Evaluation &amp; Handover</p>
                    <p className="mt-0.5 text-[11px] text-[#64748B]">Discuss the vehicle, location and next steps with our team</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <main>
        <section className="bg-white py-12">
          <div className="mx-auto grid max-w-6xl gap-8 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
            <div className="lg:col-span-7">
              <h2 className="text-2xl font-bold tracking-tight text-[#141619] sm:text-3xl">About Our Car Scrap Buying Services</h2>
              <div className="mt-4 space-y-4 text-sm leading-7 text-[#64748B]">
                <p>
                  Rawal Motors considers enquiries for used and unwanted vehicles, older cars, accident-damaged
                  cars and vehicles that are no longer running. Owners can also contact us about luxury cars
                  they are considering for scrap. Each enquiry starts with the information available about the
                  car; condition, completeness and ownership records help determine what evaluation is appropriate.
                </p>
                <p>
                  Gurugram owners looking for car scrapping services can start by sharing the vehicle details
                  and asking about an evaluation. When choosing old car scrap buyers in Gurgaon, ask how the
                  vehicle's condition and documents are reviewed before agreeing to a handover.
                </p>
                <p>
                  Our team discusses the vehicle and explains the next steps rather than relying on a generic
                  estimate. For a luxury or damaged car, details about the make, model, year, affected areas and
                  any missing parts can help make the conversation more useful. Inspection, collection and
                  handover arrangements must be confirmed for the specific vehicle and location.
                </p>
              </div>
              <Link to="/scrap-sell/" className="mt-5 inline-flex text-sm font-semibold text-[#C84D0A] hover:underline">
                Learn about our car scrap purchase process
              </Link>
            </div>
            <aside className="rounded-2xl border border-[#F3C7B8] bg-[#FFF8F5] p-5 lg:col-span-5">
              <h3 className="text-base font-bold text-[#141619]">What helps us review your car?</h3>
              <ul className="mt-3 space-y-2.5 text-sm leading-6 text-[#64748B]">
                {['Make, model and manufacturing year', 'Current running condition and damage', 'Registration and ownership information', 'Vehicle location and available photographs'].map((item) => (
                  <li key={item} className="flex gap-2"><CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-[#EA580C]" />{item}</li>
                ))}
              </ul>
            </aside>
          </div>
        </section>

        <section className="py-12">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <h2 className="text-2xl font-bold text-[#141619] sm:text-3xl">Why Choose Rawal Motors?</h2>
            <p className="mt-3 max-w-3xl text-sm leading-7 text-[#64748B]">
              Selling a car for scrap involves more than an estimate. Our team helps you understand the
              evaluation conversation and coordinate practical details before you decide how to proceed.
            </p>
            <div className="mt-7 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {reasons.map(([title, detail]) => (
                <article key={title} className="rounded-xl border border-black/6 bg-white p-4">
                  <h3 className="text-sm font-bold text-[#141619]">{title}</h3>
                  <p className="mt-1.5 text-xs leading-5 text-[#64748B]">{detail}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-white py-12">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <h2 className="text-2xl font-bold text-[#141619] sm:text-3xl">Types of Cars We Buy</h2>
            <p className="mt-3 max-w-3xl text-sm leading-7 text-[#64748B]">
              Car scrap dealers in Gurugram need to understand the vehicle before discussing an offer. Send
              details about the category that best describes your car.
            </p>
            <div className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {carTypes.map(({ title, detail, Icon }) => (
                <article key={title} className="rounded-2xl border border-black/7 bg-[#F8F9FA] p-5">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#FFF1EC]">
                    <Icon className="h-5 w-5 text-[#EA580C]" />
                  </span>
                  <h3 className="mt-4 text-base font-bold text-[#141619]">{title}</h3>
                  <p className="mt-2 text-sm leading-6 text-[#64748B]">{detail}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="py-12">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <h2 className="text-2xl font-bold text-[#141619] sm:text-3xl">Our Process</h2>
            <p className="mt-3 max-w-3xl text-sm leading-7 text-[#64748B]">
              From first enquiry to handover, keep the vehicle details and agreed arrangements clear at every step.
            </p>
            <ol className="mt-7 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {processSteps.map(([number, title, detail]) => (
                <li key={number} className="rounded-2xl border border-black/7 bg-white p-5">
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#EA580C] text-sm font-bold text-white">{number}</span>
                  <h3 className="mt-4 font-bold text-[#141619]">{title}</h3>
                  <p className="mt-2 text-xs leading-5 text-[#64748B]">{detail}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="bg-white py-12">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <h2 className="text-2xl font-bold text-[#141619] sm:text-3xl">Areas We Serve in Gurugram</h2>
            <p className="mt-3 max-w-3xl text-sm leading-7 text-[#64748B]">
              Gurugram is listed among Rawal Motors’ service areas. Vehicle owners in the locations below can
              enquire; confirm inspection and collection availability for your exact address. These are service
              areas only, not claims of a local branch.
            </p>
            <ul className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
              {serviceAreas.map((area) => (
                <li key={area} className="flex items-center gap-2 rounded-xl border border-black/7 bg-[#F8F9FA] px-4 py-3 text-sm font-semibold text-[#475569]">
                  <MapPin className="h-4 w-4 shrink-0 text-[#EA580C]" />{area}
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="py-12">
          <div className="mx-auto grid max-w-6xl gap-8 px-4 sm:px-6 lg:grid-cols-[1.4fr_1fr] lg:px-8">
            <div>
              <h2 className="text-2xl font-bold text-[#141619] sm:text-3xl">Why Sell Your Old Car to a Professional Scrap Buyer?</h2>
              <div className="mt-4 space-y-4 text-sm leading-7 text-[#64748B]">
                <p>
                  A professional buyer can explain how the vehicle will be evaluated, what the proposed handover
                  involves and which records need attention. This gives you a chance to compare the offer,
                  clarify whether collection is included and understand the paperwork before the car leaves your possession.
                </p>
                <p>
                  Before agreeing to a sale, verify the buyer and the facility handling the vehicle. Follow the
                  applicable vehicle transfer, deregistration and scrapping rules for your registration and
                  location. Confirm who is responsible for each step, obtain the relevant acknowledgement or
                  certificate, and keep copies of the signed documents. Requirements can vary, so check with the
                  relevant transport authority or authorized scrapping facility.
                </p>
              </div>
              <Link to="/contact" className="mt-4 inline-flex text-sm font-semibold text-[#C84D0A] hover:underline">
                Contact Rawal Motors with a question
              </Link>
            </div>
            <aside className="h-fit rounded-2xl border border-[#F3C7B8] bg-[#FFF8F5] p-5">
              <ShieldCheck className="h-6 w-6 text-[#EA580C]" />
              <h3 className="mt-3 text-base font-bold text-[#141619]">Keep the handover clear</h3>
              <p className="mt-2 text-sm leading-6 text-[#64748B]">
                Agree on the evaluation, payment terms, vehicle release and required documents before collection.
                Keep copies of the records provided during the transfer or scrapping process.
              </p>
            </aside>
          </div>
        </section>

        <section className="bg-white py-12">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="flex items-start gap-3">
              <CircleHelp className="mt-1 h-6 w-6 shrink-0 text-[#EA580C]" />
              <div>
                <h2 className="text-2xl font-bold text-[#141619] sm:text-3xl">Frequently Asked Questions</h2>
                <p className="mt-2 text-sm leading-6 text-[#64748B]">Useful details for owners comparing car scrap buyers in Gurugram and Gurgaon.</p>
              </div>
            </div>
            <div className="mt-7 grid grid-cols-1 gap-3 md:grid-cols-2">
              {GURUGRAM_SCRAP_FAQS.map((faq) => (
                <details key={faq.question} className="group rounded-2xl border border-black/7 bg-[#F8F9FA] px-5 py-4">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-3 text-sm font-bold text-[#141619]">
                    {faq.question}
                    <span aria-hidden="true" className="text-xl leading-none text-[#EA580C] transition-transform group-open:rotate-45">+</span>
                  </summary>
                  <p className="mt-3 text-sm leading-6 text-[#64748B]">{faq.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section id="quote" className="scroll-mt-24 py-12">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="grid overflow-hidden rounded-3xl bg-[#141619] lg:grid-cols-12">
              <div className="px-6 py-9 sm:px-10 lg:col-span-5 lg:py-10">
                <h2 className="text-2xl font-bold text-white sm:text-3xl">Looking to Sell Your Old Car in Gurugram?</h2>
                <p className="mt-3 text-sm leading-6 text-[#CBD5E1]">
                  Tell us about your car to start a valuation enquiry. Rawal Motors can discuss the vehicle,
                  explain what may affect its evaluation and coordinate next steps with you.
                </p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <a href={phoneHref} className="inline-flex h-11 items-center gap-2 rounded-xl border border-white/20 px-4 text-sm font-semibold text-white hover:bg-white/10">
                    <Phone className="h-4 w-4" /> Call Now
                  </a>
                  <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="inline-flex h-11 items-center gap-2 rounded-xl bg-[#16A34A] px-4 text-sm font-semibold text-white hover:bg-[#15803D]">
                    <MessageCircle className="h-4 w-4" /> WhatsApp Now
                  </a>
                </div>
                <p className="mt-5 text-xs leading-5 text-[#94A3B8]">
                  Rawal Motors also considers enquiries from customers searching for old car scrap buyers in
                  Gurgaon, damaged car buyers in Gurugram and vehicle scrap dealers in Gurgaon.
                </p>
              </div>
              <div className="bg-white p-5 sm:p-7 lg:col-span-7 lg:p-8">
                {submitted ? (
                  <div className="flex h-full flex-col items-center justify-center py-8 text-center">
                    <CheckCircle2 className="h-11 w-11 text-[#16A34A]" />
                    <h3 className="mt-3 text-lg font-bold text-[#141619]">Your scrap enquiry has been submitted</h3>
                    <p className="mt-2 text-sm text-[#64748B]">Our team can contact you to discuss the vehicle and next steps.</p>
                    <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex h-10 items-center gap-2 rounded-lg bg-[#16A34A] px-4 text-sm font-semibold text-white">
                      <MessageCircle className="h-4 w-4" /> Continue on WhatsApp
                    </a>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-3">
                    <div>
                      <h3 className="text-lg font-bold text-[#141619]">Request a vehicle evaluation</h3>
                      <p className="mt-1 text-xs leading-5 text-[#64748B]">Share a few details and Rawal Motors will follow up about your enquiry.</p>
                    </div>
                    {error && <p role="alert" className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-xs text-red-700">{error}</p>}
                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                      <label className="text-xs font-semibold text-[#475569]">
                        Your name *
                        <input required autoComplete="name" value={customerName} onChange={(event) => setCustomerName(event.target.value)} className="mt-1.5 h-11 w-full rounded-xl border border-black/8 bg-[#F8F9FA] px-3 text-sm text-[#141619] outline-none focus:ring-2 focus:ring-[#EA580C]/30" />
                      </label>
                      <label className="text-xs font-semibold text-[#475569]">
                        Phone number *
                        <input required type="tel" inputMode="tel" autoComplete="tel" value={phone} onChange={(event) => setPhone(event.target.value)} className="mt-1.5 h-11 w-full rounded-xl border border-black/8 bg-[#F8F9FA] px-3 text-sm text-[#141619] outline-none focus:ring-2 focus:ring-[#EA580C]/30" />
                      </label>
                    </div>
                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                      <label className="text-xs font-semibold text-[#475569]">
                        Car make *
                        <input required value={carBrand} onChange={(event) => setCarBrand(event.target.value)} placeholder="e.g. Honda" className="mt-1.5 h-11 w-full rounded-xl border border-black/8 bg-[#F8F9FA] px-3 text-sm text-[#141619] outline-none focus:ring-2 focus:ring-[#EA580C]/30" />
                      </label>
                      <label className="text-xs font-semibold text-[#475569]">
                        Model *
                        <input required value={carModel} onChange={(event) => setCarModel(event.target.value)} placeholder="e.g. City" className="mt-1.5 h-11 w-full rounded-xl border border-black/8 bg-[#F8F9FA] px-3 text-sm text-[#141619] outline-none focus:ring-2 focus:ring-[#EA580C]/30" />
                      </label>
                      <label className="text-xs font-semibold text-[#475569]">
                        Year *
                        <input required inputMode="numeric" value={carYear} onChange={(event) => setCarYear(event.target.value)} placeholder="e.g. 2018" className="mt-1.5 h-11 w-full rounded-xl border border-black/8 bg-[#F8F9FA] px-3 text-sm text-[#141619] outline-none focus:ring-2 focus:ring-[#EA580C]/30" />
                      </label>
                    </div>
                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                      <label className="text-xs font-semibold text-[#475569]">
                        Vehicle condition *
                        <select value={condition} onChange={(event) => setCondition(event.target.value)} className="mt-1.5 h-11 w-full rounded-xl border border-black/8 bg-[#F8F9FA] px-3 text-sm text-[#141619] outline-none focus:ring-2 focus:ring-[#EA580C]/30">
                          <option>Old / unwanted</option>
                          <option>Accident-damaged</option>
                          <option>Damaged</option>
                          <option>Non-running</option>
                          <option>End of life</option>
                        </select>
                      </label>
                      <label className="text-xs font-semibold text-[#475569]">
                        Registration number (optional)
                        <input value={registrationNumber} onChange={(event) => setRegistrationNumber(event.target.value)} placeholder="Vehicle registration" className="mt-1.5 h-11 w-full rounded-xl border border-black/8 bg-[#F8F9FA] px-3 text-sm text-[#141619] outline-none focus:ring-2 focus:ring-[#EA580C]/30" />
                      </label>
                    </div>
                    <button type="submit" disabled={submitting} className="h-11 w-full rounded-xl bg-[#EA580C] text-sm font-bold text-white shadow-sm hover:bg-[#C84D0A] disabled:opacity-60">
                      {submitting ? 'Submitting…' : 'Get a Quote'}
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
