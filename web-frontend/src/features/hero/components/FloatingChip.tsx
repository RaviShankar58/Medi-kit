// TEMPORARILY REMOVED (2026-12-13): kept, commented out, until the code is on GitHub; then delete.
// The two glass notifications that floated beside the hero phone. To bring them back, uncomment
// this file and the block marked in WhatsAppDemo.tsx.
//
// import type { ReactNode } from 'react'
//
// import { cn } from '@/lib/utils'
//
// interface FloatingChipProps {
//   icon: ReactNode
//   title: string
//   detail?: string
//   className?: string
// }
//
// /** A small glass notification that floats beside the hero visual. */
// export function FloatingChip({ icon, title, detail, className }: FloatingChipProps) {
//   return (
//     <div
//       className={cn(
//         'absolute z-10 flex max-w-[14rem] items-center gap-3 rounded-2xl glass-strong py-2.5 pr-4 pl-2.5',
//         className,
//       )}
//     >
//       <span
//         aria-hidden="true"
//         className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-linear-to-b from-brand-500 to-brand-700 text-white shadow-[0_6px_16px_-8px_var(--color-brand-700)] [&_svg]:size-[1.125rem]"
//       >
//         {icon}
//       </span>
//       <p className="flex min-w-0 flex-col">
//         <span className="text-[0.8125rem] leading-tight font-semibold text-foreground">
//           {title}
//         </span>
//         {detail ? (
//           <span className="mt-0.5 text-xs leading-tight text-muted-foreground">{detail}</span>
//         ) : null}
//       </p>
//     </div>
//   )
// }

export {}
