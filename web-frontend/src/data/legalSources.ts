import type { SourceRef } from '@/types/content'

/**
 * Legal citations, shared by every section that makes a legal claim (Industries, Kits, Market,
 * FAQ) so the same law is always cited the same way. A lawyer must confirm all legal content
 * before launch.
 *
 * - schoolSafety has no URL: the ministry PDF (dsel.education.gov.in/.../2021-10/guidelines_sss.pdf)
 *   returned 404 in Nov 2026. Add a working official link once one is confirmed.
 * - The India Code link refuses automated requests; check it in a browser.
 */
export const legalSources = {
  oshCode: {
    label: 'Occupational Safety, Health and Working Conditions Code, 2020, s.24',
    url: 'https://www.indiacode.nic.in/bitstream/123456789/22041/1/2020-37.pdf',
    year: '2020',
  },
  oshCentralRules: {
    label: 'OSH (Central) Rules, 2026, Rule 54 & Annexure I',
    url: 'https://prsindia.org/files/bills_acts/bills_parliament/2026/Occupational_Safety_Rules,%202026.pdf',
    year: '2026',
  },
  schoolSafety: {
    label: 'Ministry of Education, Guidelines on School Safety and Security, para 5.10(b)',
    year: '2021',
  },
  supremeCourtSchoolSafety: {
    label: 'Supreme Court of India, Bachpan Bachao Andolan v. Union of India, WP(C) 558/2019',
    url: 'https://api.sci.gov.in/supremecourt/2019/7671/7671_2019_9_21_56028_Order_24-Sep-2024.pdf',
    year: '2024',
  },
  ndmaSchoolSafety: {
    label: 'NDMA, School Safety Policy Guidelines',
    year: '2016',
  },
  maharashtraShops: {
    label: 'Maharashtra Shops and Establishments Act, 2017, s.20',
    year: '2017',
  },
  nationalBuildingCode: {
    label: 'National Building Code of India, 2016, Part 4, Annex E-4(f)',
    year: '2016',
  },
} as const satisfies Record<string, SourceRef>
