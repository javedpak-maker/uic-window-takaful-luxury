import type {
  ClaimGuide,
  NetworkFacility,
  ShariahCertificate,
  ShariahReport,
  ShariahScholar,
  TakafulProduct,
  WPPageContent,
} from '../types/takaful';

export const UIC_BRAND = {
  name: 'UIC Window Takaful',
  legalName: 'The United Insurance Company of Pakistan Ltd. — Window Takaful Operations',
  arabicName: 'التكافل الإسلامي — المتحدة للتأمين',
  uan: import.meta.env.VITE_UAN_DISPLAY || '111 000 014',
  whatsapp: import.meta.env.VITE_WHATSAPP_NUMBER || '923001110014',
  email: 'takaful@uicwindowtakaful.com',
  headOffice: 'UIG House 1, Upper Mall, Lahore, Pakistan',
  secpLicense: 'SECP Window Takaful Authorization — Licensed under Takaful Rules 2012',
  ifsRating: 'AA+ (PACRA / VIS Institutional Strength)',
};

export const FALLBACK_PRODUCTS: TakafulProduct[] = [
  {
    id: 101,
    slug: 'motor-takaful',
    title: 'Motor Takaful',
    arabicTitle: 'تكافل المركبات',
    subtitle: 'Comprehensive & Theft Protection',
    category: 'Personal',
    icon: 'motor',
    shortDescription:
      'Complete Riba-free protection for private cars and commercial fleets against accidental damage, theft, snatching, and third-party liability.',
    heroSummary:
      'Grounded in the Waqf-Wakalah model, UIC Motor Takaful shields your vehicle through a dedicated Participants’ Takaful Fund (PTF) backed by nationwide authorized workshops and rapid digital survey.',
    waqfPoolNote:
      'Your contribution enters the Motor PTF Waqf Pool strictly invested in Shariah-compliant Islamic instruments, with annual halal surplus sharing eligibility.',
    startingContribution: 'From 1.85% p.a.',
    highlights: [
      'Accidental damage, fire, external explosion & natural perils',
      'Full theft, armed snatching & total loss settlement',
      '24/7 satellite tracker integration & nationwide workshop network',
      'Third-party bodily injury & property damage coverage',
      'Zero depreciation add-on for vehicles up to 3 years old',
    ],
    coverageMatrix: [
      { benefit: 'Accidental Own Damage', standard: 'Covered', premier: 'Covered (Zero Dep.)' },
      { benefit: 'Theft & Armed Snatching', standard: 'Covered', premier: 'Covered + Tracker Discount' },
      { benefit: 'Riot, Strike & Terrorism', standard: 'Optional', premier: 'Included' },
      { benefit: 'Flood, Hail & Natural Calamities', standard: 'Covered', premier: 'Covered' },
      { benefit: 'Third-Party Liability', standard: 'Up to PKR 1,000,000', premier: 'Up to PKR 2,500,000' },
      { benefit: '24/7 Roadside & Towing Assist', standard: 'Major Cities', premier: 'Nationwide Priority' },
    ],
    exclusions: [
      'Driving without a valid Pakistani driving license or under the influence of intoxicants.',
      'Consequential loss, mechanical/electrical breakdown, or normal wear and tear.',
      'Use of a private vehicle for racing, pace-making, or unauthorized commercial hire.',
      'War, nuclear perils, or willful misrepresentation of material facts.',
    ],
    claimSteps: [
      'Notify UIC Takaful 24/7 Helpline (UAN 111 000 014) or submit via Digital Claim Portal within 24 hours.',
      'Instant digital inspection or certified surveyor appointment at your preferred workshop.',
      'Fast-track workshop repair authorization & direct settlement from the Waqf PTF.',
    ],
    faqs: [
      {
        question: 'How is Motor Takaful different from conventional car insurance?',
        answer:
          'Motor Takaful eliminates Riba (interest), Gharar (excessive uncertainty), and Maysir (gambling). Participants contribute as Tabarru into a Waqf pool managed by UIC as Wakeel, and any net surplus may be shared back with claim-free participants.',
      },
      {
        question: 'Is a tracker mandatory for all vehicles?',
        answer:
          'Trackers are required only for high-value or specific risk-category vehicles; installing an approved tracker also unlocks a preferential contribution rate.',
      },
    ],
  },
  {
    id: 102,
    slug: 'health-family-takaful',
    title: 'Health & Family Takaful',
    arabicTitle: 'تكافل الصحة والأسرة',
    subtitle: 'Cashless Hospitalization',
    category: 'Family',
    icon: 'health',
    shortDescription:
      'Dignified, cashless inpatient & surgical care across 400+ premier panel hospitals in Pakistan for individuals, families, and corporate teams.',
    heroSummary:
      'Safeguard your loved ones with ethical Islamic healthcare protection. Enjoy seamless cashless admissions, maternity benefits, and specialized critical illness support backed by Shariah governance.',
    waqfPoolNote:
      'Contributions sustain the Family Health Waqf Fund, uniting participants in mutual compassion (Ta’awun) during medical emergencies.',
    startingContribution: 'From PKR 14,500 / yr',
    highlights: [
      'Cashless hospitalization at 400+ premier panel hospitals nationwide',
      'ICU, surgical procedures, diagnostics & pre/post hospitalization',
      'Maternity & newborn care packages for family plans',
      'Dedicated 24/7 medical concierge & digital Takaful health card',
      'No-claim halal surplus participation & seamless renewal',
    ],
    coverageMatrix: [
      { benefit: 'Annual Hospitalization Limit', standard: 'PKR 500,000', premier: 'PKR 2,000,000' },
      { benefit: 'Room Entitlement', standard: 'Semi-Private', premier: 'Private / Executive Suite' },
      { benefit: 'Pre & Post Hospitalization (30 days)', standard: 'Included', premier: 'Included' },
      { benefit: 'Daycare Surgeries & Diagnostics', standard: 'Included', premier: 'Included' },
      { benefit: 'Maternity & Specialized Care', standard: 'Optional Rider', premier: 'Up to PKR 250,000' },
      { benefit: 'Emergency Accidental Outpatient', standard: 'Included', premier: 'Included' },
    ],
    exclusions: [
      'Pre-existing conditions during the initial waiting period unless covered under a corporate group scheme.',
      'Cosmetic surgery, elective dental procedures (unless resulting from accidental injury).',
      'Experimental or non-recognized medical treatments.',
    ],
    claimSteps: [
      'Present your UIC Window Takaful Health Card & CNIC at any panel hospital admission desk.',
      'Hospital obtains instant online pre-authorization from UIC Takaful Medical Desk.',
      'Receive cashless treatment; for non-panel emergencies, submit bills within 30 days for direct reimbursement.',
    ],
    faqs: [
      {
        question: 'Can I include my parents in the Family Takaful plan?',
        answer:
          'Yes, our Senior Care & Family Takaful options extend dignified hospitalization protection to parents up to age 70 upon standard medical underwriting.',
      },
    ],
  },
  {
    id: 103,
    slug: 'hajj-umrah-travel-takaful',
    title: 'Hajj, Umrah & Travel Takaful',
    arabicTitle: 'تكافل الحج والعمرة والسفر',
    subtitle: 'Sacred Pilgrimage & Global Travel',
    category: 'Pilgrimage & Global',
    featured: true,
    icon: 'travel',
    shortDescription:
      'Purpose-built Shariah-compliant protection for pilgrims visiting Makkah & Madinah, alongside Schengen & worldwide travelers.',
    heroSummary:
      'Embark on your sacred journey of Hajj or Umrah—or travel globally—with absolute spiritual and financial peace of mind. 100% Shariah-certified emergency medical, evacuation, baggage, and flight delay coverage.',
    waqfPoolNote:
      'Designed under direct Shariah Advisor supervision so your sacred pilgrimage remains completely free of Riba and conventional insurance contracts.',
    startingContribution: 'From PKR 3,200 / trip',
    highlights: [
      'Tailored Hajj & Umrah Medical Emergency Cover in Saudi Arabia',
      'Schengen Embassy-approved Visa Travel Takaful Certificates',
      'Emergency medical evacuation & repatriation of mortal remains',
      'Checked baggage loss, passport loss & flight delay compensation',
      'Instant digital certificate issuance via email & WhatsApp',
    ],
    coverageMatrix: [
      { benefit: 'Emergency Medical & Hospitalization', standard: 'USD 25,000', premier: 'USD 100,000 (Schengen+)' },
      { benefit: 'Makkah & Madinah Pilgrim Assist', standard: '24/7 Multilingual', premier: '24/7 VIP Multilingual' },
      { benefit: 'Medical Evacuation & Repatriation', standard: 'Actual Cost', premier: 'Actual Cost' },
      { benefit: 'Loss of Passport & Travel Docs', standard: 'USD 300', premier: 'USD 500' },
      { benefit: 'Checked Baggage Loss / Delay', standard: 'Up to USD 500', premier: 'Up to USD 1,200' },
      { benefit: 'Trip Cancellation / Flight Delay', standard: 'Covered', premier: 'Enhanced Limits' },
    ],
    exclusions: [
      'Travel undertaken against medical advice or specifically for seeking medical treatment abroad.',
      'Loss of unattended valuables or cash not reported to local authorities within 24 hours.',
      'Participation in hazardous professional sports unless specifically endorsed.',
    ],
    claimSteps: [
      'Contact our 24/7 International Assistance Desk immediately during an overseas medical emergency.',
      'Provide your Digital Takaful Certificate number and passport details for cashless hospital coordination.',
      'For baggage or delay claims, upload airline PIR/confirmation directly through our Claims Portal.',
    ],
    faqs: [
      {
        question: 'Is UIC Travel Takaful accepted by Schengen embassies?',
        answer:
          'Yes. Our Schengen & Worldwide Travel Takaful certificates meet all EU Visa Code requirements (EUR 30,000+ medical & repatriation coverage) and are issued with instant QR verification.',
      },
      {
        question: 'Can I purchase Hajj/Umrah Takaful for elderly family members?',
        answer:
          'Yes, dedicated senior pilgrimage plans are available with tailored medical emergency limits for pilgrims up to age 80.',
      },
    ],
  },
  {
    id: 104,
    slug: 'fire-property-takaful',
    title: 'Fire & Property Takaful',
    arabicTitle: 'تكافل الحريق والممتلكات',
    subtitle: 'Home & Commercial Sanctuaries',
    category: 'Commercial',
    icon: 'property',
    shortDescription:
      'Safeguard residences, factories, warehouses, and commercial plazas against fire, lightning, explosion, earthquake, and allied perils.',
    heroSummary:
      'Protect the fruits of your labor with institutional-grade Shariah property protection. From private residences to industrial manufacturing plants, UIC Window Takaful offers comprehensive reinstatement cover.',
    waqfPoolNote:
      'Backed by A-rated Retakaful treaties with leading international Islamic Retakaful operators for seamless high-value capacity.',
    startingContribution: 'From 0.12% p.a.',
    highlights: [
      'Fire, lightning, domestic & industrial explosion coverage',
      'Earthquake, storm, tempest, flood & inundation extensions',
      'Riot, strike, malicious damage & impact damage protection',
      'Business Interruption (Loss of Profit) Takaful option',
      'Dedicated risk engineering surveys for industrial facilities',
    ],
    coverageMatrix: [
      { benefit: 'Fire & Lightning', standard: 'Covered', premier: 'Covered (Reinstatement)' },
      { benefit: 'Earthquake & Volcanic Eruption', standard: 'Optional', premier: 'Included' },
      { benefit: 'Atmospheric Disturbance & Flood', standard: 'Optional', premier: 'Included' },
      { benefit: 'Riot, Strike & Malicious Damage', standard: 'Optional', premier: 'Included' },
      { benefit: 'Burglary & Contents Protection', standard: 'Optional', premier: 'Included' },
      { benefit: 'Business Interruption Cover', standard: 'N/A', premier: 'Up to 12 Months' },
    ],
    exclusions: [
      'Spontaneous combustion or fermentation unless resulting in actual fire.',
      'War, invasion, civil war, or nuclear radiation.',
      'Loss of cash, bullion, or manuscripts unless explicitly scheduled.',
    ],
    claimSteps: [
      'Secure the premises and notify UIC Window Takaful Claims Desk immediately.',
      'Accredited loss adjusters conduct an expedited on-site assessment.',
      'Interim on-account payments available for major industrial losses to restore operations swiftly.',
    ],
    faqs: [
      {
        question: 'Does this cover Islamic home financing properties?',
        answer:
          'Yes, UIC Window Takaful is on the approved panel of major Islamic banks in Pakistan for Musharakah and Diminishing Musharakah property protection.',
      },
    ],
  },
  {
    id: 105,
    slug: 'marine-cargo-takaful',
    title: 'Marine & Cargo Takaful',
    arabicTitle: 'تكافل الشحن البحري والبري',
    subtitle: 'Import, Export & Inland Transit',
    category: 'Commercial',
    icon: 'marine',
    shortDescription:
      'End-to-end Shariah transit protection for sea, air, and overland shipments under Institute Cargo Clauses (A, B, and C).',
    heroSummary:
      'Empower your international trade with bank-accepted Marine Takaful certificates. Covering imports, exports, and inland logistics across Pakistan and global shipping corridors with instant LC documentation.',
    waqfPoolNote:
      'Fully compliant with Islamic trade finance (Murabaha / Salam / Istisna) requirements of all Pakistani and international Islamic banks.',
    startingContribution: 'Custom Trade Rates',
    highlights: [
      'Institute Cargo Clauses (A) All-Risk, (B), and (C) coverage',
      'Sea freight, air cargo, courier, and inland rail/road transit',
      'Instant digital Marine Cover Notes for Islamic Bank LCs',
      'War & Strikes Clauses (Cargo) extensions available',
      'Global Lloyd’s & international average adjuster survey network',
    ],
    coverageMatrix: [
      { benefit: 'Institute Cargo Clause (A) All Risks', standard: 'Optional', premier: 'Included' },
      { benefit: 'Sea, Air & Overland Multimodal', standard: 'Covered', premier: 'Warehouse-to-Warehouse' },
      { benefit: 'General Average & Salvage Charges', standard: 'Covered', premier: 'Covered' },
      { benefit: 'War & Strikes Extension', standard: 'Optional', premier: 'Included' },
      { benefit: 'Open Marine Policy Facility', standard: 'Single Shipment', premier: 'Annual Open Cover' },
    ],
    exclusions: [
      'Insufficiency or unsuitability of packing or preparation of the subject matter.',
      'Inherent vice, ordinary leakage, or loss caused by delay.',
      'Willful misconduct of the participant.',
    ],
    claimSteps: [
      'Lodge notice with port authorities/carriers and alert UIC Marine Claims upon discovering shortage or damage.',
      'Appoint approved marine surveyor at destination port or warehouse.',
      'Submit Bill of Lading, Commercial Invoice, Packing List & Survey Report for rapid settlement.',
    ],
    faqs: [
      {
        question: 'How quickly can I get a Marine Takaful Certificate for a bank LC?',
        answer:
          'Corporate open-cover clients can generate verified Marine Takaful certificates within minutes through our trade desk.',
      },
    ],
  },
  {
    id: 106,
    slug: 'engineering-corporate-takaful',
    title: 'Engineering & Corporate Takaful',
    arabicTitle: 'التكافل الهندسي والمؤسسي',
    subtitle: 'Infrastructure, Machinery & Projects',
    category: 'Corporate',
    icon: 'engineering',
    shortDescription:
      'Specialized Islamic risk protection for Contractors All Risk (CAR), Erection All Risk (EAR), Machinery Breakdown, and Energy projects.',
    heroSummary:
      'Built for Pakistan’s infrastructure builders, energy producers, and industrial leaders. Our Engineering Takaful portfolio delivers tailored technical underwriting and world-class Retakaful treaties.',
    waqfPoolNote:
      'Structured with dedicated corporate Retakaful capacity to protect mega-projects while upholding strict Shariah governance.',
    startingContribution: 'Project-Specific',
    highlights: [
      'Contractors All Risk (CAR) & Erection All Risk (EAR)',
      'Machinery Breakdown & Electronic Equipment Takaful',
      'Boiler & Pressure Vessel explosion coverage',
      'Contractors Plant & Machinery (CPM) nationwide fleet cover',
      'Dedicated engineering risk surveyors & bespoke project endorsements',
    ],
    coverageMatrix: [
      { benefit: 'Contractors / Erection All Risk', standard: 'Material Damage', premier: 'MD + Third-Party + ALOP' },
      { benefit: 'Machinery Breakdown', standard: 'Covered', premier: 'Covered + Loss of Profit' },
      { benefit: 'Electronic Equipment & Data Media', standard: 'Hardware', premier: 'Hardware + Increased Cost' },
      { benefit: 'Site Clearance & Debris Removal', standard: '10% Limit', premier: 'Up to 20% Limit' },
      { benefit: 'Maintenance Period Extension', standard: '6 Months', premier: '12–24 Months' },
    ],
    exclusions: [
      'Faulty design, defective material, or bad workmanship (unless resulting damage is endorsed).',
      'Penalties for delay, lack of performance, or liquidated damages under contract.',
      'Inventory shortages discovered only during periodic stocktaking.',
    ],
    claimSteps: [
      'Immediate notification to UIC Engineering Claims Division and preservation of damaged components.',
      'Specialist engineering loss adjuster assessment and root-cause verification.',
      'Structured settlement aligned with project milestones and replacement schedules.',
    ],
    faqs: [
      {
        question: 'Can UIC Window Takaful underwrite large EPC and CPEC-scale infrastructure projects?',
        answer:
          'Yes. Supported by AA+ institutional strength and premier international Retakaful treaties, we provide substantial treaty and facultative capacity for mega-projects.',
      },
    ],
  },
];

