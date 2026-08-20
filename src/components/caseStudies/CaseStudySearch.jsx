import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { selectSearchQuery } from '../../features/caseStudies/caseStudiesSelectors'
import { searchQueryChanged } from '../../features/caseStudies/caseStudiesSlice'

export default function CaseStudySearch () {
  const dispatch = useDispatch()
  const query = useSelector(selectSearchQuery)

  return (
    <div className='w-full sm:max-w-xs'>
      <label htmlFor='case-study-search' className='sr-only'>
        Search case studies
      </label>
      <input
        id='case-study-search'
        type='search'
        value={query}
        placeholder='Search projects'
        onChange={event => dispatch(searchQueryChanged(event.target.value))}
        className='min-h-[44px] w-full rounded-full border border-slate-200 bg-white px-4 text-sm text-slate-900 placeholder:text-slate-400 transition focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/30'
      />
    </div>
  )
}
