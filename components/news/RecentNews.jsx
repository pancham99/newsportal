"use client";

import useFetch from '../../hooks/useFetch';
import { base_api_url } from "../../config/config"
import NewsCard from './items/NewsCard';

const RecentNews = () => {

    const { data } = useFetch(`${base_api_url}/api/news/recent/news`)
    const recent = data?.recentNews || []

    return (
        <div className="w-full">
            <div className="pl-2">
                <div className='grid grid-cols-1 gap-y-1 mt-3'>
                    {
                        recent?.slice(0,6).map((item, i) => <NewsCard news={item} key={i} />)
                    }
                </div>
            </div>
        </div>
    )
}

export default RecentNews
