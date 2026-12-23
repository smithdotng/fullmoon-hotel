// Spa Zone by Fullmoon Hotels: price list (from the "Massage Price List" PDF).
// To change a price, edit it here; the /spa page reads everything from this file.
// Amounts are in naira. Columns follow the printed list:
//   price | combo with facials | combo with pedicure | weekly (4x) | monthly (16x) | quarterly (48x) | yearly (195x)

export const SPA_COLUMNS = [
  { key: 'price', label: 'Price' },
  { key: 'comboFacials', label: 'Combo Facials' },
  { key: 'comboPedicure', label: 'Combo Pedicure' },
  { key: 'weekly', label: 'Weekly', sub: '4 sessions' },
  { key: 'monthly', label: 'Monthly', sub: '16 sessions' },
  { key: 'quarterly', label: 'Quarterly', sub: '48 sessions' },
  { key: 'yearly', label: 'Yearly', sub: '195 sessions' },
];

const row = (service, duration, price, comboFacials, comboPedicure, weekly, monthly, quarterly, yearly) => ({
  service, duration, price, comboFacials, comboPedicure, weekly, monthly, quarterly, yearly,
});

export const SPA_TREATMENTS = [
  row('Steaming', '30 mins', 10000, 20000, 18000, 35000, 130000, 350000, 1000000),
  row('Neck Massage', '30 mins', 10000, 20000, 18000, 35000, 130000, 350000, 1000000),
  row('Head Massage', '30 mins', 10000, 20000, 18000, 35000, 130000, 350000, 1000000),
  row('Reflexology', '30 mins', 10000, 20000, 18000, 35000, 130000, 350000, 1000000),
  row('Swedish Massage', '40 mins', 30000, 40000, 38000, 110000, 420000, 1200000, 4500000),
  row('Relaxation Massage', '40 mins', 35000, 45000, 43000, 130000, 500000, 1450000, 5500000),
  row('Deep Tissue Massage', '60 mins', 40000, 50000, 48000, 150000, 550000, 1600000, 6000000),
  row('Aromatherapy', '60 mins', 40000, 50000, 48000, 150000, 550000, 1600000, 6000000),
  row('Relaxation with Steaming', '60 mins', 40000, 50000, 48000, 150000, 550000, 1600000, 6000000),
  row('Deep Tissue with Steaming', '60 mins', 45000, 55000, 50000, 170000, 650000, 1900000, 7000000),
  row('Hot Stone Massage', '60 mins', 50000, 60000, 55000, 180000, 700000, 1950000, 7000000),
];

export const SPA_COUPLES = [
  row('Couple Swedish', '70 mins', 55000, 80000, 70000, 200000, 750000, 2150000, 8000000),
  row('Couple Relaxation', '90 mins', 65000, 85000, 80000, 240000, 900000, 2550000, 9500000),
  row('Couple Deep Tissue', '90 mins', 75000, 95000, 90000, 280000, 1050000, 3000000, 10000000),
  row('Couple Hot Stone', '70 mins', 90000, 110000, 100000, 330000, 1250000, 3550000, 10000000),
];

export const SPA_SUBSCRIPTION_NOTE =
  'All subscribed services must be used within the subscription period. Unused subscription will be forfeited, and the hotel will not be held responsible.';

// "Additional notes" on the printed list: nail care and foot treatments
export const SPA_EXTRAS = [
  { service: 'Pedicure', price: 'Soft foot ₦10,000 / Hard foot ₦12,000' },
  { service: 'Pedicure with Foot Massage', price: '₦12,000 / ₦15,000' },
  { service: 'Pedicure, Foot & Back Massage', price: '₦15,000 / ₦18,000' },
  { service: 'Manicure only', price: '₦5,000' },
  { service: 'Manicure & Pedicure', price: '₦15,000' },
  { service: 'Manicure & Pedicure with Foot Massage', price: '₦18,000' },
  { service: 'Manicure & Pedicure with Foot & Back Massage', price: '₦20,000' },
];

export const SPA_CONTACT = {
  phones: [
    { display: '0704 210 9087', tel: '+2347042109087' },
    { display: '0812 313 9279', tel: '+2348123139279' },
  ],
  email: 'reservations@fullmoon-hotels.com',
  address: 'Plot H-1 Fullmoon Avenue, by Akanchawa Road, Housing Area C, New Owerri',
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Fullmoon+Hotels+Housing+Area+C+New+Owerri',
  priceListPdf: '/downloads/spa-zone-price-list.pdf',
};
