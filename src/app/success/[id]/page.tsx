'use client';
import Image from "next/image";
import { useMemo } from "react";
import { useEffect, useState } from "react";
import { useParams } from "next/navigation";

import apiClient from "@/api/apiClient";

import Navbar from "@/app/components/navbar";
import Stepper from "@/app/components/Stepper/stepper";

import { useSelector } from 'react-redux';
import type { RootState } from '@/store';

import type { Event } from "@/app/types/events";
import Footer from "@/app/components/footer";
import Link from "next/link";

export default function ConfirmPage() {
    const { id } = useParams() as { id: string }
    
    const { sessionId, selectedTickets, email, payment_method } = useSelector((state: RootState) => state.booking);

    const [event, setEvent] = useState<Event | null>(null);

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
    }, [id, sessionId])

    const matchingRundown = useMemo(() => {
        return event?.sessions.find((r) => r.session_id === sessionId);
    }, [event?.sessions, sessionId]);

    return (
        <div className="flex flex-col items-center min-h-screen gap-6 md:gap-10 font-adellesansThai">
            <Navbar />

            <Stepper currentStep={3} />

            <div className="bg-white w-full max-w-5xl mx-auto px-4 mb-10 rounded-xl">
                <div className="flex flex-col items-center justify-center gap-y-10 mt-10">
                    <h1 className="text-4xl font-bold text-center text-primary">การชำระเงินของคุณสมบูรณ์</h1>

                    <Image
                        src="/icon-ticket-complete.svg"
                        alt="Ticket Complete"
                        width={200}
                        height={200}
                    />

                    <div className="w-full max-w-3xl mb-10">
                        <div className="my-4 flex flex-col gap-y-2 p-10 py-10 bg-primary text-white relative rounded-xl h-fit">
                            <div className="w-full mb-6">
                                <div className="text-2xl md:text-3xl font-bold">{event?.event_name}</div>
                            </div>

                            <div className="w-full">
                                <div className="flex flex-col justify-center gap-y-3">
                                    <div className="flex flex-row gap-x-4">
                                        <div className="flex items-center justify-start gap-x-4 w-fit">
                                            <Image
                                                src="/icon-user-star-line.svg"
                                                alt="icon-user-star"
                                                width={16}
                                                height={16}
                                            />
                                            <div className="text-white">{event?.event_artist}</div>
                                        </div>

                                        <div className="flex items-center justify-start gap-x-4 w-fit">
                                            <Image
                                                src="/icon-calendar.svg"
                                                alt="icon-calendar"
                                                width={16}
                                                height={16}
                                            />
                                            <div className="text-white">
                                                {matchingRundown
                                                    ? `รอบการแสดง: ${new Date(matchingRundown.start_time).toLocaleString('th-TH', {
                                                        weekday: 'long',
                                                        year: 'numeric',
                                                        month: 'long',
                                                        day: 'numeric',
                                                        hour: '2-digit',
                                                        minute: '2-digit',
                                                    })}`
                                                    : 'ไม่พบรอบการแสดง'}
                                            </div>
                                        </div>


                                        <div className="flex items-center justify-start gap-x-4 w-fit">
                                            <Image
                                                src="/icon-location.svg"
                                                alt="icon-location"
                                                width={16}
                                                height={16}
                                            />
                                            <div className="text-white">{event?.event_venue}</div>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="border-soft-grey border-t-2 border-dashed my-6 w-full opacity-50"></div>

                            <div className="w-full">
                                <div className="flex flex-col">
                                    <div className="text-white gay-y-6 mb-2">
                                        <div>หมายเลขคำสั่งซื้อ: <span className="font-semibold">TX20250731244333</span></div>
                                        <div>
                                            {selectedTickets
                                                .map((ticket) => {
                                                    const matchingTicketType = event?.ticket_types.find(
                                                        (type) => type.ticket_type_id === ticket.ticket_type_id
                                                    );
                                                    return `โซน ${matchingTicketType?.type_name} จำนวน x${ticket.quantity} ใบ`;
                                                })
                                                .join(' | ')}
                                        </div>
                                    </div>

                                    <div className="text-white gay-y-6">
                                        <div>วิธีการจัดส่งบัตรแบบอิเล็กทรอนิกส์</div>
                                        <div>อีเมล: {email}</div>
                                        <div>วิธีการชำระเงิน: {payment_method}</div>
                                    </div>
                                </div>
                            </div>

                            <div className="flex flex-col items-start gap-y-[70px] absolute left-[-20px] top-6">
                                <div className="bg-white p-[18px] rounded-full"></div>
                                <div className="bg-white p-[18px] rounded-full"></div>
                                <div className="bg-white p-[18px] rounded-full"></div>
                                <div className="bg-white p-[18px] rounded-full"></div>
                            </div>

                            <div className="flex flex-col items-end gap-y-[70px] absolute right-[-20px] top-6">
                                <div className="bg-white p-[18px] rounded-full"></div>
                                <div className="bg-white p-[18px] rounded-full"></div>
                                <div className="bg-white p-[18px] rounded-full"></div>
                                <div className="bg-white p-[18px] rounded-full"></div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div className="mb-14 px-4 md:px-8 w-full max-w-6xl flex justify-center">
                <div className="flex flex-row gap-x-12">
                    <button
                        className="bg-light-gray text-black px-20 py-4 rounded-full text-lg font-bold mr-4 cursor-pointer"
                        onClick={() => window.history.back()}
                    >
                        ย้อนกลับ
                    </button>

                    <Link href="/profile?tab=my-tickets">
                        <button
                            className="bg-secondary text-black px-20 py-4 rounded-full text-lg font-bold mr-4 cursor-pointer"
                        >
                            บัตรของฉัน
                        </button>
                    </Link>
                </div>
            </div>

            <Footer />
        </div>
    );
}