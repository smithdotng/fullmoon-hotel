// Styles for the /spa page (Spa Zone price list)
const css = String.raw`
.spa-intro { padding: 0 15px 30px; position: relative; z-index: 2; }
.spa-card { background: #fff; padding: 40px 25px; box-shadow: 0 15px 40px rgba(0,0,0,0.12); border-radius: 6px; margin: 30px 0 0; }
@media (min-width: 992px) { .spa-card { padding: 50px 35px; margin-top: 0; } }
@media (max-width: 991px) { .spa-photo { margin-top: 25px; } }
.spa-intro .eyebrow { color: #c19b76; text-transform: uppercase; letter-spacing: 3px; font-size: 12px; margin-bottom: 10px; }
.spa-intro h2 { margin-top: 0; }
.spa-intro .lead { font-size: 17px; line-height: 1.7; }
.spa-photo { width: 100%; border-radius: 6px; box-shadow: 0 10px 30px rgba(0,0,0,0.12); }
.spa-highlights { list-style: none; padding: 0; margin: 25px 0 0; }
.spa-highlights li { display: flex; align-items: center; margin-bottom: 12px; }
.spa-highlights i { color: #c19b76; margin-right: 12px; width: 18px; text-align: center; }

.spa-prices { padding: 50px 0 20px; }
.spa-prices .section-title { text-align: center; margin-bottom: 8px; }
.spa-prices .section-sub { text-align: center; color: #777; margin-bottom: 30px; }
.spa-table-wrap { overflow-x: auto; -webkit-overflow-scrolling: touch; border-radius: 6px; box-shadow: 0 5px 20px rgba(0,0,0,0.08); margin-bottom: 12px; }
.spa-table { width: 100%; min-width: 860px; border-collapse: collapse; background: #fff; font-size: 14px; }
.spa-table th { background: #6b3f2a; color: #fff; font-weight: 600; text-align: center; padding: 12px 10px; line-height: 1.3; white-space: nowrap; }
.spa-table th small { display: block; font-weight: 400; opacity: 0.8; font-size: 11px; }
.spa-table th:first-child, .spa-table td:first-child { text-align: left; }
.spa-table td { padding: 11px 10px; border-bottom: 1px solid #eee; text-align: center; white-space: nowrap; }
.spa-table tbody tr:nth-child(even) td { background: #faf7f3; }
.spa-table td.service { font-weight: 600; color: #333; }
.spa-table td.price { font-weight: 700; color: #6b3f2a; }
.spa-table .group-row td { background: #f1e8de !important; color: #6b3f2a; font-weight: 700; text-transform: uppercase; letter-spacing: 1px; font-size: 12px; }
/* Group labels stay in view when the table scrolls sideways */
.spa-table .group-row td { position: static; }
.spa-table .group-label { position: sticky; left: 10px; display: inline-block; }
/* Keep the service name visible while the table scrolls sideways on phones */
.spa-table th:first-child, .spa-table td:first-child { position: sticky; left: 0; z-index: 1; }
.spa-table td:first-child { background: #fff; }
.spa-table th:first-child { background: #6b3f2a; }
.spa-scroll-hint { display: none; color: #999; font-size: 12px; text-align: right; margin-bottom: 8px; }
@media (max-width: 991px) { .spa-scroll-hint { display: block; } }
.spa-note { color: #8a6d3b; background: #fcf8e3; border-left: 4px solid #c19b76; padding: 12px 16px; border-radius: 4px; font-size: 14px; }

.spa-extras { padding: 30px 0 20px; }
.spa-extras h3 { color: #6b3f2a; }
.spa-extras .extra { display: flex; justify-content: space-between; gap: 15px; padding: 12px 0; border-bottom: 1px dashed #ddd; }
.spa-extras .extra span:last-child { font-weight: 700; color: #6b3f2a; text-align: right; }

.spa-booking { background: #2b1d16; color: #f3ebe3; padding: 60px 0; margin-top: 50px; }
.spa-booking h2 { color: #fff; margin-top: 0; }
.spa-booking p { color: #d9cbbd; }
.spa-booking .contact-line { display: flex; align-items: flex-start; margin: 18px 0; font-size: 16px; }
.spa-booking .contact-line i { color: #c19b76; width: 28px; font-size: 20px; margin-top: 2px; }
.spa-booking a { color: #f3ebe3; text-decoration: underline; text-underline-offset: 3px; }
.spa-booking a:hover { color: #c19b76; }
.spa-booking .btn-row { margin-top: 28px; display: flex; flex-wrap: wrap; gap: 12px; }
.spa-booking .btn-row a { text-decoration: none; }
.spa-booking .btn-main { background: #c19b76; border-color: #c19b76; color: #fff; }
.spa-booking .btn-outline { border: 1px solid #c19b76; color: #f3ebe3; padding: 10px 22px; display: inline-block; }
.spa-booking img { width: 100%; border-radius: 6px; margin-top: 10px; }
@media (max-width: 767px) { .spa-booking img { margin-top: 30px; } }
`;
export default css;
