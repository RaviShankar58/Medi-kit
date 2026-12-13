import { Building, Building2, Factory, HardHat, School } from 'lucide-react'

import { legalSources } from '@/data/legalSources'
import type { IndustriesIntro, IndustrySegment } from '@/features/industries/types'

/**
 * Industries (PRD FR-I1–I5). One panel template, five segments.
 *
 * LEGAL WORDING: every "what applies" line is taken from verified facts with a source.
 * Founder and a lawyer to confirm before launch, in particular:
 * - The Factories Act, 1948 and the BOCW Act, 1996 were repealed on 21 Nov 2025; the OSH Code,
 *   2020 is in force. Do not cite the repealed Acts as current law.
 * - OSH (Central) Rules, 2026, Rule 54 applies only where the central government is the
 *   appropriate government; states notify their own rules for most private establishments.
 * - The rules do NOT require expiry checks for ordinary first-aid boxes. Never claim they do.
 * - Residential societies have no general legal mandate; frame as duty of care.
 * - "Who is responsible" lines are practical descriptions, not legal opinions.
 */

export const industriesIntro: IndustriesIntro = {
  eyebrow: 'Industries',
  title: 'What applies to your site, and how we help',
  description:
    'Choose your sector to see the rules or guidance that apply, the risks we plan for and the kit we would start from.',
}

