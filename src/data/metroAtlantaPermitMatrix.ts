export const PERMIT_MATRIX_LAST_VERIFIED = 'December 20, 2026';

export const PERMIT_DISCLAIMER =
  'Always confirm permit requirements, fees, and inspection steps with your local permitting authority before starting work. Inside city limits, your city usually handles permitting; county rules generally apply to unincorporated areas.';

export interface PermitSourceLink {
  label: string;
  url: string;
}

export interface PermitMatrixRow {
  id: string;
  jurisdiction: string;
  sublabel?: string;
  waterHeater: string;
  sewer: string;
  gasLine: string;
  repiping: string;
  addingFixtures: string;
  likeForLikeFixture: string;
  drainReplacement: string;
  feeNote: string;
  whoMayApply: string;
  additionalNote?: string;
  sources: PermitSourceLink[];
}

export const STATE_BASELINE = {
  licensingLaw:
    'Georgia plumbing licensing is governed by O.C.G.A. Title 43, Chapter 14. The homeowner exemption under O.C.G.A. § 43-14-13(d) covers licensure only for a dwelling the homeowner owns and occupies—local permits and inspections still apply.',
  codeAdoption:
    '2024 International Plumbing Code (IPC) with Georgia Amendments. County pages reviewed state an effective date of January 1, 2026 (note: Georgia DCA pages show conflicting effective-date references, so confirm current edition requirements locally).',
  localAuthority:
    'Georgia deletes IPC Chapter 1 (Administration), meaning permit triggers, application procedures, exemptions, and fees are set locally by each city or county.',
  sources: [
    {
      label: 'GA Board of Plumbers Rules & Regulations (SOS)',
      url: 'https://sos.ga.gov/page/board-plumbers-rules-and-regulations'
    },
    {
      label: 'Georgia DCA Current State Minimum Codes',
      url: 'https://dca.georgia.gov/community-assistance/construction-codes/current-state-minimum-codes-construction'
    }
  ]
};

