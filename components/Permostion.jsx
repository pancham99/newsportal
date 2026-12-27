'use client';

import React from 'react';
import useFetch from '../hooks/useFetch';
import bgimage from '../assets/image.jpeg';
import { base_api_url } from "../config/config"

const Permostion = () => {
    const { data } = useFetch(`${base_api_url}/api/banner/getall`);
    const permostion = data?.banners || [];

    // ⬇️ Find banner that is active
    const bannerItem = permostion?.find(
        item => (item.status === 'active' || item.status === 'Approved') && item.status !== 'deactive' && item.status !== 'pending' && item.image
    );

 
    const bannerImage = bannerItem?.image || (typeof bgimage === 'string' ? bgimage : bgimage?.src);

    return (
        <div
            className='h-[350px] w-full hidden lg:block py-4 mb-4'
            style={{
                backgroundImage: `url(${bannerImage})`,
                backgroundSize: 'cover',
                backgroundRepeat: 'no-repeat',
            }}
        >
            <div className='relative z-10 px-8 py-14'>
                <div className='flex justify-center lg:justify-start items-center flex-wrap'>
                    {/* Banner content here */}
                </div>
            </div>
        </div>
    );
};

export default Permostion;
