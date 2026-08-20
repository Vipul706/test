import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import {
  activeFeatureToggled,
  selectActiveFeatureId,
  selectFeatures
} from '../../features/whyChooseUs/whyChooseUsSlice'
import FeatureCard from './FeatureCard'

export default function WhyChooseUs () {
  const dispatch = useDispatch()
  const features = useSelector(selectFeatures)
  const activeFeatureId = useSelector(selectActiveFeatureId)

  return (
    <section
      id='why-choose-us'
      className='w-full bg-white py-16 sm:py-20'
      aria-labelledby='why-choose-us-heading'
    >
      <div className='mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8'>
        <header className='mx-auto max-w-2xl text-center'>
          <h2
            id='why-choose-us-heading'
            className='text-3xl font-bold text-slate-900 sm:text-4xl'
          >
            Why Choose Us
          </h2>
          <p className='mt-3 text-base text-slate-600'>
            The reasons teams keep bringing us their hardest builds.
          </p>
        </header>

        <div className='mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4'>
          {features.map(feature => (
            <FeatureCard
              key={feature.id}
              title={feature.title}
              desc={feature.desc}
              isActive={feature.id === activeFeatureId}
              onSelect={() => dispatch(activeFeatureToggled(feature.id))}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
