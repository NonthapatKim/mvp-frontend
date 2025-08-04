'use client';
import { useState } from "react";
import { useSearchParams, useRouter } from 'next/navigation';

import Image from "next/image";
import Link from "next/link";

import { useDispatch, useSelector } from 'react-redux';
import { RootState, AppDispatch } from '@/store';
import { clearUser } from '@/store/slices/authSlice';

import apiClient from "@/api/apiClient";

import Navbar from "../components/navbar";
import Footer from "../components/footer";

import { Ticket, statusLabels, TicketStatus } from "../types/ticket";
import { getFullName } from "@/lib/functions";

const tickets: Ticket[] = [
    {
        orderId: "TMR120139",
        title: "มาม่า Present - Ink waruntorn Concert สิบปีว่าไม่เท่าตาเห็น Concert",
        zone: "GA (General Admission)",
        dateLabel: "02",
        dateText: "08/25",
        venue: "IMAPCT ARENA",
        type: "official",
        status: "completed",
        hasEticket: true,
        eticketLink: "/ticket/test",
    },
    {
        orderId: "TMR120145",
        title: "มาม่า Present - Ink waruntorn Concert สิบปีว่าไม่เท่าตาเห็น Concert",
        zone: "VIP Package",
        dateLabel: "02",
        dateText: "08/25",
        venue: "IMAPCT ARENA",
        type: "official",
        status: "completed",
        hasEticket: true,
        eticketLink: "/ticket/test",
    },
    {
        orderId: "TMR1203345",
        title: "XOXO MULTIVERSE CONCERT",
        zone: "ZT1",
        dateLabel: "02",
        dateText: "08/25",
        venue: "One Bangkok",
        type: "resale",
        status: "completed",
        hasEticket: false,
    },
    {
        orderId: "TMR120145",
        title: "มาม่า Present - Ink waruntorn Concert สิบปีว่าไม่เท่าตาเห็น Concert",
        zone: "VIP Package",
        dateLabel: "02",
        dateText: "08/25",
        venue: "IMAPCT ARENA",
        type: "official",
        status: "past",
        hasEticket: true,
        eticketLink: "/ticket/test",
    },
];

