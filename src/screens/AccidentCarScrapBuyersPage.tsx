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
  Gauge,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { useSite } from '../context/SiteContext.tsx';
import { submitEnquiry } from '../lib/api.ts';
import { buildWhatsAppUrl } from '../lib/utils.ts';
import { ACCIDENT_CAR_SCRAP_FAQS } from '../lib/accidentCarScrapFaq.ts';

const damagedVehicleTypes = [
  {
    title: 'Collision-Damaged Cars',
    detail:
      'Describe the impact and affected body or mechanical areas so the team can understand the vehicle’s condition.',
    Icon: CarFront,
  },
  {
    title: 'Non-Running Accident Cars',
    detail:
      'Share why the car will not start or drive and where it is currently located.',
    Icon: Wrench,
  },
  {
    title: 'Cars with Major Body Damage',
    detail:
      'Enquiries are considered for cars with damaged panels, glass, suspension or other components.',
    Icon: ShieldCheck,
  },
  {
    title: 'Mechanically Damaged Cars',
    detail:
      'Let us know about engine, gearbox or other known mechanical issues after an accident.',
    Icon: Gauge,
  },
  {
    title: 'Incomplete or Stripped Vehicles',
    detail:
      'Mention missing parts or assemblies, as vehicle completeness can affect the evaluation.',
    Icon: ClipboardCheck,
  },
  {
    title: 'Damaged Luxury Cars',
    detail:
      'Include the make, model and condition of a luxury vehicle, along with details of its damage.',
    Icon: Truck,
  },
];

const valuationFactors = [
  'Make, model and manufacturing year',
  'Extent and type of accident damage',
  'Engine, gearbox and running condition',
  'Vehicle completeness and weight',
  'Reusable components and material condition',
  'Registration, ownership and transfer documents',
];

const handoverSteps = [
  ['1', 'Send the car details', 'Share the make, model, year, location and accident damage.'],
  ['2', 'Connect with the team', 'Answer any follow-up questions about condition and ownership.'],
  ['3', 'Discuss evaluation', 'Review the vehicle information and clarify how an offer is assessed.'],
  ['4', 'Confirm next steps', 'Agree on inspection, handover and applicable documentation before release.'],
];

