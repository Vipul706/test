import { createSelector } from '@reduxjs/toolkit'

export const selectCaseStudyItems = state => state.caseStudies.items
export const selectCaseStudiesStatus = state => state.caseStudies.status
export const selectCaseStudiesError = state => state.caseStudies.error
export const selectCaseStudyFilters = state => state.caseStudies.filters
export const selectCategoryFilter = state => state.caseStudies.filters.category
export const selectSearchQuery = state => state.caseStudies.filters.query

export const selectFilteredCaseStudies = createSelector(
  [selectCaseStudyItems, selectCaseStudyFilters],
  (items, { category, query }) => {
    const term = query.trim().toLowerCase()

    return items.filter(item => {
      const matchesCategory = category === 'All' || item.category === category
      if (!matchesCategory) return false
      if (!term) return true

      return (
        item.title.toLowerCase().includes(term) ||
        item.summary.toLowerCase().includes(term)
      )
    })
  }
)

export const selectVisibleCount = createSelector(
  [selectFilteredCaseStudies],
  filtered => filtered.length
)

export const selectHasActiveFilters = createSelector(
  [selectCaseStudyFilters],
  ({ category, query }) => category !== 'All' || query.trim() !== ''
)