export default function ProfilePage() {
    const dispatch = useDispatch<AppDispatch>();

    const router = useRouter();
    const searchParams = useSearchParams();

    const user = useSelector((state: RootState) => state.auth.user);

    const [selectedStatus, setSelectedStatus] = useState<TicketStatus>('completed');

    const filteredTickets = tickets.filter(ticket => ticket.status === selectedStatus);

    const handleLogout = async () => {
        try {
            await apiClient.post('/auth/logout', {}, { withCredentials: true });
            dispatch(clearUser());

            window.location.href = '/';
        } catch (error) {
            console.error('Logout failed', error);
        }
    };

    const initialTab = searchParams.get('tab') as 'profile' | 'my-tickets' | null;
    const [tab, setTab] = useState<"profile" | "my-tickets">(initialTab || "profile");

    const handleTabChange = (newTab: "profile" | "my-tickets") => {
        setTab(newTab);
        const url = new URL(window.location.href);
        url.searchParams.set('tab', newTab);
        router.push(url.pathname + '?' + url.searchParams.toString());
    };

    function TicketCard({ ticket }: { ticket: Ticket }) {
        return (
            <div key={ticket.orderId} className="flex flex-col md:flex-row items-start md:items-center justify-between p-6 bg-white rounded-xl gap-y-4 md:gap-x-10">
                <div className="flex flex-col md:flex-row items-center gap-2 md:gap-6 flex-1">
                    <div className="bg-tertiary text-white self-start p-2 md:p-3 font-bold rounded-lg text-center flex flex-col justify-center">
                        <div className="text-2xl md:text-3xl leading-6 md:leading-7">{ticket.dateLabel}</div>
                        <div className="text-sm leading-3">{ticket.dateText}</div>
                    </div>

                    <div className="flex flex-col items-start">
                        <div className="mb-4">
                            <div className="text-2xl font-bold mb-2">
                                {ticket.title}
                                <span className={`ml-2 px-2 rounded-[100px] text-sm font-semibold text-white ${ticket.type === 'official' ? 'bg-tertiary' : 'bg-primary'}`}>
                                    {ticket.type === 'official' ? 'บัตรออฟฟิเชียล' : 'บัตรรีเซลล์'}
                                </span>
                            </div>

                            <div className="flex flex-row gap-x-4 mb-2">
                                <div className="flex items-center gap-x-2">
                                    <Image src="/icon-calendar.svg" alt="calendar" width={16} height={16} />
                                    <div className="text-gray">2 สิงหาคม 2568</div>
                                </div>

                                <div className="flex items-center gap-x-2">
                                    <Image src="/icon-location.svg" alt="location" width={16} height={16} />
                                    <div className="text-gray">{ticket.venue}</div>
                                </div>
                            </div>

                            <div>หมายเลขคำสั่งซื้อ: {ticket.orderId}</div>
                            <div>โซน {ticket.zone}</div>
                        </div>
                    </div>
                </div>

                <div className="flex flex-col gap-y-4 whitespace-nowrap md:min-w-[240px] items-end md:items-center">
                    <Link href="/order/test">
                        <button className="bg-transparent rounded-[100px] text-black border border-primary px-14 py-2 w-full cursor-pointer">
                            รายละเอียดคำสั่งซื้อ
                        </button>
                    </Link>

                    {ticket.hasEticket && ticket.eticketLink && (
                        <Link href={ticket.eticketLink}>
                            <button className="bg-secondary rounded-[100px] text-black px-24 py-2 w-full cursor-pointer">
                                E-Ticket
                            </button>
                        </Link>
                    )}
                </div>
            </div>
        )
    }

    function PastTicketCard({ ticket }: { ticket: Ticket }) {
        return (
            <div
                key={ticket.orderId}
                className="flex flex-col md:flex-row items-start md:items-center justify-between p-6 bg-white rounded-xl gap-y-4 md:gap-x-8"
            >
                <div className="flex flex-col md:flex-row items-start gap-4 md:gap-6 w-full md:w-2/3">
                    <div className="bg-tertiary text-white p-3 font-bold rounded-lg text-center">
                        <div className="text-2xl md:text-3xl leading-6">{ticket.dateLabel}</div>
                        <div className="text-sm leading-4">{ticket.dateText}</div>
                    </div>

                    <div className="flex flex-col justify-between">
                        <div className="text-2xl font-bold mb-2">{ticket.title}</div>
                        <div className="flex flex-wrap gap-x-4 gap-y-2 text-sm text-gray-500">
                            <div className="flex items-center gap-x-2">
                                <Image src="/icon-calendar.svg" alt="calendar" width={16} height={16} />
                                <span>2 สิงหาคม 2568</span>
                            </div>
                            <div className="flex items-center gap-x-2">
                                <Image src="/icon-location.svg" alt="location" width={16} height={16} />
                                <span>{ticket.venue}</span>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="hidden md:block h-full w-px bg-soft-grey border-l-2 border-dashed opacity-50 mx-4"></div>
                <div className="block md:hidden border-t-2 border-dashed border-soft-grey opacity-50 my-4"></div>

                <div className="flex flex-col gap-y-2 md:gap-y-3 w-full md:w-1/3">
                    <div className="text-sm text-gray-500">
                        <span>หมายเลขคำสั่งซื้อ: &nbsp;</span>
                        <span className="font-bold text-black">{ticket.orderId}</span>
                    </div>
                    <div className="text-sm text-gray-500">
                        <span>โซน: &nbsp;</span>
                        <span className="font-bold text-black">{ticket.zone}</span>
                    </div>
                    <div className="text-sm text-gray-500">
                        <span>ราคา: &nbsp;</span>
                        <span className="font-bold text-black">500 บาท</span>
                    </div>
                    <div className="text-sm text-gray-500">
                        <span>ชำระเงินเมื่อ: &nbsp;</span>
                        <span className="font-bold text-black">28 มิถุนายน 2568 เวลา 21:33</span>
                    </div>

                    <div className="flex flex-col md:flex-row gap-2 mt-4 md:justify-end">
                        <button className="bg-tertiary text-white py-2 px-4 rounded-full">
                            บัตรออฟฟิเชียล
                        </button>
                        <button className="bg-white border-2 border-primary text-black py-2 px-4 rounded-full">
                            รายละเอียด
                        </button>
                    </div>
                </div>
            </div>

        );
    }

    return (
        <div className="flex flex-col items-center min-h-screen gap-6 md:gap-10 font-adellesansThai">
            <Navbar />

            <div className="main-page-container w-full">
                <div className="p-4 flex flex-col md:flex-row md:gap-x-12 gap-y-9 w-full">
                    <div className="bg-white rounded-xl shrink-0 flex flex-col h-fit">
                        <div className="p-6 flex flex-col items-center">
                            <Image
                                src="/user-avatar.png"
                                alt="User Avatar"
                                width={108}
                                height={108}
                                className="mb-3"
                            />

                            <div className="text-center mb-2">
                                <div className="font-bold text-xl">{getFullName(user?.first_name, user?.last_name)}</div>
                                <div className="text-lg">เลขที่สมาชิก: TIX0004658</div>
                            </div>

                            <div className="px-6 py-1 bg-secondary rounded-3xl font-semibold flex justify-center items-center gap-x-2">
                                <Image
                                    src="/icon-check.svg"
                                    alt="icon-check"
                                    width={14}
                                    height={14}
                                />
                                <div>Verified</div>
                            </div>
                        </div>

                        <div className="border-soft-grey border-t-2 border-dashed"></div>

                        <div className="p-6 flex flex-col justify-center md:justify-start w-full text-lg">
                            <div className="flex md:flex-col flex-wrap items-center md:items-start justify-between mb-6 md:mb-0 md:gap-y-6">
                                <div className="flex items-center justify-center md:justify-between md:w-full">
                                    <button
                                        onClick={() => handleTabChange("profile")}
                                        className={`md:w-full cursor-pointer ${tab === "profile" ? "text-primary font-bold" : "text-gray-800"
                                            }`}
                                    >
                                        <div className="md:flex md:justify-between md:items-center w-full">
                                            <div>บัญชีผู้ใช้</div>
                                            {tab === "profile" ? (
                                                <Image
                                                    src="/icon-arrow-right.svg"
                                                    alt="icon-arrow-right"
                                                    width={24}
                                                    height={24}
                                                    className="hidden md:block"
                                                />
                                            ) : (
                                                <Image
                                                    src="/icon-arrow-right-black.svg"
                                                    alt="icon-arrow-right-black"
                                                    width={24}
                                                    height={24}
                                                    className="hidden md:block"
                                                />
                                            )}
                                        </div>
                                    </button>
                                </div>

                                <div className="flex items-center justify-center md:justify-between md:w-full">
                                    <button
                                        onClick={() => handleTabChange("my-tickets")}
                                        className={`md:w-full cursor-pointer ${tab === "my-tickets" ? "text-primary font-bold" : "text-gray-800"
                                            }`}
                                    >
                                        <div className="md:flex md:justify-between md:items-center w-full">
                                            <div>บัตรของฉัน</div>
                                            {tab === "my-tickets" ? (
                                                <Image
                                                    src="/icon-arrow-right.svg"
                                                    alt="icon-arrow-right"
                                                    width={24}
                                                    height={24}
                                                    className="hidden md:block"
                                                />
                                            ) : (
                                                <Image
                                                    src="/icon-arrow-right-black.svg"
                                                    alt="icon-arrow-right-black"
                                                    width={24}
                                                    height={24}
                                                    className="hidden md:block"
                                                />
                                            )}
                                        </div>
                                    </button>
                                </div>

                                <div className="flex items-center justify-center md:justify-between md:w-full">
                                    <Link href="#" className="md:w-full">
                                        <div className="md:flex md:justify-between md:items-center w-full">
                                            <div>บัตรที่ขาย</div>

                                            <Image
                                                src="/icon-arrow-right-black.svg"
                                                alt="icon-arrow-right"
                                                width={24}
                                                height={24}
                                                className="hidden md:block"
                                            />
                                        </div>
                                    </Link>
                                </div>
                            </div>

                            <div className="flex justify-center items-center md:justify-start md:mt-6">
                                <div className="flex justify-center md:justify-between items-center w-full">
                                    <button onClick={handleLogout} className="cursor-pointer">
                                        ออกจากระบบ
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="flex flex-col w-full gap-y-3 flex-1">
                        <div className="text-2xl md:text-3xl font-bold text-primary">
                            {tab === "profile" && "บัญชีผู้ใช้"}
                            {tab === "my-tickets" && "บัตรของฉัน"}
                        </div>

                        <div className="flex flex-col items-center w-full gap-y-4">
                            {tab === "profile" && (
                                <div className="py-6 px-4 bg-white rounded-xl w-full flex items-start justify-between ">
                                    <div className="w-full">
                                        <div className="mb-4">
                                            <div className="text-xl md:text-2xl font-bold">ข้อมูลส่วนตัว</div>
                                        </div>

                                        <div className="flex flex-col gap-y-2">
                                            <div className="text-base md:text-lg">
                                                <span className="font-bold">ชื่อ - นามสกุล: &nbsp;</span>{getFullName(user?.first_name, user?.last_name)}
                                            </div>

                                            <div className="text-base md:text-lg">
                                                <span className="font-bold">เบอร์โทรศัพท์: &nbsp;</span>{user?.phone_number ? user.phone_number : "-"}
                                            </div>

                                            <div className="text-base md:text-lg">
                                                <span className="font-bold">อีเมล: &nbsp;</span>{user?.email}
                                            </div>
                                        </div>
                                    </div>
                                    <div className="min-w-fit ml-2">
                                        <div className="text-tertiary text-sm md:text-lg cursor-pointer">แก้ไขข้อมูล</div>
                                    </div>
                                </div>
                            )}

                            {tab === "my-tickets" && (
                                <div className="flex flex-col w-full h-full gap-y-6">
                                    <div className="flex items-center justify-start gap-x-2 md:gap-x-4 max-w-2xl overflow-x-scroll">
                                        {Object.entries(statusLabels).map(([statusKey, label]) => (
                                            <button
                                                key={statusKey}
                                                onClick={() => setSelectedStatus(statusKey as TicketStatus)}
                                                className={`rounded-[100px] px-5 md:px-6 py-2 text-sm md:text-lg min-w-fit font-semibold border border-primary mb-1 cursor-pointer
              ${selectedStatus === statusKey ? 'bg-primary text-white' : 'bg-transparent text-primary'}`}
                                            >
                                                {label}
                                            </button>
                                        ))}
                                    </div>

                                    <div className="w-full">
                                        <div className="relative w-full">
                                            <input
                                                type="search"
                                                className="rounded-[100px] bg-white focus:outline-none focus:ring-0 pr-10 w-full py-4 px-6 border-1 border-primary"
                                                placeholder="ค้นหาอีเวนต์ หรือ ศิลปิน"
                                            />
                                            <div className="absolute right-3 top-1/2 transform -translate-y-1/2 cursor-pointer">
                                                <Image
                                                    src="/icon-search-circle.svg"
                                                    alt="search-icon"
                                                    width={32}
                                                    height={32}
                                                    className="cursor-pointer"
                                                />
                                            </div>
                                        </div>
                                    </div>

                                    <div className="flex flex-col gap-y-4">
                                        {filteredTickets.length === 0 ? (
                                            <div className="flex flex-col items-center gap-y-4 text-center">
                                                <Image src="/icon-notfound.svg" alt="icon-not-found" width={50} height={50} />
                                                <div className="text-primary font-bold text-2xl">ไม่มีรายการ</div>
                                            </div>
                                        ) : (
                                            filteredTickets.map(ticket =>
                                                ticket.status === 'past' ? (
                                                    <PastTicketCard key={ticket.orderId} ticket={ticket} />
                                                ) : (
                                                    <TicketCard key={ticket.orderId} ticket={ticket} />
                                                )
                                            )
                                        )}
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>

            <Footer />
        </div>
    );
}