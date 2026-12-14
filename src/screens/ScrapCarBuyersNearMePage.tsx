import { useEffect, useState, type FormEvent } from 'react';
import {
  CarFront,
  CheckCircle2,
  ClipboardCheck,
  FileCheck2,
  Gauge,
  MapPin,
  MessageCircle,
  Phone,
  ShieldCheck,
  Truck,
  Wrench,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { useSite } from '../context/SiteContext.tsx';
import { submitEnquiry } from '../lib/api.ts';
import { buildWhatsAppUrl } from '../lib/utils.ts';
import { NEARBY_SCRAP_FAQS } from '../lib/nearbyScrapFaq.ts';

const vehicleTypes = [
  {
    title: 'Old Cars',
    detail:
      'Enquire about an older car that is no longer practical to maintain or repair. The model, age and condition help inform an evaluation.',
    Icon: CarFront,
  },
  {
    title: 'Accident-Damaged Cars',
    detail:
      'Describe the collision damage, affected components and whether the car is still running so the team can review the enquiry.',
    Icon: ShieldCheck,
  },
  {
    title: 'Non-Running Cars',
    detail:
      'Share the known fault and location for a car that cannot be driven. Any inspection or recovery arrangements are confirmed separately.',
    Icon: Wrench,
  },
  {
    title: 'Unwanted Cars',
    detail:
      'Discuss an unwanted vehicle you are ready to sell and understand what information is needed before a handover.',
    Icon: ClipboardCheck,
  },
  {
    title: 'Luxury Cars',
    detail:
      'Luxury make, model, year, completeness and the condition of potentially reusable parts can all inform the vehicle review.',
    Icon: Gauge,
  },
  {
    title: 'Damaged Vehicles',
    detail:
      'Cars with mechanical, body or other damage can be submitted for consideration with a clear description of their condition.',
    Icon: Truck,
  },
];

const advantages = [
  ['Professional assistance', 'Speak with a team member about the vehicle and the appropriate next steps.'],
  ['Clear communication', 'Discuss what is included in an evaluation and clarify terms before proceeding.'],
  ['Vehicle-specific review', 'Share the make, model, age, condition and available documentation.'],
  ['Convenient contact options', 'Start an enquiry by phone, WhatsApp or the existing scrap quote form.'],
  ['Customer support', 'Ask questions about inspection, handover and the records you should retain.'],
  ['Coordinated next steps', 'Confirm location, access and any collection arrangements before the vehicle is released.'],
];

const sellingSteps = [
  ['1', 'Contact Rawal Motors', 'Call, message on WhatsApp or open the car scrap enquiry form.'],
  ['2', 'Share the car details', 'Tell us its make, model, manufacturing year, location and present condition.'],
  ['3', 'Discuss the evaluation', 'Review the vehicle information and ask how its condition may affect an offer.'],
  ['4', 'Coordinate the handover', 'Confirm the next steps and applicable documents before releasing the car.'],
];

export function ScrapCarBuyersNearMePage() {
  const { settings, applySeoPage } = useSite();
  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('');
  const [carBrand, setCarBrand] = useState('');
  const [carModel, setCarModel] = useState('');
  const [carYear, setCarYear] = useState('');
  const [location, setLocation] = useState('');
  const [registrationNumber, setRegistrationNumber] = useState('');
  const [condition, setCondition] = useState('Old / unwanted');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    applySeoPage(
      'scrap',
      'Scrap Car Buyers Near Me | Sell Your Old Car – Rawal Motors',
      'Looking for scrap car buyers near you? Contact Rawal Motors to enquire about selling old, damaged, accident and unwanted cars. Get in touch today.'
    );
  }, [applySeoPage]);

  const phoneNumber = settings?.contactPhone || '9813750000';
  const phoneHref = `tel:+91${phoneNumber.replace(/\D/g, '').replace(/^91/, '')}`;
  const whatsappUrl = buildWhatsAppUrl(
    settings?.whatsappNumber || '919813750000',
    `Hi ${settings?.brandName || 'Rawal Motor'}, I would like to enquire about selling my car for scrap. Vehicle: ${carBrand} ${carModel}, ${carYear}. Location: ${location || 'not provided'}. Condition: ${condition}.`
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
        productName: 'Nearby Car Scrap Enquiry',
        message: `Location: ${location || 'Not provided'}; Registration: ${registrationNumber || 'Not provided'}; Condition: ${condition}`,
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
          <li aria-current="page" className="font-medium text-[#141619]">Scrap Car Buyers Near Me</li>
        </ol>
      </nav>

      <section className="bg-[#F8F9FA]">
        <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-12 lg:px-8">
          <div className="grid items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-1.5 rounded-full border border-[#F3C7B8] bg-[#FFF1EC] px-3 py-1.5 text-[10px] font-bold tracking-[0.08em] text-[#C43D12]">
                <MapPin className="h-3.5 w-3.5" />
                VEHICLE SCRAP ENQUIRIES · DELHI &amp; GURUGRAM
              </div>
              <h1 className="mt-4 max-w-2xl text-balance text-3xl font-bold tracking-[-0.035em] text-[#141619] sm:text-[42px] sm:leading-[1.08]">
                Scrap Car Buyers Near Me – Find a Reliable Car Scrap Buyer
              </h1>
              <p className="mt-5 max-w-xl text-sm leading-7 text-[#526174] sm:text-base">
                If you are ready to part with an old, unwanted, damaged or accident-affected car, start by
                speaking with a buyer who can explain the evaluation and handover process. Rawal Motors accepts
                vehicle enquiries from its listed service areas, including Delhi and Gurugram. Share your
                location and car details to discuss what may be possible.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <a href="#quote" className="inline-flex min-h-11 items-center rounded-xl bg-[#EA580C] px-5 py-3 text-sm font-bold text-white shadow-sm hover:bg-[#C84D0A]">
                  Get a Scrap Car Quote
                </a>
                <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-[#16A34A] px-5 py-3 text-sm font-semibold text-white hover:bg-[#15803D]">
                  <MessageCircle className="h-4 w-4" /> WhatsApp Us
                </a>
                <a href={phoneHref} className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-black/10 bg-white px-5 py-3 text-sm font-semibold text-[#141619] hover:bg-[#F4F5F7]">
                  <Phone className="h-4 w-4 text-[#EA580C]" /> Call Now
                </a>
              </div>
              <p className="mt-4 text-xs leading-5 text-[#64748B]">
                Service availability depends on your location and the vehicle. Contact us to confirm the options for your enquiry.
              </p>
            </div>

            <aside id="quote" className="scroll-mt-24 rounded-2xl border border-black/7 bg-white p-5 shadow-[0_10px_30px_rgba(15,23,42,0.06)] sm:p-6 lg:col-span-5">
              {submitted ? (
                <div className="py-7 text-center">
                  <CheckCircle2 className="mx-auto h-11 w-11 text-[#16A34A]" />
                  <h2 className="mt-3 text-lg font-bold text-[#141619]">Your scrap enquiry has been submitted</h2>
                  <p className="mt-2 text-sm leading-6 text-[#64748B]">Our team can contact you to discuss the car and possible next steps.</p>
                  <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex h-10 items-center gap-2 rounded-lg bg-[#16A34A] px-4 text-sm font-semibold text-white">
                    <MessageCircle className="h-4 w-4" /> Continue on WhatsApp
                  </a>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-3">
                  <div>
                    <h2 className="text-xl font-bold tracking-tight text-[#141619]">Get a Scrap Car Quote</h2>
                    <p className="mt-1 text-xs leading-5 text-[#64748B]">Share a few details to start a vehicle evaluation enquiry.</p>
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
                      <input required value={carBrand} onChange={(event) => setCarBrand(event.target.value)} placeholder="e.g. Honda" className="mt-1.5 h-11 w-full rounded-xl border border-black/8 bg-[#F8F9FA] px-3 text-sm text-[#141619] outline-none focus:ring-2 focus:ring-[#EA580C]/30" />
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
                    {submitting ? 'Submitting…' : 'Request My Quote'}
                  </button>
                  <p className="text-[11px] leading-5 text-[#64748B]">
                    Submitting an enquiry does not commit you to a sale. We will discuss evaluation and next steps with you.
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
              <h2 className="text-2xl font-bold tracking-tight text-[#141619] sm:text-3xl">Looking for Scrap Car Buyers Near You?</h2>
              <div className="mt-4 space-y-4 text-sm leading-7 text-[#64748B]">
                <p>
                  A nearby buyer can make it easier to discuss inspection and vehicle handover, but the
                  closest listing is not always the right fit. Ask how the car will be assessed, whether its
                  current condition is considered, which documents are needed and what happens after collection.
                </p>
                <p>
                  Location, access and whether the car can run may affect the practical arrangements. Old car
                  scrap buyers should be able to explain these details before you agree to release
                  your vehicle. Share an accurate address or locality so availability can be checked rather
                  than assuming service in every nearby area.
                </p>
                <p>
                  Whether you search for a car scrap dealer nearby or want to sell your car for scrap, check
                  that the buyer serves your location and can explain how the vehicle will be assessed. Tell
                  Rawal Motors the make, model, manufacturing year, registration status and any known damage.
                  You can start by phone or WhatsApp, or use the scrap quote form for a written enquiry.
                </p>
              </div>
            </div>
            <aside className="h-fit min-w-0 rounded-2xl border border-[#F3C7B8] bg-[#FFF8F5] p-5 lg:col-span-5">
              <h3 className="text-base font-bold text-[#141619]">Before you request an evaluation</h3>
              <ul className="mt-3 min-w-0 space-y-2.5 text-sm leading-6 text-[#64748B]">
                {[
                  'Note the car make, model and year.',
                  'Describe whether it runs and any damage.',
                  'Share where the vehicle is located.',
                  'Keep ownership and registration records available.',
                ].map((item) => (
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
            <h2 className="text-2xl font-bold text-[#141619] sm:text-3xl">Types of Cars We Buy</h2>
            <p className="mt-3 max-w-3xl text-sm leading-7 text-[#64748B]">
              Rawal Motors considers enquiries for old, unwanted, accident-damaged, non-running and luxury cars.
              Tell us which description fits your vehicle and include any condition details that may help.
            </p>
            <div className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {vehicleTypes.map(({ title, detail, Icon }) => (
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
            <h2 className="text-2xl font-bold text-[#141619] sm:text-3xl">Why Choose Rawal Motors?</h2>
            <p className="mt-3 max-w-3xl text-sm leading-7 text-[#64748B]">
              Selling a car for scrap is a significant handover. We aim to make the enquiry straightforward
              and the discussion clear, so you can understand the proposed next steps before deciding.
            </p>
            <div className="mt-7 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {advantages.map(([title, detail]) => (
                <article key={title} className="rounded-xl border border-black/6 bg-[#F8F9FA] p-4">
                  <h3 className="text-sm font-bold text-[#141619]">{title}</h3>
                  <p className="mt-1.5 text-xs leading-5 text-[#64748B]">{detail}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="py-12 sm:py-14">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <h2 className="text-2xl font-bold text-[#141619] sm:text-3xl">How to Sell Your Scrap Car</h2>
            <ol className="mt-7 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {sellingSteps.map(([number, title, detail]) => (
                <li key={number} className="rounded-2xl border border-black/7 bg-white p-5">
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#EA580C] text-sm font-bold text-white">{number}</span>
                  <h3 className="mt-4 font-bold text-[#141619]">{title}</h3>
                  <p className="mt-2 text-xs leading-5 text-[#64748B]">{detail}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="bg-white py-12 sm:py-14">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <h2 className="text-2xl font-bold text-[#141619] sm:text-3xl">Local Car Scrap Buying Services</h2>
            <div className="mt-4 max-w-4xl space-y-4 text-sm leading-7 text-[#64748B]">
              <p>
                Choosing a local car scrap buyer can help you coordinate a vehicle review and clarify collection
                arrangements for your area. Rawal Motors lists Delhi and Gurugram among the locations it serves.
                Contact us with your exact location to confirm whether we can assist; nearby service should not
                be assumed just because a location is in the wider Delhi NCR region.
              </p>
              <p>
                For location-specific information, visit our pages for{' '}
                <Link to="/scrap-sell/" className="font-semibold text-[#C84D0A] underline decoration-[#F3C7B8] underline-offset-2 hover:text-[#EA580C]">
                  car scrap buyers in Delhi
                </Link>{' '}
                and{' '}
                <Link to="/car-scrap-buyers-in-gurugram/" className="font-semibold text-[#C84D0A] underline decoration-[#F3C7B8] underline-offset-2 hover:text-[#EA580C]">
                  car scrap buyers in Gurugram
                </Link>
                . For collision-damaged vehicles, see our{' '}
                <Link to="/accident-car-scrap-buyers/" className="font-semibold text-[#C84D0A] underline decoration-[#F3C7B8] underline-offset-2 hover:text-[#EA580C]">
                  accident car scrap enquiries
                </Link>.
                These are service-area pages, not addresses for local branches.
              </p>
            </div>
          </div>
        </section>

        <section className="py-12 sm:py-14">
          <div className="mx-auto grid max-w-6xl gap-8 px-4 sm:px-6 lg:grid-cols-[1.4fr_1fr] lg:px-8">
            <div>
              <h2 className="text-2xl font-bold text-[#141619] sm:text-3xl">What Affects Your Scrap Car Value?</h2>
              <p className="mt-3 text-sm leading-7 text-[#64748B]">
                A vehicle-specific evaluation is more useful than a generic price range. Factors that may
                influence an estimate include:
              </p>
              <ul className="mt-5 grid grid-cols-1 gap-2 sm:grid-cols-2">
                {[
                  'Vehicle make, model and manufacturing year',
                  'Overall condition and completeness',
                  'Engine and gearbox condition',
                  'Vehicle weight and material composition',
                  'Availability and condition of reusable parts',
                  'Registration, ownership and legal transfer requirements',
                ].map((factor) => (
                  <li key={factor} className="flex items-start gap-2 rounded-xl border border-black/6 bg-white px-3 py-3 text-sm leading-5 text-[#475569]">
                    <span aria-hidden="true" className="mt-0.5 text-[#EA580C]">•</span>
                    {factor}
                  </li>
                ))}
              </ul>
              <p className="mt-4 text-sm leading-6 text-[#64748B]">
                No fixed amount applies to every car. Share accurate information and ask what the valuation covers before accepting an offer.
              </p>
            </div>
            <aside className="h-fit rounded-2xl border border-[#F3C7B8] bg-[#FFF8F5] p-5">
              <h3 className="text-base font-bold text-[#141619]">A note on ownership and documents</h3>
              <p className="mt-2 text-sm leading-6 text-[#64748B]">
                The registered owner should confirm the documents and transfer steps required for the specific
                vehicle. Resolve questions about registration status before agreeing on a handover.
              </p>
            </aside>
          </div>
        </section>

        <section className="bg-white py-12 sm:py-14">
          <div className="mx-auto grid max-w-6xl gap-8 px-4 sm:px-6 lg:grid-cols-[1.4fr_1fr] lg:px-8">
            <div>
              <h2 className="text-2xl font-bold text-[#141619] sm:text-3xl">Documents Required for Car Scrapping</h2>
              <div className="mt-4 space-y-4 text-sm leading-7 text-[#64748B]">
                <p>
                  Keep the vehicle’s Registration Certificate (RC) and valid identity and ownership documents
                  ready when you enquire. Depending on the circumstances, transfer forms, keys, insurance
                  records or other documents may also be requested. Confirm the current checklist with the
                  buyer and the relevant transport authority.
                </p>
                <p>
                  Selling a vehicle to a buyer and formally scrapping it through a Registered Vehicle
                  Scrapping Facility (RVSF) are not necessarily the same step. Follow the rules that apply to
                  the vehicle and location, and check which authorized facility is responsible for any formal
                  scrapping or deregistration process. Rawal Motors is not represented here as an RVSF.
                </p>
                <p>
                  Before the vehicle is released, clarify who handles transfer or deregistration, obtain
                  acknowledgements and applicable certificates, and keep copies of signed records. When in
                  doubt, verify requirements with the relevant transport authority or an authorized facility.
                </p>
              </div>
            </div>
            <aside className="h-fit rounded-2xl border border-[#F3C7B8] bg-[#FFF8F5] p-5">
              <ShieldCheck className="h-6 w-6 text-[#EA580C]" />
              <h3 className="mt-3 text-base font-bold text-[#141619]">Verify before handover</h3>
              <p className="mt-2 text-sm leading-6 text-[#64748B]">
                Confirm the receiving buyer or facility, agreed terms, required paperwork and the process for
                recording the vehicle transfer. Keep copies of every document you sign or receive.
              </p>
            </aside>
          </div>
        </section>

        <section className="py-12 sm:py-14">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <h2 className="text-2xl font-bold text-[#141619] sm:text-3xl">Frequently Asked Questions</h2>
            <div className="mt-7 grid grid-cols-1 gap-3 md:grid-cols-2">
              {NEARBY_SCRAP_FAQS.map((faq) => (
                <details key={faq.question} className="group rounded-2xl border border-black/7 bg-white px-5 py-4">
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
                <h2 className="text-2xl font-bold text-white sm:text-3xl">Looking for Reliable Scrap Car Buyers Near You?</h2>
                <p className="mt-3 max-w-2xl text-sm leading-6 text-[#CBD5E1]">
                  Tell Rawal Motors where your car is and what condition it is in. We can discuss an evaluation
                  enquiry and the applicable next steps for the locations we serve.
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <a href="#quote" className="inline-flex min-h-11 items-center rounded-xl bg-[#EA580C] px-4 py-3 text-sm font-bold text-white hover:bg-[#C84D0A]">
                  Get a Scrap Car Quote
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