export const SHARIAH_BOARD: ShariahScholar[] = [
  {
    name: 'Mufti Irshad Ahmad Aijaz',
    arabicName: 'المفتي إرشاد أحمد إعجاز',
    role: 'Shariah Advisor & Chairman Supervisory Committee',
    credentials: 'Takhassus fil Ifta (Jamia Darul Uloom Karachi), MBA',
    bio: 'Renowned Pakistani Islamic finance jurist and Shariah scholar guiding Takaful Waqf-Wakalah architecture, investment screening, and annual Shariah compliance audits.',
  },
  {
    name: 'Mufti Muhammad Hassaan Kaleem',
    arabicName: 'المفتي محمد حسان كليم',
    role: 'Senior Shariah Supervisory Scholar',
    credentials: 'Shahadat-ul-Aalamiyyah, Takhassus fil Fiqh al-Muamalat',
    bio: 'Specializes in Islamic commercial jurisprudence, Retakaful structuring, and ethical surplus distribution methodologies in accordance with AAOIFI & SECP standards.',
  },
  {
    name: 'Dr. Mufti Muhammad Najeeb Khan',
    arabicName: 'الدكتور المفتي محمد نجيب خان',
    role: 'Shariah Governance & Audit Specialist',
    credentials: 'PhD Islamic Banking & Finance, Shariah Auditor',
    bio: 'Oversees ongoing Shariah internal audit protocols, fund segregation between Shareholders’ Fund (SHF) and Participants’ Takaful Fund (PTF), and product certification.',
  },
];

