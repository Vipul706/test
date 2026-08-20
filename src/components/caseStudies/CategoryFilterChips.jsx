import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { CATEGORIES } from '../../features/caseStudies/constants'
import { selectCategoryFilter } from '../../features/caseStudies/caseStudiesSelectors'
import { categoryFilterChanged } from '../../features/caseStudies/caseStudiesSlice'

export default function CategoryFilterChips () {
  const dispatch = useDispatch()
  const activeCategory = useSelector(selectCategoryFilter)

  return (
    <div
      role='group'
      aria-label='Filter case studies by category'
      className='flex flex-wrap gap-2'
    >
      {CATEGORIES.map(category => {
        const isActive = category === activeCategory

        return (
          <button
            key={category}
            type='button'
            aria-pressed={isActive}
            onClick={() => dispatch(categoryFilterChanged(category))}
            className={[
              'min-h-[44px] rounded-full px-4 text-sm font-medium transition-colors duration-200',
              'focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2',
              isActive
                ? 'bg-indigo-600 text-white shadow-sm'
                : 'bg-white text-slate-600 ring-1 ring-slate-200 hover:bg-slate-50 hover:text-slate-900'
            ].join(' ')}
          >
            {category}
          </button>
        )
      })}
    </div>
  )
}
