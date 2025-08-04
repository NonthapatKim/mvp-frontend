'use client';
import Image from "next/image";
import { useMemo } from "react";
import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { useRouter } from 'next/navigation';

import apiClient from "@/api/apiClient";

import Navbar from "@/app/components/navbar";
import Stepper from "@/app/components/Stepper/stepper";
import Footer from "@/app/components/footer";
import CountdownTimer from "@/app/components/countdown-timer";

import { useSelector } from 'react-redux';
import type { RootState } from '@/store';

import { useDispatch } from 'react-redux';
import { setEmail, setPaymentMethod } from '@/store/slices/bookingSlice';
import type { AppDispatch } from '@/store';


import type { Event } from "@/app/types/events";

export default function CheckoutPage() {
    const { id } = useParams() as { id: string }

    const dispatch = useDispatch<AppDispatch>();

    const router = useRouter();

    const [event, setEvent] = useState<Event | null>(null);
    const [emailInput, setEmailInput] = useState<string>("");
    const { sessionId, selectedTickets } = useSelector((state: RootState) => state.booking);
    const [selectedPaymentMethod, setSelectedPaymentMethod] = useState<'Debit/Credit Card' | 'Promptpay' | null>('Debit/Credit Card');


    const user = useSelector((state: RootState) => state.auth.user)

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
    }, [event?.sessions, id, sessionId])

    const matchingRundown = useMemo(() => {
        return event?.sessions.find((r) => r.session_id === sessionId);
    }, [event?.sessions, sessionId]);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        if (selectedPaymentMethod) {
            dispatch(setPaymentMethod(selectedPaymentMethod));
        }

        if (emailInput.trim() !== "") {
            dispatch(setEmail(emailInput.trim()));
        }

        if (id) {
            router.push(`/success/${id}`);
        }
    };

    const totalTickets = selectedTickets.reduce((sum, ticket) => sum + ticket.quantity, 0);
    const totalPrice = selectedTickets.reduce((sum, ticket) => sum + (ticket.price * ticket.quantity), 0);

    const serviceFee = totalTickets * 20;
    const transactionFee = parseFloat((totalPrice * 0.035).toFixed(2));
    const totalPayable = totalPrice + serviceFee + transactionFee;

    return (
        <div className="flex flex-col items-center min-h-screen gap-6 md:gap-10 font-adellesansThai">
            <Navbar />

            <Stepper currentStep={1} />

            <div className="flex justify-center mb-14">
                <div className="flex justify-center min-h-screen max-w-6xl p-4">
                    <form onSubmit={handleSubmit} className="gap-2 items-start flex flex-col md:flex-row justify-between gap-x-6 md:gap-y-4">
                        <div className="flex flex-col items-start">
                            <div className="flex flex-col gap-y-4">
                                <div className="flex flex-col gap-y-3 mb-2">
                                    <div className="text-2xl md:text-3xl font-bold">สรุปรายละเอียดการจองบัตรและข้อมูลผู้จองบัตร</div>
                                    <div className="text-gray">กรุณากรอกข้อมูลของคุณในแบบฟอร์มด้านล่าง และกรอกข้อมูลในช่องที่มี * ให้ครบถ้วน</div>
                                </div>
                                <div className="bg-white p-6 rounded-xl flex flex-col gap-y-8 w-full">
                                    <div className="flex flex-col gap-y-12">
                                        <div className="flex flex-col gap-y-4">
                                            <div className="text-2xl md:text-3xl font-bold">ข้อมูลผู้จองบัตร</div>
                                            <div className="flex flex-col gap-y-2">
                                                <div>
                                                    <span className="font-bold">ชื่อ - นามสกุล: </span>
                                                    &nbsp; {user?.first_name}&nbsp;{user?.last_name}
                                                </div>
                                                <div>
                                                    <span className="font-bold">เบอร์โทรศัพท์: </span>
                                                    &nbsp; {user?.phone_number ? user?.phone_number : "-"}
                                                </div>
                                                <div>
                                                    <span className="font-bold">อีเมล: </span>
                                                    &nbsp; {user?.email}
                                                </div>
                                            </div>
                                        </div>

                                        <div className="flex flex-col items-start gap-y-4">
                                            <div className="text-3xl font-bold">วิธีการส่งบัตร (ดิจิทัล)</div>
                                            <div className="relative w-full mt-4">
                                                <input
                                                    id="email"
                                                    type="text"
                                                    placeholder=" "
                                                    required
                                                    className="peer w-full border border-gray-300 rounded-lg px-3 pt-6 pb-2 text-base focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                                                    onChange={(e) => setEmailInput(e.target.value)}
                                                />
                                                <label
                                                    htmlFor="email"
                                                    className="absolute left-3 top-2 text-gray-500 text-sm transition-all peer-placeholder-shown:top-4 peer-placeholder-shown:text-base peer-placeholder-shown:text-gray-400 peer-focus:top-2 peer-focus:text-sm peer-focus:text-primary"
                                                >
                                                    กรอกอีเมล หรือเบอร์โทรของคุณสำหรับการรับบัตรดิจิทัล
                                                </label>
                                                <p className="text-sm text-gray-500 mt-1">
                                                    หมายเหตุ: บัตรจะถูกส่งไปยัง Email ข้างต้น
                                                </p>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                <div className="bg-white p-6 rounded-xl flex flex-col gap-y-8">
                                    <div className="text-2xl md:text-3xl font-bold">วิธีการชำระเงิน</div>
                                    <div className="flex flex-col md:flex-row justify-center items-center gap-6">
                                        {/* Credit/Debit Card */}
                                        <div
                                            onClick={() => setSelectedPaymentMethod('Debit/Credit Card')}
                                            className={`flex flex-col items-center justify-center rounded-lg h-32 w-60 relative cursor-pointer transition duration-300 ${selectedPaymentMethod === 'Debit/Credit Card'
                                                ? 'shadow-[0_0_10px_0px_#0C3EE1] border border-primary'
                                                : 'shadow-[0_0_10px_0px_#5A5A5A40]'
                                                }`}
                                        >
                                            <Image
                                                src="/icon-credit-card.svg"
                                                alt="icon-credit-card"
                                                width={64}
                                                height={64}
                                            />
                                            <div className="font-bold">CREDIT/DEBIT CARD</div>
                                            <div className="absolute text-[8px] top-3 right-0 bg-primary text-white font-bold pr-2 pl-3 py-[5px] pt-[7px] rounded-l-xl">
                                                RECOMMENDED
                                            </div>
                                        </div>

                                        {/* PromptPay */}
                                        <div
                                            onClick={() => setSelectedPaymentMethod('Promptpay')}
                                            className={`flex flex-col items-center justify-center rounded-lg h-32 w-60 relative cursor-pointer transition duration-300 ${selectedPaymentMethod === 'Promptpay'
                                                ? 'shadow-[0_0_10px_0px_#0C3EE1] border border-primary'
                                                : 'shadow-[0_0_10px_0px_#5A5A5A40]'
                                                }`}
                                        >
                                            <Image
                                                src="/icon-promptpay.svg"
                                                alt="icon-promptpay"
                                                width={128}
                                                height={128}
                                            />
                                        </div>
                                    </div>


                                    <div className="flex flex-col gap-y-4 text-gray text-xs">
                                        <div>แนะนำเลือกจ่ายผ่านบัตรเครดิต/เดบิทเพื่อการครอบคลุมความปลอดภัยสูงสุด และการการันตีคืนเงิน 100% ครบทุกบาททุกสตางค์หากไม่ได้รับบัตร หรือได้ไม่ตรงกับที่ซื้อ</div>
                                        <div>ในกรณีเลือกจ่ายผ่านพร้อมเพย์ ทางแพลตฟอร์มจะไม่สามารถคืนค่าธรรมเนียมการทำธุรกรรมได้</div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="w-full md:w-[390px]">
                            <CountdownTimer />

                            <div className="my-4 flex flex-col justify-center items-center gap-y-2 py-10 bg-primary text-white relative rounded-xl h-fit">
                                <div className="mb-6">
                                    <div className="text-2xl md:text-3xl font-bold">รายละเอียดการจองบัตร</div>
                                </div>

                                <div className="border-soft-grey border-t-2 border-dashed my-6 w-full opacity-50"></div>

                                <div className="px-6 w-full">
                                    <div className="flex flex-col justify-center gap-y-3">
                                        <div className="font-bold text-lg md:text-xl">{event?.event_name}</div>
                                        <div className="flex flex-col gap-y-2">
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

                                <div className="px-6 w-full">
                                    <div className="flex flex-col justify-center w-full">
                                        <div className="text-lg md:text-xl font-bold mb-4">ข้อมูลบัตร</div>

                                        {selectedTickets.map((ticket, i) => {
                                            const matchingTicketType = event?.ticket_types.find(
                                                (type) => type.ticket_type_id === ticket.ticket_type_id
                                            );

                                            return (
                                                <div key={ticket.ticket_type_id} className="w-full">
                                                    <div className="flex flex-col w-full gap-y-4 text-base md:text-lg font-semibold">
                                                        <div className="flex justify-between items-center">
                                                            <div className="text-left">โซน</div>
                                                            <div className="text-right">
                                                                {matchingTicketType?.type_name ?? "-"}
                                                            </div>
                                                        </div>

                                                        <div className="flex justify-between items-center">
                                                            <div className="text-left">จำนวน</div>
                                                            <div className="text-right">{ticket.quantity}</div>
                                                        </div>

                                                        <div className="flex justify-between items-center">
                                                            <div className="text-left">ราคา</div>
                                                            <div className="text-right">{ticket.price}</div>
                                                        </div>
                                                    </div>

                                                    {i < selectedTickets.length - 1 && (
                                                        <div className="border-soft-grey border-t-2 border-dashed my-6 w-full opacity-50"></div>
                                                    )}
                                                </div>
                                            );
                                        })}


                                    </div>
                                </div>

                                <div className="border-soft-grey border-t-2 border-dashed my-6 w-full opacity-50"></div>

                                <div className="px-6 w-full">
                                    <div className="flex flex-col justify-center w-full">
                                        <div className="flex flex-col w-full gap-y-4 text-base md:text-lg font-semibold">
                                            <div className="flex justify-between items-center">
                                                <div className="text-left">ค่าบัตร x{totalTickets}</div>
                                                <div className="text-right">{totalPrice.toLocaleString()}</div>
                                            </div>

                                            <div className="flex justify-between items-center">
                                                <div className="text-left">ค่าบริการ</div>
                                                <div className="text-right">{serviceFee.toLocaleString()} บาท</div>
                                            </div>

                                            <div className="flex justify-between items-center">
                                                <div className="text-left">ค่าธรรมเนียมทางธุรกรรม</div>
                                                <div className="text-right">{transactionFee.toLocaleString()} บาท</div>
                                            </div>

                                            <div className="flex justify-between items-end">
                                                <div className="text-left">ราคาบัตรสุทธิ</div>
                                                <div className="text-right text-3xl font-bold text-tertiary">
                                                    {totalPayable.toLocaleString(undefined, { minimumFractionDigits: 2 })} บาท
                                                </div>
                                            </div>

                                            <div className="w-full mt-4">
                                                <button
                                                    type="submit"
                                                    className="rounded-[100px] bg-secondary w-full text-foreground px-10 py-4 text-2xl font-semibold flex items-center cursor-pointer"
                                                >
                                                    <Image
                                                        src="/icon-ticket.svg"
                                                        alt="icon-ticket"
                                                        width={24}
                                                        height={24}
                                                        className="mr-4"
                                                    />
                                                    ยืนยันการจองบัตร
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                <div className="flex justify-center items-center gap-x-[30px] absolute -top-5">
                                    <div className="bg-background p-[18px] rounded-full"></div>
                                    <div className="bg-background p-[18px] rounded-full"></div>
                                    <div className="bg-background p-[18px] rounded-full"></div>
                                    <div className="bg-background p-[18px] rounded-full"></div>
                                    <div className="bg-background p-[18px] rounded-full"></div>
                                </div>

                                <div className="flex justify-center items-center gap-x-[30px] absolute -bottom-5">
                                    <div className="bg-background p-[18px] rounded-full"></div>
                                    <div className="bg-background p-[18px] rounded-full"></div>
                                    <div className="bg-background p-[18px] rounded-full"></div>
                                    <div className="bg-background p-[18px] rounded-full"></div>
                                    <div className="bg-background p-[18px] rounded-full"></div>
                                </div>
                            </div>
                        </div>
                    </form>
                </div>
            </div>

            <Footer />
        </div>
    );
}