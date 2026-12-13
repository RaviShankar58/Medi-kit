import { CalendarX2, FileX, PackageOpen } from 'lucide-react'

import type { ProblemContent } from '@/features/problem/types'

/**
 * The buyer's problem, framed as questions. Every figure in `evidence` is narrowly worded and
 * sourced; do not generalise one beyond what was measured.
 */
export const problemContent: ProblemContent = {
  eyebrow: 'The problem',
  title: 'The kit is on the wall. Is it ready?',
  description:
    'A first-aid kit is bought once, mounted on a wall and left alone. Nobody owns the refills, the expiry dates or the records, until the day someone needs them.',
  questionsLabel: 'Questions to ask about your first-aid kits',
  questions: [
    { id: 'expiry', text: 'When did someone last check the expiry dates?' },
    { id: 'refill', text: 'Who refills the box after an incident?' },
    { id: 'inspector', text: 'What will you show the inspector?' },
  ],
  failureModesLabel: 'Three ways a first-aid kit fails',
  failureModes: [
    {
      id: 'empty',
      icon: PackageOpen,
      tone: 'alert',
      title: 'Empty',
      summary: 'Used in an incident and never refilled.',
      body: 'Bandages and antiseptic get used up and nobody replaces them. The next person who opens the box finds it half empty.',
    },
    {
      id: 'expired',
      icon: CalendarX2,
      tone: 'alert',
      title: 'Expired',
      summary: 'Medicines and dressings quietly past date.',
      body: 'Expiry dates are printed small and rarely checked. Nobody notices until the day an item is needed.',
    },
    {
      id: 'unrecorded',
      icon: FileX,
      tone: 'warning',
      title: 'Unrecorded',
      summary: 'No log or report to show anyone.',
      body: 'There is no record of checks, refills or usage. When an inspector or auditor asks, there is nothing to hand over.',
    },
  ],
  evidenceLabel: 'What the data shows',
  evidence: [
    {
      figure: '13%',
      statement:
        'A 2026 social audit of government schools in Una district, Himachal Pradesh, found expired medicines in 13% of the schools audited.',
      sources: [
        {
          label: 'HPU social audit of Una district government schools, reported by Amar Ujala',
          year: '2026',
        },
      ],
    },
    {
      // Para 2.3. "Medical box" is the AIIMS-recommended box; some stations may have had an
      // older first-aid box, so keep "AIIMS-recommended" and do not show this as a percentage.
      figure: '441 of 512',
      statement:
        'CAG auditors jointly inspected 512 sampled non-suburban railway stations and found 441 with neither an emergency medical room nor an AIIMS-recommended medical box.',
      sources: [
        {
          label: 'Comptroller and Auditor General of India, Report No. 31 of 2026 (Railways)',
          year: '2026',
          url: 'https://cag.gov.in/webroot/uploads/download_audit_report/2026/31-of-2026_English-06a7d64c80a81c8.50673742.pdf',
        },
      ],
    },
    {
      // Table 4.2. Sites in Dehradun and Udham Singh Nagar; fieldwork Oct 2022 to Mar 2023. The
      // report does not say what was wrong with the boxes: keep "not equipped as specified".
      figure: '17 of 19',
      statement:
        'A CAG audit jointly inspected 19 construction sites in Uttarakhand. At 17, the first-aid boxes were not equipped as the state’s rules specify; the other 2 had no first-aid box at all.',
      sources: [
        {
          label:
            'Comptroller and Auditor General of India, Report No. 6 of 2024, Government of Uttarakhand (tabled February 2025)',
          url: 'https://cag.gov.in/uploads/download_audit_report/2024/9_Chapter-4-067b72307cace64.33307163.pdf',
        },
      ],
    },
    {
      // Tables 8(b) and 8(c). Five states/UTs sent no 2023 data, so keep "reported".
      figure: '1,090',
      statement:
        'Factories registered under the Factories Act reported 1,090 fatal injuries in 2023, and a further 2,949 workers with non-fatal injuries.',
      sources: [
        {
          label: 'DGFASLI, Ministry of Labour & Employment, Standard Reference Note 2024',
          url: 'https://dgfasli.gov.in/public/Admin/Cms/AllPdf//685e62eb37da23.32721872.pdf',
        },
      ],
    },
  ],
  lead: {
    statement: 'A first-aid box is only as good as the last time someone checked it.',
    followUp: 'With BasicKit, that check is our job, on a fixed schedule.',
  },
}
