import React from 'react'
import RatingButton from './RatingButton';
import iconStar from '../assets/images/icon-star.svg'

export default function RatingCard({ selected, handleSelectRating, handleSubmit }) {
  const ratings = [1, 2, 3, 4, 5];

  return (
    <main className='min-h-screen flex justify-center items-center'>
      <section 
  style={{ background: 'radial-gradient(circle at top, #232A34, #181E27)' }}
  className='rounded-3xl p-8 max-w-sm w-full flex flex-col gap-6'
>
        <img src={iconStar} alt="Star icon" className='p-3 rounded-full bg-grey-900 w-10 h-10' />
        <div className='flex flex-col gap-3'>
          <h1 className='text-white text-2xl font-bold'>How did we do?</h1>
          <p className='text-grey-500 text-sm leading-relaxed'>
            Please let us know how we did with your support request. All feedback is appreciated
            to help us improve our offering!
          </p>
        </div>
        <div className='flex justify-between'>
          {ratings.map((value) => (
            <RatingButton
              key={value}
              value={value}
              selected={selected}
              onClick={() => handleSelectRating(value)}
            />
          ))}
        </div>
        <button
          type='submit'
          onClick={handleSubmit}
          className='bg-orange-500 text-grey-950 text-bold rounded-full py-3 text-sm font-bold tracking-widest uppercase hover:bg-white  transition-colors'
        >
          Submit
        </button>
      </section>
    </main>
  )
}