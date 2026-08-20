import React, { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import {
  fetchCaseStudies,
  filtersCleared
} from '../../features/caseStudies/caseStudiesSlice'
import {
  selectCaseStudiesError,
  selectCaseStudiesStatus,
  selectCaseStudyFilters,
  selectFilteredCaseStudies,
  selectHasActiveFilters,
  selectVisibleCount
} from '../../features/caseStudies/caseStudiesSelectors'
import { STATUS } from '../../features/caseStudies/constants'
import { useFadeOnChange } from '../../hooks/useFadeOnChange'
import CategoryFilterChips from './CategoryFilterChips'
import CaseStudySearch from './CaseStudySearch'
import CaseStudyCard from './CaseStudyCard'
import CaseStudiesSkeleton from './CaseStudiesSkeleton'
import StatePanel from './StatePanel'

export default function CaseStudiesSection () {
  const dispatch = useDispatch()
  const status = useSelector(selectCaseStudiesStatus)
  const error = useSelector(selectCaseStudiesError)
  const caseStudies = useSelector(selectFilteredCaseStudies)
  const visibleCount = useSelector(selectVisibleCount)
  const hasActiveFilters = useSelector(selectHasActiveFilters)
  const filters = useSelector(selectCaseStudyFilters)

  const isFading = useFadeOnChange(`${filters.category}|${filters.query}`)

  useEffect(() => {
    const promise = dispatch(fetchCaseStudies())
    return () => promise.abort()
  }, [dispatch])

  const isLoading = status === STATUS.IDLE || status === STATUS.LOADING

  return (
    <section
      id='case-studies'
      className='w-full bg-slate-50 py-16 sm:py-20'
      aria-labelledby='case-studies-heading'
    >
      <div className='mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8'>
        <header className='max-w-2xl'>
          <p className='text-sm font-semibold uppercase tracking-wide text-indigo-600'>
            Case studies
          </p>
          <h2
            id='case-studies-heading'
            className='mt-2 text-3xl font-bold text-slate-900 sm:text-4xl'
          >
            Work we have shipped
          </h2>
          <p className='mt-3 text-base text-slate-600'>
            Filter by discipline or search to find projects close to yours.
          </p>
        </header>

        <div className='mt-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between'>
          <CategoryFilterChips />
          <CaseStudySearch />
        </div>

        {status === STATUS.SUCCEEDED && (
          <p className='mt-4 text-sm text-slate-500' aria-live='polite'>
            Showing {visibleCount} {visibleCount === 1 ? 'project' : 'projects'}
          </p>
        )}

        <div className='mt-8'>
          {isLoading && <CaseStudiesSkeleton />}

          {status === STATUS.FAILED && (
            <StatePanel
              tone='error'
              title='Case studies did not load'
              description={error || 'Network failed'}
              action={
                <button
                  type='button'
                  onClick={() => dispatch(fetchCaseStudies())}
                  className='min-h-[44px] rounded-full bg-rose-600 px-6 text-sm font-semibold text-white transition hover:bg-rose-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-rose-500 focus-visible:ring-offset-2'
                >
                  Try again
                </button>
              }
            />
          )}

          {status === STATUS.SUCCEEDED && visibleCount === 0 && (
            <StatePanel
              title='No projects match these filters'
              description='Try a different category, or clear the filters to see everything.'
              action={
                hasActiveFilters && (
                  <button
                    type='button'
                    onClick={() => dispatch(filtersCleared())}
                    className='min-h-[44px] rounded-full bg-slate-900 px-6 text-sm font-semibold text-white transition hover:bg-slate-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-slate-500 focus-visible:ring-offset-2'
                  >
                    Clear filters
                  </button>
                )
              }
            />
          )}

          {status === STATUS.SUCCEEDED && visibleCount > 0 && (
            <div
              className={`grid grid-cols-1 gap-6 transition-opacity duration-200 md:grid-cols-2 lg:grid-cols-3 ${
                isFading ? 'opacity-0' : 'opacity-100'
              }`}
            >
              {caseStudies.map(caseStudy => (
                <CaseStudyCard key={caseStudy.id} {...caseStudy} />
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