export const OFFICIAL_SHARIAH_CERTIFICATE: ShariahCertificate = {
  id: 'UIC-WT-SC-2026-01',
  title: 'Certificate of Shariah Compliance — Window Takaful Operations',
  referenceNo: 'UIC/WTO/SH-CERT/2026-014',
  issuedDate: 'January 2026 (Valid & Renewed Annually)',
  authority: 'Shariah Advisor — UIC Window Takaful Operations (SECP Takaful Rules 2012)',
  summary:
    'We hereby certify that the Waqf Deed, Participant Membership Documents (PMDs), Wakalah Fee structure, Retakaful arrangements, and Shariah-compliant investment avenues of The United Insurance Company of Pakistan Ltd. — Window Takaful Operations have been reviewed and found in full conformity with the principles of Islamic Shariah.',
  scope: [
    'Strict segregation of Participants’ Takaful Fund (Waqf PTF) from Operator’s Fund (OPF)',
    '100% Riba-free Islamic banking & Sukuk investment screening',
    'Transparent Wakalah-Waqf model free from Gharar and Maysir',
    'Annual independent Shariah Compliance Review & External Shariah Audit',
  ],
  signatory: 'Office of the Shariah Advisor, UIC Window Takaful Operations',
};

export const SHARIAH_REPORTS: ShariahReport[] = [
  {
    id: 'rep-1',
    year: '2025',
    title: 'Annual Shariah Compliance Review Report 2025',
    type: 'Shariah Review Report',
    fileSize: '1.4 MB PDF',
    publishedAt: 'March 2026',
  },
  {
    id: 'rep-2',
    year: '2025',
    title: 'Audited Window Takaful Financial Statements (PTF & OPF)',
    type: 'Financial Statement',
    fileSize: '3.1 MB PDF',
    publishedAt: 'March 2026',
  },
  {
    id: 'rep-3',
    year: '2024',
    title: 'Participants’ Takaful Fund (PTF) Waqf Deed & Rules',
    type: 'Waqf Deed',
    fileSize: '980 KB PDF',
    publishedAt: 'January 2024',
  },
  {
    id: 'rep-4',
    year: '2024',
    title: 'Annual Shariah Compliance Review Report 2024',
    type: 'Shariah Review Report',
    fileSize: '1.2 MB PDF',
    publishedAt: 'March 2025',
  },
];

