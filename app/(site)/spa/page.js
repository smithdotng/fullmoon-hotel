import { Fragment } from 'react';
import pageCss from '@/components/page-css/spa';
import { SPA_COLUMNS, SPA_TREATMENTS, SPA_COUPLES, SPA_SUBSCRIPTION_NOTE, SPA_EXTRAS, SPA_CONTACT } from '@/lib/spa';

export const metadata = {
  title: 'Spa Zone - Massage & Spa Prices - Full Moon Hotels',
  description:
    'Spa Zone by Fullmoon Hotels, Owerri: Swedish, deep tissue, hot stone and couples massages, steaming, reflexology, pedicure and manicure. See prices and book.',
};

const naira = (n) => `₦${n.toLocaleString('en-NG')}`;

function PriceRows({ rows }) {
  return rows.map((r) => (
    <tr key={r.service}>
      <td className="service">{r.service}</td>
      <td>{r.duration}</td>
      {SPA_COLUMNS.map((c) => (
        <td key={c.key} className={c.key === 'price' ? 'price' : undefined}>
          {naira(r[c.key])}
        </td>
      ))}
    </tr>
  ));
}

export default function SpaPage() {
  const { phones, email, address, mapsUrl, priceListPdf } = SPA_CONTACT;
  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: pageCss }} />
      <section className="page">
        <div
          className="page-header"
          style={{
            backgroundImage: "linear-gradient(rgba(30, 18, 12, 0.55), rgba(30, 18, 12, 0.55)), url('/assets/images/spa-header.jpg')",
            backgroundPosition: 'center 35%',
          }}
        >
          <div className="container">
            <h2 className="title">Spa Zone</h2>
            <p>Relax • Rejuvenate • Reconnect</p>
          </div>
        </div>

        {/* Intro */}
        <div className="container spa-intro">
          <div className="row spa-card">
            <div className="col-md-6">
              <p className="eyebrow">Spa Zone by Fullmoon Hotels</p>
              <h2>Rest assured, from head to toe</h2>
              <p className="lead">
                Unwind after a long day with a massage from our therapists, open to hotel guests and visitors alike. Choose a
                single session, pair it with a facial or pedicure, or save with a weekly, monthly, quarterly or yearly package.
              </p>
              <ul className="spa-highlights">
                <li>
                  <i className="fa fa-hand-paper-o" /> Swedish, deep tissue, aromatherapy and hot stone massages
                </li>
                <li>
                  <i className="fa fa-heart" /> Couples treatments for two
                </li>
                <li>
                  <i className="fa fa-tint" /> Steaming, reflexology, head and neck massage
                </li>
                <li>
                  <i className="fa fa-leaf" /> Pedicure and manicure, with foot and back massage options
                </li>
              </ul>
            </div>
            <div className="col-md-6">
              <img loading="lazy" decoding="async" src="/assets/images/facility-spa.jpg" alt="Treatment room at the Spa Zone, Full Moon Hotels" className="spa-photo" />
            </div>
          </div>
        </div>

        {/* Price list */}
        <div className="container spa-prices" id="prices">
          <h2 className="section-title">Massage Price List</h2>
          <p className="section-sub">All prices in naira (₦). Packages are paid once for the number of sessions shown.</p>
          <div className="spa-scroll-hint">Swipe the table sideways to see all prices →</div>
          <div className="spa-table-wrap">
            <table className="spa-table">
              <thead>
                <tr>
                  <th scope="col">Service</th>
                  <th scope="col">Duration</th>
                  {SPA_COLUMNS.map((c) => (
                    <th scope="col" key={c.key}>
                      {c.label}
                      {c.sub && <small>{c.sub}</small>}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                <tr className="group-row">
                  <td colSpan={2 + SPA_COLUMNS.length}>
                    <span className="group-label">Individual treatments</span>
                  </td>
                </tr>
                <PriceRows rows={SPA_TREATMENTS} />
                <tr className="group-row">
                  <td colSpan={2 + SPA_COLUMNS.length}>
                    <span className="group-label">For couples</span>
                  </td>
                </tr>
                <PriceRows rows={SPA_COUPLES} />
              </tbody>
            </table>
          </div>
          <p className="spa-note">
            <strong>Please note:</strong> {SPA_SUBSCRIPTION_NOTE}
          </p>
        </div>

        {/* Additional notes: nail care */}
        <div className="container spa-extras">
          <div className="row">
            <div className="col-md-8 col-md-offset-2">
              <h3>Pedicure &amp; Manicure</h3>
              {SPA_EXTRAS.map((x) => (
                <div className="extra" key={x.service}>
                  <span>{x.service}</span>
                  <span>{x.price}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Booking & contact */}
        <div className="spa-booking" id="book">
          <div className="container">
            <div className="row">
              <div className="col-md-6">
                <h2>Book your session</h2>
                <p>Call or email us to book a treatment or a package. Walk-ins are welcome when a therapist is free.</p>
                <div className="contact-line">
                  <i className="fa fa-phone" />
                  <span>
                    {phones.map((p, i) => (
                      <Fragment key={p.tel}>
                        {i > 0 && ' / '}
                        <a href={`tel:${p.tel}`}>{p.display}</a>
                      </Fragment>
                    ))}
                  </span>
                </div>
                <div className="contact-line">
                  <i className="fa fa-envelope" />
                  <a href={`mailto:${email}?subject=${encodeURIComponent('Spa booking')}`}>{email}</a>
                </div>
                <div className="contact-line">
                  <i className="fa fa-map-marker" />
                  <a href={mapsUrl} target="_blank" rel="noopener noreferrer">
                    {address}
                  </a>
                </div>
                <div className="btn-row">
                  <a href={`tel:${phones[0].tel}`} className="btn btn-main">
                    <i className="fa fa-phone" /> Call to book
                  </a>
                  <a href={priceListPdf} className="btn-outline" download>
                    <i className="fa fa-file-pdf-o" /> Download price list (PDF)
                  </a>
                </div>
              </div>
              <div className="col-md-5 col-md-offset-1">
                <img loading="lazy" decoding="async" src="/assets/images/spa-relax.jpg" alt="Relax, rejuvenate, reconnect at the Spa Zone" />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
