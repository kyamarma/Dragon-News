import React from 'react';
import Marquee from 'react-fast-marquee';

const LatestNews = () => {
    return (
        <div className='flex items-center gap-5 bg-base-200 p-3'>
            <p className='text-base-100 bg-secondary px-3 py-2'>Latest</p>
            <Marquee className='flex  gap-5' pauseOnHover={true} speed={60}>
                <p className='font-bold'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Ullam id animi at, quia laborum iste nulla impedit voluptates debitis rem, sequi officiis sit excepturi! Et nostrum a dolor esse! Neque?</p>
                <p className='font-bold'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Ullam id animi at, quia laborum iste nulla impedit voluptates debitis rem, sequi officiis sit excepturi! Et nostrum a dolor esse! Neque?</p>
                <p className='font-bold'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Ullam id animi at, quia laborum iste nulla impedit voluptates debitis rem, sequi officiis sit excepturi! Et nostrum a dolor esse! Neque?</p>
            </Marquee>
        </div>
    );
};

export default LatestNews;