export const CLAIM_GUIDES: ClaimGuide[] = [
  {
    category: 'Motor Takaful Claims',
    icon: 'motor',
    turnaround: '24–72 Hours Approval',
    documents: [
      'Duly filled Motor Takaful Claim Form',
      'Copy of Participant Membership Document (PMD) & CNIC',
      'Valid Driving License of the driver at the time of incident',
      'Repair estimate from authorized workshop / FIR (for theft)',
    ],
  },
  {
    category: 'Health & Family Claims',
    icon: 'health',
    turnaround: 'Instant Cashless / 7 Days Reimbursement',
    documents: [
      'UIC Takaful Health Card & CNIC (Cashless at Panel Hospital)',
      'Original Hospital Discharge Summary & Itemized Bills (Reimbursement)',
      'Diagnostic lab reports & attending physician prescriptions',
    ],
  },
  {
    category: 'Hajj, Umrah & Travel Claims',
    icon: 'travel',
    turnaround: '24/7 International Desk',
    documents: [
      'Digital Travel Takaful Certificate & Passport entry/exit stamps',
      'Overseas hospital medical report & original receipts',
      'Airline Property Irregularity Report (PIR) for baggage loss',
    ],
  },
  {
    category: 'Property, Marine & Engineering',
    icon: 'property',
    turnaround: 'Immediate Loss Adjuster Dispatch',
    documents: [
      'Written claim intimation with incident chronology & photographs',
      'Surveyor / Loss Adjuster inspection report',
      'Commercial Invoice, Bill of Lading / Repair BOQ as applicable',
    ],
  },
];

