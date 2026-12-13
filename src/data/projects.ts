// SAMPLE DATA. Prices, units, yields and dates are placeholders until Predmet sends real figures.
export type Unit = {
  id: string; type: 'Apartment' | 'Villa' | 'Townhouse'; beds: number; area: number;
  floor?: number; price: number; status: 'Available' | 'Reserved' | 'Sold';
};
export type Project = {
  slug: string; name: string; area: string; kind: string; img: string; imgNote: string;
  priceFrom: number; stage: string; completion: string; ownership: string;
  progress: number; unitsTotal: number; summary: string; units: Unit[];
  yieldEst: string; adr: number; occupancy: number;
};

const u = (id: string, type: Unit['type'], beds: number, area: number, price: number, status: Unit['status'], floor?: number): Unit =>
  ({ id, type, beds, area, price, status, floor });

export const projects: Project[] = [
  {
    slug: 'cemagi', name: 'Predmet Cemagi', area: 'Cemagi, Badung', kind: 'Apartments by the ocean',
    img: 'img/cemagi.jpg', imgNote: 'Render', priceFrom: 104000, stage: 'Under construction',
    completion: 'Q4 2027', ownership: 'Leasehold, 30 years + extension', progress: 45, unitsTotal: 48,
    summary: 'A five-storey residence with green terraces, a short walk from the black-sand beach. Studios and one-bedroom apartments designed for short-term rental, with management by the Predmet team after handover.',
    yieldEst: '9–11%', adr: 120, occupancy: 72,
    units: [
      u('A-104', 'Apartment', 0, 32, 104000, 'Available', 1),
      u('A-112', 'Apartment', 0, 34, 109000, 'Reserved', 1),
      u('A-207', 'Apartment', 1, 48, 148000, 'Available', 2),
      u('A-215', 'Apartment', 1, 52, 156000, 'Available', 2),
      u('A-302', 'Apartment', 1, 52, 162000, 'Sold', 3),
      u('A-318', 'Apartment', 1, 56, 171000, 'Available', 3),
      u('A-405', 'Apartment', 2, 78, 238000, 'Available', 4),
      u('A-501', 'Apartment', 2, 96, 312000, 'Reserved', 5),
    ],
  },
  {
    slug: 'kabakaba', name: 'Predmet Kabakaba Village', area: 'Kaba-Kaba, Tabanan', kind: 'Villa village',
    img: 'img/kabakaba.jpg', imgNote: 'Render', priceFrom: 189000, stage: 'Under construction',
    completion: 'Q2 2027', ownership: 'Leasehold, 30 years + extension', progress: 60, unitsTotal: 36,
    summary: 'A gated village of two- and three-bedroom villas among rice fields, with a shared pool and a reception. Built for families who split the year between Bali and home.',
    yieldEst: '8–10%', adr: 210, occupancy: 65,
    units: [
      u('V-03', 'Villa', 2, 110, 189000, 'Available'),
      u('V-08', 'Villa', 2, 118, 199000, 'Sold'),
      u('V-14', 'Villa', 3, 160, 265000, 'Available'),
      u('V-21', 'Villa', 3, 172, 279000, 'Reserved'),
    ],
  },
  {
    slug: 'resort', name: 'Predmet Resort', area: 'Bali', kind: 'Resort villas on the river',
    img: 'img/resort.jpg', imgNote: 'Render', priceFrom: 245000, stage: 'Pre-sale',
    completion: 'Q1 2028', ownership: 'Leasehold, 30 years + extension', progress: 10, unitsTotal: 24,
    summary: 'Villas with private pools around a resort core: restaurant, spa and concierge. Hotel-style operation with a guaranteed management standard.',
    yieldEst: '10–12%', adr: 320, occupancy: 68,
    units: [
      u('R-02', 'Villa', 1, 85, 245000, 'Available'),
      u('R-07', 'Villa', 2, 130, 335000, 'Available'),
      u('R-11', 'Villa', 3, 190, 455000, 'Available'),
    ],
  },
];

export const money = (n: number) => '$' + n.toLocaleString('en-US');
export const beds = (b: number) => (b === 0 ? 'Studio' : `${b} bed`);
export const left = (p: Project) => p.units.filter((x) => x.status === 'Available').length;
