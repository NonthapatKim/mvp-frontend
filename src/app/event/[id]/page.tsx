'use client'
import { useEffect, useState } from 'react'
import { useParams } from 'next/navigation'

import { useSelector, useDispatch } from 'react-redux';
import { RootState, AppDispatch } from '@/store';
import { fetchUser } from '@/store/slices/authSlice';

import Image from "next/image";

import Navbar from "../../components/navbar";
import Footer from "../../components/footer";

import type { Event } from "../../types/events";
import apiClient from "@/api/apiClient";

import { openLoginModal } from '@/store/slices/uiSlice';

import { FormatThaiDateRange } from "@/lib/functions";

export default function EventDetail() {
    const { id } = useParams() as { id: string }

    const dispatch = useDispatch<AppDispatch>();
    const user = useSelector((state: RootState) => state.auth.user);

    const [event, setEvent] = useState<Event | null>(null);

    const [activeTab, setActiveTab] = useState<'details' | 'seatmap'>('details')
    const [showDetails, setShowDetails] = useState(true)
    const [showSeatmap, setShowSeatmap] = useState(false)

    useEffect(() => {
        dispatch(fetchUser());
    }, [dispatch]);

    useEffect(() => {
        async function fetchEvent() {
            try {
                const res = await apiClient.get<Event[]>('/events')
                const selected = res.data.find(e => e.event_id === id)

                setEvent(selected ?? null)
            } catch (error) {
                console.error('Failed to fetch event:', error)
            }
        }

        fetchEvent()
    }, [id])

    useEffect(() => {
        if (activeTab === 'details') {
            setTimeout(() => setShowDetails(true), 500)
            setTimeout(() => setShowSeatmap(false), 500)
        } else {
            // setShowSeatmap(true)
            setTimeout(() => setShowSeatmap(true), 500)
            setTimeout(() => setShowDetails(false), 500)
        }
    }, [activeTab])

    return (
        <div className="flex flex-col items-center min-h-screen w-full font-adellesansThai">
            <Navbar />

            <div className="flex flex-col items-center w-full">
                <div className="main-event-banner flex justify-center items-center relative">
                    <Image
                        src="/icon-ring-with-half-circle.svg"
                        alt="icon-ring-with-half-circle"
                        width={323}
                        height={168}
                        className="z-0 w-80 h-44 absolute -top-16 -right-32 md:-top-12 md:right-32 scale-75 md:scale-100"
                    />
                    <Image
                        src="/icon-asterisk.svg"
                        alt="icon-asterisk"
                        width={64}
                        height={64}
                        className="z-0 w-14 h-14 absolute top-20 left-40 hidden md:block"
                    />
                    <Image
                        src="/icon-bottom-ticket.svg"
                        alt="icon-bottom-ticket"
                        width={247}
                        height={203}
                        className="z-0 w-60 h-52 absolute -bottom-14 -left-16 md:bottom-0 md:left-5 scale-50 md:scale-100"
                    />
                    <Image
                        src="/icon-half-circle-shape.svg"
                        alt="icon-half-circle-shape"
                        width={286}
                        height={221}
                        className="z-0 w-72 h-56 absolute bottom-20 -right-32 md:right-0 scale-50 md:scale-100"
                    />

                    <div className="flex flex-col md:flex-row items-start justify-center text-white gap-x-10 py-4 pt-12 z-10">
                        {/* รูปภาพ */}
                        <div className="flex justify-center w-full sm:w-auto">
                            <Image
                                src="/ink-concert-cover.jpeg"
                                alt="concert-cover"
                                width={300}
                                height={300}
                                className="rounded-xl"
                            />
                        </div>

                        <div className="flex justify-center lg:justify-start flex-col items-start gap-4 max-w-md mt-5 lg:mt-0">
                            <div className="w-full flex justify-center lg:justify-start">
                                <button className="bg-tertiary text-white text-sm px-6 py-2 rounded-full shadow-md">
                                    บัตรออฟฟิเชียล
                                </button>
                            </div>

                            <div className="text-3xl font-bold leading-snug text-center lg:text-left">
                                {event?.event_name}
                            </div>

                            <div className="flex flex-col items-start gap-y-2">
                                <div className="flex items-center justify-start gap-x-4 w-fit">
                                    <Image
                                        src="/icon-user-star-line.svg"
                                        alt="user-star-line-icon"
                                        width={16}
                                        height={16}
                                    />
                                    <div className="text-left">{event?.event_artist}</div>
                                </div>

                                <div className="flex items-center justify-start gap-x-4 w-fit">
                                    <Image
                                        src="/icon-calendar.svg"
                                        alt="icon-calendar"
                                        width={16}
                                        height={16}
                                    />
                                    <div>{FormatThaiDateRange(event?.sessions || [])}</div>
                                </div>

                                <div className="flex items-center justify-start gap-x-4 w-fit mb-2 lg:mb-16">
                                    <Image
                                        src="/icon-location.svg"
                                        alt="icon-location"
                                        width={16}
                                        height={16}
                                    />
                                    <div className="text-left">{event?.event_venue}</div>
                                </div>
                            </div>

                            {/* ปุ่มซื้อบัตร */}
                            <div className="w-full flex justify-center lg:justify-start">
                                <button
                                    type="button"
                                    onClick={() => {
                                        if (user) {
                                            window.location.href = `/event/${id}/select`
                                        } else {
                                            dispatch(openLoginModal());
                                        }
                                    }}
                                    className="flex flex-row items-center justify-center gap-x-3 bg-tertiary font-semibold text-white px-14 py-2 text-2xl rounded-full cursor-pointer"
                                >
                                    <Image
                                        src="/icon-ticket.svg"
                                        alt="ticket-icon"
                                        width={22}
                                        height={22}
                                        className="filter invert brightness-0"
                                    />
                                    ซื้อบัตร
                                </button>
                            </div>

                        </div>

                    </div>

                </div>
            </div>

            <div className="bg-white w-full flex justify-center">
                <div className="max-w-6xl py-10 px-4 w-full flex justify-center">
                    <div className="w-full flex flex-col">
                        <div className="mb-16">
                            <div className="text-3xl flex gap-x-4 mb-10">
                                <div
                                    className={`cursor-pointer ${activeTab === 'details' ? 'text-tertiary font-bold' : 'text-dark-blue'
                                        }`}
                                    onClick={() => setActiveTab('details')}
                                >
                                    รายละเอียด
                                </div>
                                <div className="text-light-gray"> | </div>
                                <div
                                    className={`cursor-pointer ${activeTab === 'seatmap' ? 'text-tertiary font-bold' : 'text-dark-blue'
                                        }`}
                                    onClick={() => setActiveTab('seatmap')}
                                >
                                    ผังการแสดง
                                </div>
                            </div>

                            <div className="w-full relative min-h-[400px]">
                                {/* รายละเอียด */}
                                <div
                                    className={`transition-opacity duration-300 ease-in-out ${activeTab === 'details' ? 'opacity-100' : 'opacity-0'} ${showDetails ? 'block' : 'hidden'}`}
                                >
                                    <div className="text-dark-blue">
                                        <div className="font-bold text-2xl mb-4">
                                            Ink Waruntorn สิบปีว่าไม่เท่าตาเห็น Concert
                                        </div>
                                        <div className="text-lg">
                                            มาม่า presents Ink Waruntorn สิบปีว่าไม่เท่าตาเห็น Concert 🎈🎉<br />
                                            2-3 สิงหาคม 2025 (2 รอบการแสดง) IMPACT ARENA<br />
                                            ꒰ คอนเสิร์ตครบ 10 ปี ที่อิ้งค์อยากให้ทุกคนมาอยู่ด้วยกันมาฉลองให้กับทุกเสียงเพลง
                                            ทุกการเดินทางของอิ้งค์ ซึมซับทุกโมเมนต์ไปด้วยกันในคอนเสิร์ตครั้งนี้
                                            และอะไรที่เคยเล่นใหญ่ ก็จะใหญ่ขึ้นอีก! เพราะฉลองครบ 10 ปีของอิ้งค์ทั้งที ไม่มีคำว่าธรรมดา ꒱
                                        </div>
                                    </div>
                                </div>

                                {/* ผังการแสดง */}
                                <div
                                    className={`transition-opacity duration-300 ease-in-out flex justify-center ${activeTab === 'seatmap' ? 'opacity-100' : 'opacity-0'} ${showSeatmap ? 'block' : 'hidden'}`}
                                >
                                    <Image
                                        src="/ink-concert-seat-map.jpg"
                                        alt="event-plan-image"
                                        width={750}
                                        height={750}
                                        className="max-w-full max-h-full object-contain"
                                    />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <Footer />
        </div>
    )
}


