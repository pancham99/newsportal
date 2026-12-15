'use client';

import React, { useEffect, useState } from 'react';
import bgimage from '../assets/image.jpeg';
import { base_api_url } from "../config/config"
import ReactPlayer from "react-player";
import Title from './Title';
import Image from 'next/image';

const VideoAdvertisement = ({
    width = '50%',
    height = '10%',
    controls = true,
    playing = false,
    loop = false,
    muted = false,
}) => {
    const [permostion, setPermostion] = useState([]);
    const [hasMounted, setHasMounted] = useState(false);

    const advertisement = permostion?.filter(
        item => item?.videotype === 'advertisement' && item?.status !== 'deactive'
    );

    const get_permostion = async () => {
        try {
            const res = await fetch(`${base_api_url}/api/video/getall`);
            const data = await res.json();

            setPermostion(data?.data);
        } catch (error) {
            console.log(error);
        }
    };

    useEffect(() => {
        setHasMounted(true);
        get_permostion();
    }, []);

    if (!hasMounted) return null;
    if (!advertisement) return null;

    return (
        <div className="">
            <div className='gap-2'>
                {advertisement?.length > 0 ? (
                    <div className='space-y-5 '>
                        {
                            advertisement?.slice(0, 3).map((item, index) => (
                                <div key={index} className='flex flex-col w-full h-full rounded-md gap-4 p-4' >
                                    <ReactPlayer
                                        url={item?.videos}
                                        width={width}
                                        height={height}
                                        controls={controls}
                                        playing={playing}
                                        loop={loop}
                                        muted={muted}
                                        style={{ borderRadius: "12px", overflow: "hidden" }}
                                    />
                                </div>
                            ))
                        }
                    </div>

                ) : (
                    <div className='flex justify-center items-center h-full'>
                        {/* <p>No advertisement available</p> */}

                        <div className="bg-white p-3 rounded-sm">
                            <p className="text-xs text-gray-400 text-center mb-1">Advertisement</p>
                            <a
                                href="https://www.hostinger.com/in/self-hosted-n8n?utm_source=google&utm_medium=cpc&utm_id=22643775581&utm_campaign=Intent-VAC-DemandGen-VPS-OS|NT:YouTube|Lang:EN|LO:IN&utm_term=180254369443&utm_content=829966007168&gad_source=0&gad_campaignid=22643775581&gclid=CjwKCAiA54PZBhAqEiwAqaOYd9tVeNDLf9w5ZrksXf5qPEs8pdAPP2WVOXPwHWtDlBQJhAPoDbVSZhoC4h8QAvD_BwE"
                                target="_blank"
                                rel="noopener noreferrer"
                                // onClick={() => {
                                //   navigator.clipboard?.writeText("topbriefing@gmail.com");
                                // }}
                                title="Click to compose email in Gmail"
                                className="h-full w-full"
                            >
                                <Image
                                    src="/hostinger_sale_season.png"
                                    alt="Gmail Icon"
                                    width={330}
                                    height={220}
                                    className="inline-block object-contain h-full w-full"
                                />

                            </a>

                          
                        </div>
                    </div>
                )}

            </div>
        </div>
    );
};

export default VideoAdvertisement;
