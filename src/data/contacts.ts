export interface ContactLink {
  label: string;
  href: string;
  type?: 'website' | 'email' | 'phone' | 'social';
  showQr?: boolean;
}

export interface ContactEntry {
  id: string;
  name: string;
  description: string;
  logoSrc?: string;
  links: ContactLink[];
  bullets?: string[];
}

export interface ContactSection {
  id: string;
  title: string;
  entries: ContactEntry[];
}

export const contactSections: ContactSection[] = [
  {
    id: 'law-enforcement',
    title: 'Law Enforcement Agencies',
    entries: [
      {
        id: 'cicc',
        name: 'Cybercrime Investigation and Coordinating Center (CICC) & Inter-Agency Response Center (I-ARC)',
        description:
          'The Cybercrime Investigation and Coordinating Center (CICC) is the central coordinating body for cybercrime complaints and referrals under the Department of Information and Communications Technology (DICT). Through the Inter-Agency Response Center (I-ARC), it helps receive, coordinate, and forward reports of online scams and cybercrimes to the proper agencies for investigation and action. Hotline 1326 is available 24/7.',
        logoSrc: 'logos/CICC.jpg',
        links: [
          {
            label: 'CICC Official Website',
            href: 'https://cicc.gov.ph/',
            type: 'website',
            showQr: true,
          },
          {
            label: 'CICC Cybercrime Reporting Page',
            href: 'https://www.cicc.gov.ph/',
            type: 'website',
          },
          {
            label: 'Report via CICC Messenger',
            href: 'https://www.facebook.com/CICCgovph',
            type: 'social',
            showQr: true,
          },
          { label: 'Hotline: 1326 (24/7)', href: 'tel:1326', type: 'phone', showQr: true },
          {
            label: 'I-ARC Smart: 0947 714 7105',
            href: 'tel:+639477147105',
            type: 'phone',
          },
          {
            label: 'I-ARC Globe: 0966 976 5971',
            href: 'tel:+639669765971',
            type: 'phone',
          },
          {
            label: 'I-ARC DITO: 0991 481 4225',
            href: 'tel:+639914814225',
            type: 'phone',
          },
        ],
        bullets: [
          'Walk-in reports are accepted at the CICC Action Center: Studio 7, EDSA corner Scout Borromeo, Quezon City.',
        ],
      },
      {
        id: 'pnp-acg',
        name: 'Philippine National Police Anti-Cybercrime Group (PNP-ACG)',
        description:
          'The Philippine National Police Anti-Cybercrime Group (PNP ACG) is the unit responsible for investigating cyber-related crimes such as hacking, phishing, online scams, cyber libel, identity theft, online harassment, and other similar offenses. It works to track down offenders, gather digital evidence, and support the prosecution of cybercrime cases.',
        logoSrc: 'logos/PNP ACG.png',
        links: [
          {
            label: 'PNP Anti-Cybercrime Group',
            href: 'https://pnpacg.ph/',
            type: 'website',
            showQr: true,
          },
          {
            label: 'PNP Anti-Cybercrime Group Facebook page',
            href: 'https://www.facebook.com/PNPACG',
            type: 'social',
          },
          {
            label: 'PNP-ACG Contact Page',
            href: 'https://pnpacg.ph/contact-us/',
            type: 'website',
          },
        ],
        bullets: [
          'Locate the Regional Anti-Cybercrime Unit (RACU) for your region, then report the incident using their hotline or email.',
          'Each RACU also has response teams for different areas within the region, so report to the appropriate team for a faster, more local response.',
        ],
      },
      {
        id: 'nbi-ccd',
        name: 'National Bureau of Investigation Cybercrime Division (NBI-CCD)',
        description:
          'The National Bureau of Investigation Cybercrime Division (NBI-CCD) handles complex and high-profile cybercrime cases. It conducts in-depth investigations and digital forensics to help identify offenders, gather strong evidence, and support the prosecution of serious cybercrime incidents.',
        logoSrc: 'logos/NBI.jpg',
        links: [
          {
            label: 'NBI Official Website',
            href: 'https://nbi.gov.ph/',
            type: 'website',
            showQr: true,
          },
          {
            label: 'NBI Cybercrime Division Complaint',
            href: 'https://nbi.gov.ph/',
            type: 'website',
          },
          { label: 'ccd@nbi.gov.ph', href: 'mailto:ccd@nbi.gov.ph', type: 'email' },
        ],
      },
      {
        id: 'doj-ooc',
        name: 'Department of Justice Office of Cybercrime (DOJ-OOC)',
        description:
          'The Department of Justice – Office of Cybercrime (DOJ-OOC) is responsible for handling the prosecution and legal coordination of cybercrime cases in the Philippines. Created under Republic Act No. 10175 or the Cybercrime Prevention Act of 2012, it works with law enforcement agencies to ensure proper case processing, build legal action, and support the successful prosecution of cybercrime offenders.',
        logoSrc: 'logos/DOJ OOC.jpg',
        links: [
          {
            label: 'DOJ Office of Cybercrime',
            href: 'https://www.doj.gov.ph/',
            type: 'website',
            showQr: true,
          },
          {
            label: 'Office of Cybercrime',
            href: 'https://www.facebook.com/DOJOfficeofCybercrime',
            type: 'social',
          },
          {
            label: '(+632) 8523 8481',
            href: 'tel:+63285238481',
            type: 'phone',
            showQr: true,
          },
          { label: '(+632) 523 8482', href: 'tel:+6325238482', type: 'phone' },
          { label: '(+632) 523 6826', href: 'tel:+6325236826', type: 'phone' },
          { label: 'cybercrime@doj.gov.ph', href: 'mailto:cybercrime@doj.gov.ph', type: 'email' },
        ],
        bullets: [
          'Call these numbers for cybercrime incident reporting and guidance.',
        ],
      },
      {
        id: 'ntc',
        name: 'National Telecommunications Commission (NTC)',
        description:
          'The National Telecommunications Commission (NTC) handles reports about lost or stolen mobile phones, text spam, and scam messages. You can call, email, or use the official NTC pages below. These pages open on the NTC website because they cannot be shown inside this toolkit.',
        logoSrc: 'logos/NTC.png',
        links: [
          { label: 'Hotline: 1682', href: 'tel:1682', type: 'phone', showQr: true },
          {
            label: 'consumer@ntc.gov.ph',
            href: 'mailto:consumer@ntc.gov.ph',
            type: 'email',
          },
          {
            label: 'NTC official website',
            href: 'https://ntc.gov.ph/',
            type: 'website',
            showQr: true,
          },
          {
            label: 'NTC INMS reporting portal',
            href: 'https://inms.ntc.gov.ph/home',
            type: 'website',
            showQr: true,
          },
          {
            label: 'Report a lost or stolen cellphone',
            href: 'https://ntc.gov.ph/loss-stolen-cellphone/',
            type: 'website',
            showQr: true,
          },
          {
            label: 'Report text spam',
            href: 'https://ntc.gov.ph/text-spam-spam-report/',
            type: 'website',
            showQr: true,
          },
          {
            label: 'Kontra Text step-by-step guide (PDF)',
            href: 'https://ntc.gov.ph/wp-content/uploads/2023/kontra_text_scam/STEP%20BY%20STEP%20KONTRATEXT.pdf',
            type: 'website',
          },
        ],
      },
      {
        id: 'npc',
        name: 'National Privacy Commission (NPC)',
        description:
          'The National Privacy Commission (NPC) is the agency that protects your personal data and privacy in the Philippines. It handles cases like data breaches, identity misuse, and the unauthorized sharing or exposure of personal information. The NPC helps make sure that your private information is handled safely and properly by companies, organizations, and individuals.',
        logoSrc: 'logos/NPC.jpg',
        links: [
          {
            label: 'National Privacy Commission',
            href: 'https://privacy.gov.ph/',
            type: 'website',
          },
          {
            label: 'complaints@privacy.gov.ph',
            href: 'mailto:complaints@privacy.gov.ph',
            type: 'email',
          },
          {
            label: '(+63) 2 5322 1322 Local 114 or 115',
            href: 'tel:+63253221322',
            type: 'phone',
          },
          { label: '+63 970 818 0555 (Smart)', href: 'tel:+639708180555', type: 'phone' },
          { label: '+63 905 506 1478 (Globe)', href: 'tel:+639055061478', type: 'phone' },
          {
            label: 'National Privacy Commission',
            href: 'https://www.facebook.com/npcgovph',
            type: 'social',
          },
        ],
      },
    ],
  },
  {
    id: 'financial',
    title: 'Financial Agencies',
    entries: [
      {
        id: 'bsp',
        name: 'Bangko Sentral ng Pilipinas (BSP)',
        description:
          'The Bangko Sentral ng Pilipinas (BSP) is the central bank of the Philippines. It handles complaints and reports involving financial fraud in banks, e-wallets, online banking, InstaPay, and PesoNet. The BSP helps make sure that financial institutions follow rules and that users are protected from scams and unauthorized transactions.',
        logoSrc: 'logos/BSP.jpg',
        links: [
          {
            label: 'Bangko Sentral ng Pilipinas',
            href: 'https://www.bsp.gov.ph/',
            type: 'website',
          },
          { label: 'bspmail@bsp.gov.ph', href: 'mailto:bspmail@bsp.gov.ph', type: 'email' },
          {
            label: 'Bangko Sentral ng Pilipinas Facebook Page',
            href: 'https://www.facebook.com/BangkoSentralngPilipinas',
            type: 'social',
          },
        ],
      },
      {
        id: 'sec',
        name: 'Securities and Exchange Commission (SEC)',
        description:
          'The Securities and Exchange Commission (SEC) is the agency that regulates investments and companies in the Philippines. It handles reports about online investment scams, illegal lending apps, and fake or fraudulent investment schemes. The SEC helps protect people from scams that involve investing or borrowing money online.',
        logoSrc: 'logos/SCC.png',
        links: [
          {
            label: 'Securities and Exchange Commission Philippines',
            href: 'https://www.sec.gov.ph/',
            type: 'website',
          },
          {
            label: 'Securities and Exchange Commission Philippines',
            href: 'https://www.facebook.com/SECPhilippines',
            type: 'social',
          },
        ],
      },
    ],
  },
  {
    id: 'mental-health',
    title: 'Mental Health Support Organizations',
    entries: [
      {
        id: 'ncmh',
        name: 'National Center for Mental Health (NCMH) Crisis Hotline',
        description:
          'Provides 24/7 free, compassionate, and confidential support for individuals in emotional distress or crisis.',
        logoSrc: 'logos/NCMH.jpg',
        links: [
          { label: '1553 (nationwide toll-free)', href: 'tel:1553', type: 'phone' },
          { label: '0917 899 8726 (Globe/TM)', href: 'tel:+639178998726', type: 'phone' },
          { label: '0908 639 2672 (Smart/SUN/TNT)', href: 'tel:+639086392672', type: 'phone' },
          {
            label: 'NCMH Crisis Hotline',
            href: 'https://www.facebook.com/ncmhcrisis',
            type: 'social',
          },
        ],
      },
      {
        id: 'in-touch',
        name: 'In Touch Community Services Crisis Line',
        description:
          'Provides confidential, 24/7 counseling and crisis support through trained volunteers.',
        logoSrc: 'logos/InTouch.png',
        links: [
          { label: '+632 8893 7603', href: 'tel:+63288937603', type: 'phone' },
          { label: '+63 919 056 0709', href: 'tel:+639190560709', type: 'phone' },
          { label: '+63 917 800 1123', href: 'tel:+639178001123', type: 'phone' },
          { label: '+63 922 893 8944', href: 'tel:+639228938944', type: 'phone' },
          {
            label: 'ITCS Appointment Booking Form',
            href: 'https://www.in-touch.org/',
            type: 'website',
          },
          {
            label: 'In Touch Community Services',
            href: 'https://www.in-touch.org/',
            type: 'website',
          },
          {
            label: 'In Touch Community Services',
            href: 'https://www.facebook.com/InTouchCS',
            type: 'social',
          },
        ],
      },
      {
        id: 'hopeline',
        name: 'HOPELINE Philippines',
        description:
          'Offers 24/7 crisis intervention and emotional support for depression, suicide, and mental health concerns.',
        logoSrc: 'logos/HOPEline.jpg',
        links: [
          { label: '0917 558 4673', href: 'tel:+639175584673', type: 'phone' },
          { label: 'Hopeline PH', href: 'https://www.facebook.com/hopelineph', type: 'social' },
        ],
      },
      {
        id: 'pgh',
        name: 'Philippine General Hospital (PGH) – Psychiatry Department',
        description:
          'Provides psychiatric consultations and behavioral medicine services.',
        logoSrc: 'logos/PGH.jpg',
        links: [
          {
            label: 'Psychiatry and Behavioral Medicine | Philippine General Hospital',
            href: 'https://pgh.gov.ph/',
            type: 'website',
          },
          {
            label: 'UP-PGH Department of Psychiatry & Behavioral Medicine',
            href: 'https://www.facebook.com/UPPGHPsychiatry',
            type: 'social',
          },
        ],
      },
    ],
  },
  {
    id: 'pwd-allies',
    title: 'PWD Allies, Advocacy Groups, and Support Organizations',
    entries: [
      {
        id: 'pending',
        name: 'Coming Soon',
        description:
          'Content for PWD allies, advocacy groups, and support organizations is pending and will be added when verified details are available.',
        links: [],
      },
    ],
  },
];
