'use client'
import { useEffect, useState } from 'react'
import { useParams } from 'next/navigation'
import { useRouter } from 'next/navigation';

import Image from "next/image"

import Footer from "@/app/components/footer"
import Navbar from "@/app/components/navbar"
import Stepper from "@/app/components/Stepper/stepper"

import type { Event } from "@/app/types/events";
import apiClient from "@/api/apiClient";

import { FormatImageUrl } from "@/lib/functions";
import { FormatThaiDateRange } from "@/lib/functions";
import ShowDateCard from '@/app/components/show-date-card'
import TicketTypeCard from '@/app/components/ticket-type-component'

import { useDispatch} from 'react-redux';
import type { AppDispatch } from '@/store';
import { setSession, setSelectedTickets } from '@/store/slices/bookingSlice';

export default function SelectEvent() {
    const dispatch = useDispatch<AppDispatch>();
    const router = useRouter();

    const { id } = useParams() as { id: string }

    const [event, setEvent] = useState<Event | null>(null);
    const [counts, setCounts] = useState<number[]>([]);
    const [checked, setChecked] = useState(false);
    const [selectedSessionId, setSelectedSessionId] = useState<string | null>(null);

    useEffect(() => {
        async function fetchEvent() {
            try {
                const res = await apiClient.get<Event[]>('/events')
                const selected = res.data.find(e => e.event_id === id)

                setEvent(selected ?? null)
                setCounts(selected?.ticket_types ? selected.ticket_types.map(() => 0) : [])
            } catch (error) {
                console.error('Failed to fetch event:', error)
            }
        }

        fetchEvent()
    }, [id])

    const increase = (index: number) => {
        setCounts((prev) => {
            const total = prev.reduce((a, b) => a + b, 0);
            if (total >= 5) return prev;

            const updated = [...prev];
            if (updated[index] < 5) updated[index]++;
            return updated;
        });
    };

    const decrease = (index: number) => {
        setCounts((prev) => {
            const updated = [...prev];
            if (updated[index] > 0) updated[index]--;
            return updated;
        });
    };

    const handleSubmit = () => {
        if (!selectedSessionId) {
            alert('กรุณาเลือกรอบการแสดง');
            return;
        }
        if (counts.reduce((a, b) => a + b, 0) === 0) {
            alert('กรุณาเลือกจำนวนบัตร');
            return;
        }

        console.log(selectedSessionId);

        dispatch(setSession(selectedSessionId));

        const selectedTickets = event?.ticket_types?.map((ticket, index) => ({
            ticket_type_id: ticket.ticket_type_id,
            quantity: counts[index],
            price: parseInt(ticket.price),
        })).filter(ticket => ticket.quantity > 0) || [];

        dispatch(setSelectedTickets(selectedTickets));

        router.push(`/checkout/${id}`);
    };

    return (
        <div className="flex flex-col items-center min-h-screen w-full font-adellesansThai">
            <Navbar />

            <div className="flex flex-col items-center w-full mb-14" style={{ opacity: 1, transform: "none" }}>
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
                        <div className="flex justify-center w-full sm:w-auto">
                            <Image
                                src={FormatImageUrl(event?.event_image_url)}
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
                        </div>
                    </div>
                </div>
            </div>

            <Stepper currentStep={0} />

            <div className="mt-14 mb-20 px-4 md:px-8 w-full max-w-6xl">
                <div className="flex items-center w-full mb-6">
                    <div className="text-3xl font-bold">รอบการแสดงทั้งหมด</div>
                </div>

                <ShowDateCard
                    events={event?.sessions || []}
                    selectedSessionId={selectedSessionId}
                    setSelectedSessionId={setSelectedSessionId}
                />
            </div>

            <TicketTypeCard
                counts={counts}
                increase={increase}
                decrease={decrease}
                ticketData={event?.ticket_types}
            />

            <div className="mb-20 px-4 md:px-8 w-full max-w-6xl">
                <label className="group flex items-center space-x-4 cursor-pointer select-none">
                    <input
                        type="checkbox"
                        checked={checked}
                        onChange={() => setChecked(!checked)}
                        className="sr-only peer"
                    />
                    <span className="w-8 h-8 flex items-center justify-center border-2 rounded transition-all duration-200 
        border-primary peer-checked:border-primary
        peer-checked:bg-primary">
                        <svg
                            viewBox="0 0 17 18"
                            fill="none"
                            stroke="white"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            className={`w-4 h-4 transition-all duration-200 
            ${checked ? 'opacity-100 stroke-dashoffset-0' : 'opacity-0 stroke-dashoffset-66'}`}
                            style={{
                                strokeDasharray: 22,
                                strokeDashoffset: checked ? 0 : 66,
                                transition: 'stroke-dashoffset 1000ms ease-out, opacity 500ms ease-out',
                            }}
                        >
                            <polyline points="1 9 7 14 15 4" />
                        </svg>
                    </span>
                    <div className="flex flex-col">
                        <div className="text-sm text-gray-500">
                            By checking this box, I hereby agree that my information will be shared to our Event Organizers (Policy)
                        </div>
                    </div>
                </label>
            </div>

            <div className="mb-14 px-4 md:px-8 w-full max-w-6xl flex justify-center">
                <div className="flex flex-row gap-x-12">
                    <button
                        className="bg-light-gray text-black px-20 py-4 rounded-full text-lg font-bold mr-4 cursor-pointer"
                        onClick={() => window.history.back()}
                    >
                        ย้อนกลับ
                    </button>

                    <button
                        className="bg-secondary text-black px-20 py-4 rounded-full text-lg font-bold mr-4 cursor-pointer"
                        onClick={handleSubmit}
                        disabled={!checked}
                    >
                        ซิ้อบัตร
                    </button>
                </div>
            </div>

            <Footer />
        </div>
    )
}