export const NETWORK_FACILITIES: NetworkFacility[] = [
  {
    name: 'UIC Window Takaful Head Office',
    city: 'Lahore',
    type: 'Regional Branch',
    address: 'UIG House 1, Upper Mall, Lahore, Pakistan',
    phone: 'UAN 111 000 014',
  },
  {
    name: 'Shaukat Khanum & Doctors Hospital Panel Desk',
    city: 'Lahore',
    type: 'Panel Hospital',
    address: 'Johar Town / Canal Bank, Lahore',
    phone: '24/7 Health Desk: 111 000 014',
  },
  {
    name: 'Aga Khan & South City Panel Network',
    city: 'Karachi',
    type: 'Panel Hospital',
    address: 'Stadium Road & Clifton, Karachi',
    phone: '24/7 Health Desk: 111 000 014',
  },
  {
    name: 'Shifa International Panel Desk',
    city: 'Islamabad',
    type: 'Panel Hospital',
    address: 'Sector H-8/4, Islamabad',
    phone: '24/7 Health Desk: 111 000 014',
  },
  {
    name: 'Toyota & Honda Authorized Takaful Workshops',
    city: 'Nationwide',
    type: 'Authorized Workshop',
    address: 'Lahore, Karachi, Islamabad, Faisalabad, Multan & Peshawar',
    phone: 'Motor Survey Desk: 111 000 014',
  },
  {
    name: 'Karachi Corporate Takaful Hub',
    city: 'Karachi',
    type: 'Regional Branch',
    address: 'I.I. Chundrigar Road, Karachi, Pakistan',
    phone: 'UAN 111 000 014',
  },
];