export function AccidentCarScrapBuyersPage() {
  const { settings, applySeoPage } = useSite();
  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('');
  const [carMake, setCarMake] = useState('');
  const [carModel, setCarModel] = useState('');
  const [carYear, setCarYear] = useState('');
  const [location, setLocation] = useState('');
  const [registrationNumber, setRegistrationNumber] = useState('');
  const [damageDetails, setDamageDetails] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    applySeoPage(
      'scrap',
      'Accident Car Scrap Buyers | Sell Damaged & Accident Cars – Rawal Motors',
      'Looking for accident car scrap buyers? Contact Rawal Motors to enquire about selling an accident-damaged car. Share vehicle details for evaluation and next steps.'
    );
  }, [applySeoPage]);

  const phoneNumber = settings?.contactPhone || '9813750000';
  const phoneHref = `tel:+91${phoneNumber.replace(/\D/g, '').replace(/^91/, '')}`;
  const whatsappUrl = buildWhatsAppUrl(
    settings?.whatsappNumber || '919813750000',
    `Hi ${settings?.brandName || 'Rawal Motors'}, I would like to enquire about my accident-damaged car. Vehicle: ${carMake} ${carModel}, ${carYear}. Location: ${location || 'not provided'}.`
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
        carBrand: carMake,
        carModel,
        carYear,
        productName: 'Accident Car Scrap Enquiry',
        message: `Location: ${location || 'Not provided'}; Registration: ${registrationNumber || 'Not provided'}; Accident damage: ${damageDetails || 'Not provided'}`,
      });
      setSubmitted(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to submit the accident car enquiry.');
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
          <li aria-current="page" className="font-medium text-[#141619]">Accident Car Scrap Buyers</li>
        </ol>
      </nav>

      <section className="bg-[#F8F9FA]">
        <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-12 lg:px-8">
          <div className="grid items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-1.5 rounded-full border border-[#F3C7B8] bg-[#FFF1EC] px-3 py-1.5 text-[10px] font-bold tracking-[0.08em] text-[#C43D12]">
                <ShieldCheck className="h-3.5 w-3.5" />
                ACCIDENT-DAMAGED CAR ENQUIRIES
              </div>
              <h1 className="mt-4 max-w-2xl text-balance text-3xl font-bold tracking-[-0.035em] text-[#141619] sm:text-[42px] sm:leading-[1.08]">
                Accident Car Scrap Buyers – Get Your Damaged Car Evaluated
              </h1>
              <p className="mt-5 max-w-xl text-sm leading-7 text-[#526174] sm:text-base">
                An accident can leave a car difficult to repair, unsafe to drive or no longer worth keeping.
                Rawal Motors accepts enquiries about accident-damaged, non-running and unwanted cars. Share
                what happened, where the vehicle is and its current condition to discuss a vehicle-specific
                evaluation and the next steps.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <a href="#quote" className="inline-flex min-h-11 items-center rounded-xl bg-[#EA580C] px-5 py-3 text-sm font-bold text-white shadow-sm hover:bg-[#C84D0A]">
                  Get an Accident Car Quote
                </a>
                <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-[#16A34A] px-5 py-3 text-sm font-semibold text-white hover:bg-[#15803D]">
                  <MessageCircle className="h-4 w-4" /> WhatsApp Us
                </a>
                <a href={phoneHref} className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-black/10 bg-white px-5 py-3 text-sm font-semibold text-[#141619] hover:bg-[#F4F5F7]">
                  <Phone className="h-4 w-4 text-[#EA580C]" /> Call Now
                </a>
              </div>
              <p className="mt-4 text-xs leading-5 text-[#64748B]">
                Assessment, collection and handover options depend on the vehicle, documentation and location.
              </p>
            </div>

            <aside id="quote" className="scroll-mt-24 min-w-0 rounded-2xl border border-black/7 bg-white p-5 shadow-[0_10px_30px_rgba(15,23,42,0.06)] sm:p-6 lg:col-span-5">
              {submitted ? (
                <div className="py-7 text-center">
                  <CheckCircle2 className="mx-auto h-11 w-11 text-[#16A34A]" />
                  <h2 className="mt-3 text-lg font-bold text-[#141619]">Your accident car enquiry has been submitted</h2>
                  <p className="mt-2 text-sm leading-6 text-[#64748B]">Our team can contact you to discuss the car and possible next steps.</p>
                  <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex h-10 items-center gap-2 rounded-lg bg-[#16A34A] px-4 text-sm font-semibold text-white">
                    <MessageCircle className="h-4 w-4" /> Continue on WhatsApp
                  </a>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-3">
                  <div>
                    <h2 className="text-xl font-bold tracking-tight text-[#141619]">Request an Accident Car Quote</h2>
                    <p className="mt-1 text-xs leading-5 text-[#64748B]">Tell us about the car to begin an evaluation enquiry.</p>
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
                    <label className="text-xs font-semibold text-[#475569]">
                      Car make *
                      <input required value={carMake} onChange={(event) => setCarMake(event.target.value)} placeholder="e.g. Honda" className="mt-1.5 h-11 w-full rounded-xl border border-black/8 bg-[#F8F9FA] px-3 text-sm text-[#141619] outline-none focus:ring-2 focus:ring-[#EA580C]/30" />
                    </label>
                    <label className="text-xs font-semibold text-[#475569]">
                      Model *
                      <input required value={carModel} onChange={(event) => setCarModel(event.target.value)} placeholder="e.g. City" className="mt-1.5 h-11 w-full rounded-xl border border-black/8 bg-[#F8F9FA] px-3 text-sm text-[#141619] outline-none focus:ring-2 focus:ring-[#EA580C]/30" />
                    </label>
                    <label className="text-xs font-semibold text-[#475569]">
                      Manufacturing year *
                      <input required inputMode="numeric" value={carYear} onChange={(event) => setCarYear(event.target.value)} placeholder="e.g. 2018" className="mt-1.5 h-11 w-full rounded-xl border border-black/8 bg-[#F8F9FA] px-3 text-sm text-[#141619] outline-none focus:ring-2 focus:ring-[#EA580C]/30" />
                    </label>
                    <label className="text-xs font-semibold text-[#475569]">
                      City or area
                      <input value={location} onChange={(event) => setLocation(event.target.value)} placeholder="Where is the car located?" className="mt-1.5 h-11 w-full rounded-xl border border-black/8 bg-[#F8F9FA] px-3 text-sm text-[#141619] outline-none focus:ring-2 focus:ring-[#EA580C]/30" />
                    </label>
                    <label className="text-xs font-semibold text-[#475569] sm:col-span-2">
                      Describe the accident damage
                      <textarea rows={2} value={damageDetails} onChange={(event) => setDamageDetails(event.target.value)} placeholder="Mention whether it runs and which areas are damaged." className="mt-1.5 w-full resize-y rounded-xl border border-black/8 bg-[#F8F9FA] px-3 py-2.5 text-sm text-[#141619] outline-none focus:ring-2 focus:ring-[#EA580C]/30" />
                    </label>
                    <label className="text-xs font-semibold text-[#475569] sm:col-span-2">
                      Registration number (optional)
                      <input value={registrationNumber} onChange={(event) => setRegistrationNumber(event.target.value)} placeholder="Vehicle registration" className="mt-1.5 h-11 w-full rounded-xl border border-black/8 bg-[#F8F9FA] px-3 text-sm text-[#141619] outline-none focus:ring-2 focus:ring-[#EA580C]/30" />
                    </label>
                  </div>
                  <button type="submit" disabled={submitting} className="h-11 w-full rounded-xl bg-[#EA580C] text-sm font-bold text-white shadow-sm hover:bg-[#C84D0A] disabled:opacity-60">
                    {submitting ? 'Submitting…' : 'Request My Evaluation'}
                  </button>
                  <p className="text-[11px] leading-5 text-[#64748B]">
                    Enquiry does not commit you to a sale. Confirm valuation and handover terms before proceeding.
                  </p>
                </form>
              )}
            </aside>
          </div>
        </div>
      </section>

      <div>
        <section className="bg-white py-12 sm:py-14">
          <div className="mx-auto grid max-w-6xl gap-8 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
            <div className="lg:col-span-7">
              <h2 className="text-2xl font-bold tracking-tight text-[#141619] sm:text-3xl">Accident-Damaged Car Buying Enquiries</h2>
              <div className="mt-4 space-y-4 text-sm leading-7 text-[#64748B]">
                <p>
                  If repairs no longer make sense or an accident-damaged car is taking up space, contact Rawal
                  Motors to discuss an evaluation. Share the vehicle’s make, model, year, registration status,
                  location and a clear account of the damage. Details about airbags, body panels, engine and
                  gearbox condition, and whether the car runs can help the team understand the enquiry.
                </p>
                <p>
                  Accident car scrap buyers need to consider more than the visible impact. The vehicle’s
                  completeness, ownership records and condition after the incident can all affect what happens
                  next. Rawal Motors reviews the information and discusses any inspection or handover steps
                  directly; availability depends on the exact vehicle and location.
                </p>
              </div>
            </div>
            <aside className="h-fit min-w-0 rounded-2xl border border-[#F3C7B8] bg-[#FFF8F5] p-5 lg:col-span-5">
              <h3 className="text-base font-bold text-[#141619]">Information that helps with an enquiry</h3>
              <ul className="mt-3 space-y-2.5 text-sm leading-6 text-[#64748B]">
                {['Car make, model and year', 'Accident details and affected areas', 'Whether the car currently runs', 'Vehicle location and ownership records'].map((item) => (
                  <li key={item} className="flex min-w-0 items-start gap-2">
                    <FileCheck2 className="mt-1 h-4 w-4 shrink-0 text-[#EA580C]" />
                    <span className="min-w-0 break-words">{item}</span>
                  </li>
                ))}
              </ul>
            </aside>
          </div>
        </section>

        <section className="py-12 sm:py-14">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <h2 className="text-2xl font-bold text-[#141619] sm:text-3xl">Types of Accident-Damaged Cars We Consider</h2>
            <p className="mt-3 max-w-3xl text-sm leading-7 text-[#64748B]">
              Describe the vehicle as accurately as you can. These categories help the team understand what
              you are enquiring about; each car is reviewed on its own condition and documents.
            </p>
            <div className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {damagedVehicleTypes.map(({ title, detail, Icon }) => (
                <article key={title} className="rounded-2xl border border-black/7 bg-white p-5 shadow-[0_1px_3px_rgba(15,23,42,0.03)] transition-shadow hover:shadow-[0_8px_22px_rgba(15,23,42,0.07)]">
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

        <section className="bg-white py-12 sm:py-14">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <h2 className="text-2xl font-bold text-[#141619] sm:text-3xl">How the Accident Car Selling Process Works</h2>
            <ol className="mt-7 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {handoverSteps.map(([number, title, detail]) => (
                <li key={number} className="rounded-2xl border border-black/7 bg-[#F8F9FA] p-5">
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#EA580C] text-sm font-bold text-white">{number}</span>
                  <h3 className="mt-4 font-bold text-[#141619]">{title}</h3>
                  <p className="mt-2 text-xs leading-5 text-[#64748B]">{detail}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="py-12 sm:py-14">
          <div className="mx-auto grid max-w-6xl gap-8 px-4 sm:px-6 lg:grid-cols-[1.4fr_1fr] lg:px-8">
            <div>
              <h2 className="text-2xl font-bold text-[#141619] sm:text-3xl">What Affects an Accident Car’s Scrap Value?</h2>
              <p className="mt-3 text-sm leading-7 text-[#64748B]">
                A vehicle-specific assessment is needed; no single price applies to every accident car.
                Factors that may inform an evaluation include:
              </p>
              <ul className="mt-5 grid grid-cols-1 gap-2 sm:grid-cols-2">
                {valuationFactors.map((factor) => (
                  <li key={factor} className="flex items-start gap-2 rounded-xl border border-black/6 bg-white px-3 py-3 text-sm leading-5 text-[#475569]">
                    <span aria-hidden="true" className="mt-0.5 text-[#EA580C]">•</span>
                    {factor}
                  </li>
                ))}
              </ul>
            </div>
            <aside className="h-fit rounded-2xl border border-[#F3C7B8] bg-[#FFF8F5] p-5">
              <h3 className="text-base font-bold text-[#141619]">No generic price promises</h3>
              <p className="mt-2 text-sm leading-6 text-[#64748B]">
                Share clear information and ask what an offer includes. Damage, repairability, vehicle
                completeness and paperwork all need to be considered for your specific car.
              </p>
            </aside>
          </div>
        </section>

        <section className="bg-white py-12 sm:py-14">
          <div className="mx-auto grid max-w-6xl gap-8 px-4 sm:px-6 lg:grid-cols-[1.4fr_1fr] lg:px-8">
            <div>
              <h2 className="text-2xl font-bold text-[#141619] sm:text-3xl">Documents and Vehicle Handover</h2>
              <div className="mt-4 space-y-4 text-sm leading-7 text-[#64748B]">
                <p>
                  Keep the vehicle Registration Certificate (RC) and proof of identity and ownership available.
                  Depending on the transaction, additional forms, keys, insurance records or other documents may
                  be needed. Confirm the current checklist with the buyer and the relevant transport authority.
                </p>
                <p>
                  Selling a damaged car to a buyer is not automatically the same as formal scrapping through a
                  Registered Vehicle Scrapping Facility (RVSF). Follow applicable transfer, deregistration and
                  scrapping rules. Verify any facility’s authorization with the relevant authority; Rawal Motors
                  is not represented here as an RVSF.
                </p>
                <p>
                  Before the vehicle is released, clarify who is responsible for each transfer or deregistration
                  step. Keep copies of signed handover records, acknowledgements and applicable certificates.
                </p>
              </div>
            </div>
            <aside className="h-fit rounded-2xl border border-[#F3C7B8] bg-[#FFF8F5] p-5">
              <ShieldCheck className="h-6 w-6 text-[#EA580C]" />
              <h3 className="mt-3 text-base font-bold text-[#141619]">Review the terms before release</h3>
              <p className="mt-2 text-sm leading-6 text-[#64748B]">
                Confirm evaluation, payment, collection and paperwork arrangements before handing over the car.
                Check that you receive the records needed for the applicable process.
              </p>
            </aside>
          </div>
        </section>

        <section className="py-12 sm:py-14">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <h2 className="text-2xl font-bold text-[#141619] sm:text-3xl">Accident Car Scrap Buyers Serving Delhi and Gurugram</h2>
            <p className="mt-3 max-w-4xl text-sm leading-7 text-[#64748B]">
              Rawal Motors has service information for Delhi and Gurugram. Enquiries from other locations
              should be confirmed directly; inspection or collection is not assumed for every area. These
              location pages describe service areas, not local branch addresses:
            </p>
            <ul className="mt-5 flex flex-wrap gap-3">
              <li>
                <Link to="/car-scrap-buyers-in-delhi/" className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-black/7 bg-white px-4 py-3 text-sm font-semibold text-[#141619] hover:border-[#F3C7B8] hover:text-[#C84D0A]">
                  <MapPin className="h-4 w-4 text-[#EA580C]" /> Car Scrap Buyers in Delhi
                </Link>
              </li>
              <li>
                <Link to="/car-scrap-buyers-in-gurugram/" className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-black/7 bg-white px-4 py-3 text-sm font-semibold text-[#141619] hover:border-[#F3C7B8] hover:text-[#C84D0A]">
                  <MapPin className="h-4 w-4 text-[#EA580C]" /> Car Scrap Buyers in Gurugram
                </Link>
              </li>
              <li>
                <Link to="/scrap-car-buyers-near-me/" className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-black/7 bg-white px-4 py-3 text-sm font-semibold text-[#141619] hover:border-[#F3C7B8] hover:text-[#C84D0A]">
                  <MapPin className="h-4 w-4 text-[#EA580C]" /> Scrap Car Buyers Near Me
                </Link>
              </li>
            </ul>
          </div>
        </section>

        <section className="bg-white py-12 sm:py-14">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <h2 className="text-2xl font-bold text-[#141619] sm:text-3xl">Accident Car Scrap FAQs</h2>
            <div className="mt-7 grid grid-cols-1 gap-3 md:grid-cols-2">
              {ACCIDENT_CAR_SCRAP_FAQS.map((faq) => (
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

        <section className="pb-12 sm:pb-14">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col items-start justify-between gap-6 rounded-3xl bg-[#141619] px-6 py-9 sm:px-10 lg:flex-row lg:items-center">
              <div>
                <h2 className="text-2xl font-bold text-white sm:text-3xl">Need to Sell an Accident-Damaged Car?</h2>
                <p className="mt-3 max-w-2xl text-sm leading-6 text-[#CBD5E1]">
                  Share the car’s details with Rawal Motors to start an evaluation enquiry. We can discuss the
                  vehicle, its damage and the next steps for your location.
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <a href="#quote" className="inline-flex min-h-11 items-center rounded-xl bg-[#EA580C] px-4 py-3 text-sm font-bold text-white hover:bg-[#C84D0A]">
                  Get an Accident Car Quote
                </a>
                <a href={phoneHref} className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-white/20 px-4 py-3 text-sm font-semibold text-white hover:bg-white/10">
                  <Phone className="h-4 w-4" /> Call Now
                </a>
                <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-[#16A34A] px-4 py-3 text-sm font-semibold text-white hover:bg-[#15803D]">
                  <MessageCircle className="h-4 w-4" /> WhatsApp Now
                </a>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