export const industrySegments: readonly IndustrySegment[] = [
  {
    id: 'schools',
    label: 'Schools & Colleges',
    ctaNoun: 'school or college',
    icon: School,
    focus: false,
    status: 'Advisory guidelines, with a Supreme Court direction to implement',
    whatApplies:
      'The Ministry of Education’s Guidelines on School Safety and Security (2021) say every school should have a basic medicine or first-aid kit, with emergency medical numbers, including ambulance services, on display. Its checklist also asks whether first-aid medicines are periodically checked for expiry. The guidelines are advisory, but in September 2024 the Supreme Court directed States and Union Territories to implement them. The NDMA’s School Safety Policy Guidelines (2016) also list a first-aid box in the school disaster-management kit.',
    sources: [
      legalSources.schoolSafety,
      legalSources.supremeCourtSchoolSafety,
      legalSources.ndmaSchoolSafety,
    ],
    whoIsResponsible:
      'School management, usually through the principal and a teacher or nurse given charge of health and safety.',
    typicalRisks: [
      'Falls, cuts and grazes in playgrounds and corridors',
      'Sprains and strains during sports',
      'Fainting, dehydration and heat exhaustion',
      'Minor burns and splashes in laboratories',
    ],
    recommendedKit: 'basic',
    howWeHelp: [
      'Kits placed where they are needed: the medical room, labs and sports areas',
      'Medicines checked for expiry on every visit, with the record kept for you',
      'A QR on every kit, so staff can see what is inside and how to use it',
      'A quarterly report for your management and for inspection visits',
    ],
  },
  {
    id: 'offices',
    label: 'Corporate Offices',
    ctaNoun: 'office',
    icon: Building2,
    focus: false,
    status: 'Depends on your state',
    whatApplies:
      'Depends on your state. Many state Shops and Establishments Acts require first-aid facilities; for example, section 20 of the Maharashtra Shops and Establishments Act, 2017 applies where 10 or more workers are employed. The OSH Code, 2020 can also reach establishments with 10 or more workers, but the central rules made under it (Rule 54) cover only specific sectors.',
    sources: [legalSources.maharashtraShops, legalSources.oshCode],
    whoIsResponsible:
      'The employer, usually through the admin, facilities or HR team at each location.',
    typicalRisks: [
      'Slips, trips and falls on stairs and wet floors',
      'Cuts and minor burns in pantries and cafeterias',
      'Headaches, acidity and dehydration during long workdays',
      'Sudden illness, such as fainting or chest pain',
    ],
    recommendedKit: 'standard',
    howWeHelp: [
      'Kits sized to the headcount on each floor or wing',
      'One plan and one quarterly report across all your locations',
      'Refills requested from the kit’s QR between scheduled visits',
      'You pay only for the items your teams use',
    ],
  },
  {
    id: 'factories',
    label: 'Factories & Industry',
    ctaNoun: 'factory',
    icon: Factory,
    focus: false,
    status: 'Required under the OSH Code, 2020',
    whatApplies:
      'The Factories Act, 1948 was repealed on 21 November 2025; factories now come under the Occupational Safety, Health and Working Conditions Code, 2020. Section 24 requires adequate first-aid boxes or cupboards with contents readily accessible during all working hours, and provides for an ambulance room where more than 500 workers are ordinarily employed.',
    keyPoints: {
      intro:
        'For factories in the central sphere, Rule 54 of the OSH (Central) Rules, 2026 adds the detail below. States notify their own rules for most private factories.',
      items: [
        'At least one fully equipped box in every department or section, and more where a department has over 200 employees',
        'Each box in the charge of a worker or supervisor holding a first-aid certificate, in every shift',
        'A notice showing first-aid details, the person in charge and the nearest hospitals',
        'At least 33% of workers trained in first aid, with a refresher every 3 years',
      ],
    },
    sources: [legalSources.oshCode, legalSources.oshCentralRules],
    whoIsResponsible:
      'The employer, usually through the factory manager and the safety officer for each shift.',
    typicalRisks: [
      'Cuts and lacerations from machinery and sharp edges',
      'Burns from heat, chemicals and electrical faults',
      'Eye injuries from dust, chips and splashes',
      'Crush injuries, sprains and suspected fractures',
    ],
    recommendedKit: 'industrial',
    howWeHelp: [
      'Kits configured to the Annexure I contents list and your state’s rules',
      'Boxes sized for each department and shift, restocked before items run out',
      'A kit register with batch and expiry for every item, ready for inspection',
      'Quarterly compliance reports for labour inspections and audits',
    ],
    dutyNote:
      'A kit does not replace trained people: certified first-aiders on every shift remain the employer’s duty.',
  },
  {
    id: 'construction',
    label: 'Construction Sites',
    ctaNoun: 'construction site',
    icon: HardHat,
    focus: false,
    status: 'Required under the OSH Code, 2020',
    whatApplies:
      'The Building and Other Construction Workers Act, 1996 was repealed on 21 November 2025; construction work now comes under the Occupational Safety, Health and Working Conditions Code, 2020. Section 24 requires adequate first-aid boxes or cupboards with contents readily accessible during all working hours, and provides for an ambulance room on a construction site where more than 500 workers are ordinarily employed.',
    keyPoints: {
      intro:
        'For construction work in the central sphere, Rule 54 of the OSH (Central) Rules, 2026 adds the detail below. States notify their own rules for most other sites.',
      items: [
        'First-aid boxes in adequate numbers, readily accessible during working hours',
        'Each box in the charge of a worker or supervisor holding a first-aid certificate, in every shift',
        'A notice showing first-aid details, the person in charge and the nearest hospitals',
        'At least 33% of workers trained in first aid, with a refresher every 3 years',
      ],
    },
    sources: [legalSources.oshCode, legalSources.oshCentralRules],
    whoIsResponsible:
      'The employer carrying out the work, usually the main contractor, through the site in-charge and safety officer.',
    typicalRisks: [
      'Falls from height, ladders and scaffolding',
      'Cuts, punctures and crush injuries from tools and materials',
      'Heat exhaustion and dehydration',
      'Eye injuries from dust and flying debris',
    ],
    recommendedKit: 'industrial',
    howWeHelp: [
      'Kits sized to each site’s workforce and the work under way',
      'On-demand refills from the kit’s QR, between scheduled visits',
      'A kit register for every site, ready for inspection',
      'Quarterly reports across all your active sites',
    ],
    dutyNote:
      'A kit does not replace trained people: certified first-aiders on every shift remain the employer’s duty.',
  },
  {
    id: 'residential',
    label: 'Residential Complexes',
    ctaNoun: 'residential complex',
    icon: Building,
    focus: false,
    status: 'No general legal mandate',
    whatApplies:
      'There is no general legal requirement for a residential society to keep a first-aid kit. The National Building Code, 2016 asks for a first-aid box in refuge areas, which only buildings taller than 24 m have, and the Code binds only where local building bye-laws adopt it. For most societies, a stocked kit is part of a duty of care to residents, staff and contractors.',
    sources: [legalSources.nationalBuildingCode],
    whoIsResponsible:
      'The managing committee or residents’ welfare association, often through the facility manager.',
    typicalRisks: [
      'Falls in common areas, stairwells and parking',
      'Injuries in the gym, pool and play areas',
      'Cuts and burns among staff and contractors doing maintenance',
      'Sudden illness, especially among older residents',
    ],
    recommendedKit: 'standard',
    howWeHelp: [
      'Kits at the gate, clubhouse, gym or pool, where people will look first',
      'A QR guide anyone can use, including guards and housekeeping staff',
      'You pay only for the items used',
      'A quarterly report for the committee and residents',
    ],
  },
]

export const industriesDisclaimer =
  'This is general information, not legal advice. Requirements vary by state and establishment; we confirm what applies during a site assessment.'
