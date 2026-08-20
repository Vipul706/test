const LATENCY_MS = 800
const FAILURE_RATE = 0.15

const CASE_STUDIES = [
  {
    id: 'cs-01',
    title: 'Fleet Telemetry Dashboard',
    category: 'Web',
    summary:
      'Real-time vehicle tracking for a logistics operator, streaming 12k events per minute into a React dashboard.',
    year: 2024
  },
  {
    id: 'cs-02',
    title: 'Clinic Booking App',
    category: 'Mobile',
    summary:
      'Cross-platform appointment booking with offline-first sync, cutting no-shows by a third.',
    year: 2023
  },
  {
    id: 'cs-03',
    title: 'Invoice Extraction Engine',
    category: 'AI',
    summary:
      'Document pipeline that reads scanned invoices and posts them to the client ledger without manual entry.',
    year: 2025
  },
  {
    id: 'cs-04',
    title: 'Carbon Credit Registry',
    category: 'Blockchain',
    summary:
      'On-chain registry with audit trails for retired credits, built for a sustainability marketplace.',
    year: 2024
  },
  {
    id: 'cs-05',
    title: 'Retail Storefront Rebuild',
    category: 'Web',
    summary:
      'Migrated a legacy storefront to a component-driven architecture and halved time to first purchase.',
    year: 2022
  },
  {
    id: 'cs-06',
    title: 'Field Inspection Toolkit',
    category: 'Mobile',
    summary:
      'Photo-first inspection app for site engineers working in low-connectivity environments.',
    year: 2025
  },
  {
    id: 'cs-07',
    title: 'Support Triage Assistant',
    category: 'AI',
    summary:
      'Routes inbound tickets by intent and urgency, giving agents a drafted first reply.',
    year: 2024
  },
  {
    id: 'cs-08',
    title: 'Escrow Settlement Layer',
    category: 'Blockchain',
    summary:
      'Smart-contract escrow for a property platform, with fallback dispute handling.',
    year: 2023
  },
  {
    id: 'cs-09',
    title: 'Warehouse Ops Console',
    category: 'Web',
    summary:
      'Pick-and-pack console with keyboard-driven workflows for high-throughput warehouse staff.',
    year: 2025
  },
  {
    id: 'cs-10',
    title: 'Demand Forecast Service',
    category: 'AI',
    summary:
      'Weekly demand forecasts per SKU, surfaced to planners as ranked reorder suggestions.',
    year: 2022
  }
]

/**
 * Resolves with the case studies after ~800ms, rejects ~15% of the time.
 * Accepts an AbortSignal so an in-flight request can be cancelled on retry or unmount.
 */
export function fetchCaseStudies ({ signal } = {}) {
  return new Promise((resolve, reject) => {
    if (signal?.aborted) {
      reject(new DOMException('Aborted', 'AbortError'))
      return
    }

    const timer = setTimeout(() => {
      if (Math.random() < FAILURE_RATE) {
        reject(new Error('Network failed'))
      } else {
        resolve(CASE_STUDIES)
      }
    }, LATENCY_MS)

    signal?.addEventListener('abort', () => {
      clearTimeout(timer)
      reject(new DOMException('Aborted', 'AbortError'))
    })
  })
}