export const FALLBACK_PAGES: Record<string, WPPageContent> = {
  'about-us': {
    slug: 'about-us',
    title: 'Our Heritage & Sacred Mandate',
    arabicSubtitle: 'الأمانة والتكافل المؤسسي',
    excerpt:
      'Built upon the decades-long institutional strength of The United Insurance Company of Pakistan Ltd., UIC Window Takaful Operations brings museum-grade integrity and pure Shariah governance to Islamic protection.',
    sections: [
      {
        heading: 'Institutional Strength Since 1959',
        body: 'The United Insurance Company of Pakistan Ltd. (UIC) stands among Pakistan’s most respected general insurance institutions. Through its SECP-licensed Window Takaful Operations, UIC extends this AA+ institutional resilience to participants seeking 100% Shariah-compliant mutual protection.',
      },
      {
        heading: 'The Sacred Waqf-Wakalah Architecture',
        body: 'Unlike conventional risk-transfer contracts, UIC Window Takaful establishes an irrevocable Participants’ Takaful Fund (Waqf) governed by an independent Shariah Advisor. UIC acts strictly as Wakeel (manager) for a transparent fee, ensuring zero Riba, zero Gharar, and zero Maysir across every contribution and investment.',
      },
      {
        heading: 'Nationwide Presence, Human Compassion',
        body: 'Headquartered at UIG House 1, Upper Mall, Lahore, with over 100 branches and digital touchpoints across Pakistan, we unite classical Islamic ethics of Ta’awun (mutual assistance) with instant modern digital servicing.',
      },
    ],
  },
};