export const PERMIT_MATRIX_ROWS: PermitMatrixRow[] = [
  {
    id: 'atlanta',
    jurisdiction: 'Atlanta',
    sublabel: 'City',
    waterHeater: 'Yes',
    sewer: 'Yes',
    gasLine: 'Yes',
    repiping: 'Yes — permit under general alter/replace rule',
    addingFixtures: 'Yes',
    likeForLikeFixture:
      'Exempt narrowly (kitchen + bathroom sinks, lavatories, tubs, showers; 1–2 family/duplex only)',
    drainReplacement: 'Yes',
    feeNote: 'Confirm locally (no Atlanta fee published here).',
    whoMayApply: 'Homeowners may submit applications.',
    additionalNote:
      'Apply online through the city permitting portal; note the new ATL OPAL system is scheduled to launch December 21, 2026.',
    sources: [
      {
        label: 'ATL311 Knowledge Article (KB0012499)',
        url: 'https://www.atl311.com/en-US/knowledgearticle/?code=KB0012499'
      },
      {
        label: 'City of Atlanta Online Permits',
        url: 'https://www.atlantaga.gov/doing-business/get-online-permits'
      }
    ]
  },
  {
    id: 'dekalb',
    jurisdiction: 'DeKalb County',
    sublabel: 'Unincorporated',
    waterHeater: 'Fee listed',
    sewer: 'Yes — licensed contractor',
    gasLine: 'Fee listed',
    repiping: 'Confirm locally',
    addingFixtures: 'Per-fixture fees',
    likeForLikeFixture: 'Confirm locally',
    drainReplacement: 'Confirm locally',
    feeNote:
      '2026 schedule: minimum $100 + $20 technology fee; water heater $10; gas $25; sewer $30.',
    whoMayApply: 'Must be submitted by a licensed plumbing contractor.',
    sources: [
      {
        label: 'DeKalb County ePermits Portal',
        url: 'https://epermits.dekalbcountyga.gov/'
      }
    ]
  },
  {
    id: 'cobb',
    jurisdiction: 'Cobb County',
    sublabel: 'Unincorporated',
    waterHeater: 'Yes',
    sewer: 'Yes',
    gasLine: 'Yes',
    repiping: 'Yes — permit under general alter/replace rule',
    addingFixtures: 'Yes',
    likeForLikeFixture: 'Confirm locally',
    drainReplacement: 'Yes',
    feeNote: '2024 schedule: trade permit $80 + $15 technology fee.',
    whoMayApply: 'Plumbing work must be performed by a GA-licensed contractor.',
    sources: [
      {
        label: 'Cobb County Code Sec. 18-27',
        url: 'http://cobbcounty.elaws.us/code/coor_pti_ch18_artii_div1_sec18-27'
      }
    ]
  },
  {
    id: 'gwinnett',
    jurisdiction: 'Gwinnett County',
    sublabel: 'Unincorporated',
    waterHeater: 'Yes',
    sewer: 'Yes',
    gasLine: 'Yes',
    repiping: 'Yes — permit under general alter/replace rule',
    addingFixtures: 'Yes',
    likeForLikeFixture:
      'Yes, except toilet remove-and-reinstall and leak repair without replacement',
    drainReplacement: 'Yes',
    feeNote: 'Confirm locally (no plumbing fee published).',
    whoMayApply: 'Confirm applicant eligibility via the county ZIP-based portal.',
    additionalNote: 'Concealed pipe replacement counts as new work.',
    sources: [
      {
        label: 'Gwinnett County CitizenAccess Portal (ZIP-based)',
        url: 'https://eddspermits.gwinnettcounty.com/CitizenAccess/Welcome.aspx'
      }
    ]
  },
  {
    id: 'clayton',
    jurisdiction: 'Clayton County',
    sublabel: 'Unincorporated',
    waterHeater: 'Yes',
    sewer: 'Yes',
    gasLine: 'Yes',
    repiping: 'Yes — permit under general alter/replace rule',
    addingFixtures: 'Yes',
    likeForLikeFixture:
      'Yes, except toilet remove-and-reinstall and leak repair without replacement',
    drainReplacement: 'Yes',
    feeNote: '2025 application: minimum fee $110, doubled if work is done unpermitted.',
    whoMayApply: 'Homeowners may not perform the gas pressure test.',
    sources: [
      {
        label: 'Clayton County Building Permits',
        url: 'https://www.claytoncountyga.gov/government/community-development/building-permits'
      }
    ]
  },
  {
    id: 'cherokee',
    jurisdiction: 'Cherokee County',
    sublabel: 'Unincorporated',
    waterHeater: 'Yes',
    sewer: 'Yes',
    gasLine: 'Yes',
    repiping: 'Yes — permit under general alter/replace rule',
    addingFixtures: 'Yes',
    likeForLikeFixture: 'Confirm locally',
    drainReplacement: 'Yes',
    feeNote: 'Confirm locally (no plumbing fee published).',
    whoMayApply: 'Confirm locally via the county portal.',
    additionalNote:
      'Emergency rule: a licensed plumber may replace a water heater in an emergency and obtain the permit within 72 hours.',
    sources: [
      {
        label: 'Cherokee County CityView Portal',
        url: 'https://cityview.cherokeega.com/CVProdPortal/Home/'
      }
    ]
  },
  {
    id: 'fayette',
    jurisdiction: 'Fayette County',
    sublabel: 'Unincorporated',
    waterHeater: 'Yes',
    sewer: 'Yes',
    gasLine: 'Yes',
    repiping: 'Yes — permit under general alter/replace rule',
    addingFixtures: 'Yes',
    likeForLikeFixture:
      'Exempt conditionally (sinks/lavatories/faucets at existing locations, no valve/pipe replacement)',
    drainReplacement: 'Yes',
    feeNote: 'Confirm locally (fees omitted here; only schedule located is dated 2012).',
    whoMayApply: 'Confirm locally via Fayette County Building Safety.',
    additionalNote:
      'Emergency permit due next business day. Offers a stand-alone "Water Heater Change" permit class.',
    sources: [
      {
        label: 'Fayette County Stand-Alone Permits',
        url: 'https://fayettecountyga.gov/departments/building_safety/permits/stand_alone_permits.php'
      }
    ]
  },
  {
    id: 'douglas',
    jurisdiction: 'Douglas County',
    sublabel: 'Unincorporated',
    waterHeater: 'Yes',
    sewer: 'Yes',
    gasLine: 'Yes',
    repiping: 'Yes — permit under general alter/replace rule',
    addingFixtures: 'Yes',
    likeForLikeFixture: 'Confirm locally',
    drainReplacement: 'Yes',
    feeNote: '2025 form: minimum fee $20.',
    whoMayApply: 'Confirm locally; submitted via email applications (no online portal).',
    sources: [
      {
        label: 'Douglas County Building Permits & Inspections',
        url: 'https://www.douglascountyga.gov/224/Building-Permits-Inspections'
      }
    ]
  },
  {
    id: 'henry',
    jurisdiction: 'Henry County',
    sublabel: 'Unincorporated',
    waterHeater: 'Confirm locally',
    sewer: 'Confirm locally',
    gasLine: 'Confirm locally',
    repiping: 'Confirm locally',
    addingFixtures: 'Confirm locally',
    likeForLikeFixture: 'Confirm locally',
    drainReplacement: 'Confirm locally',
    feeNote:
      'Confirm locally (fee categories are listed on the county schedule; sources conflict, so no fee amounts are published here).',
    whoMayApply: 'Confirm locally via SagesGov.',
    sources: [
      {
        label: 'Henry County SagesGov Portal',
        url: 'https://www.sagesgov.com/henrycounty-ga'
      }
    ]
  }
];

export const FULTON_COUNTY_NOTE = {
  heading: 'Fulton County (Not in Matrix)',
  body: 'Fulton County permits only the small unincorporated Fulton Industrial Blvd area. For most Fulton County residents, your permitting authority is your city (such as Atlanta, Sandy Springs, Roswell, or Alpharetta).',
  source: {
    label: 'Fulton County New Resident Guide',
    url: 'https://www.fultoncountyga.gov/New-Resident-Guide'
  }
};
