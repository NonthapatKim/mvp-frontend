"use client";
import Image from "next/image";
import Navbar from "@/app/components/navbar";
import Link from "next/link";
import Footer from "@/app/components/footer";

import { useSelector } from 'react-redux';
import { RootState } from '@/store';
import { getFullName } from "@/lib/functions";

export default function ShowTicket() {

    const user = useSelector((state: RootState) => state.auth.user);

    return (
        <div className="flex flex-col items-center min-h-screen gap-6 md:gap-10 font-adellesansThai">
            <Navbar />

            <div className="bg-white w-full max-w-5xl mx-auto p-10 mb-6 rounded-xl">
                <div className="text-2xl text-primary font-bold">E-Ticket</div>

                <div className="my-4 flex flex-col md:flex-row bg-primary text-white relative rounded-xl h-fit">
                    <div className="flex flex-col ps-6 md:ps-10 p-6 md:p-10 text-white basis-full md:basis-1/3 w-full">
                        <div className="text-2xl font-semibold mb-4">ข้อมูลผู้ซื้อ</div>
                        <div className="flex flex-col gap-2">
                            <div>ชื่อนามสกุล: {getFullName(user?.first_name, user?.last_name)}</div>
                            <div>โทรศัพท์: {user?.phone_number ? user.phone_number : "-"}</div>
                            <div>อีเมล: {user?.email}</div>
                        </div>
                    </div>

                    <div className="hidden md:block border-soft-grey border-l-2 border-dashed opacity-50"></div>
                    <div className="block md:hidden border-t-2 border-dashed border-soft-grey opacity-50 mx-6"></div>

                    <div className="flex flex-col ps-6 md:ps-10 pt-6 md:pt-10 basis-full md:basis-1/3 w-full">
                        <div className="mb-6">
                            <div className="text-2xl font-bold">มาม่า Present - Ink waruntorn Concert สิบปีว่าไม่เท่าตาเห็น Concert</div>
                        </div>
                        <div className="mb-6">
                            <div className="flex flex-col justify-center gap-y-4">
                                <div className="flex items-center gap-x-2">
                                    <Image src="/icon-user-star-line.svg" alt="icon-user-star" width={16} height={16} />
                                    <div>Ink Waruntorn</div>
                                </div>
                                <div className="flex items-center gap-x-2">
                                    <Image src="/icon-calendar.svg" alt="icon-calendar" width={16} height={16} />
                                    <div>รอบการแสดง</div>
                                </div>
                                <div className="flex items-center gap-x-2">
                                    <Image src="/icon-location.svg" alt="icon-location" width={16} height={16} />
                                    <div>IMPACT ARENA</div>
                                </div>
                            </div>
                        </div>
                        <div className="mb-6">
                            <div>หมายเลขคำสั่งซื้อ: <span className="font-semibold">TX20250731244333</span></div>
                            <div>โซน GA (General Admission)</div>
                            <div>ราคา 500 บาท</div>
                        </div>
                    </div>

                    <div className="flex flex-col items-center justify-center ps-6 mb-6 md:mb-0 md:ps-10 pt-6 md:pt-10 basis-full md:basis-1/3 w-full">
                        <Image src="/qr-code.png" alt="qr-code" width={200} height={200} className="mb-4" />
                        <div className="font-bold text-center">Code no: AGA132</div>
                    </div>

                    <div className="hidden md:flex flex-col items-start gap-y-[40px] absolute left-[-20px] top-6">
                        <div className="bg-white p-[18px] rounded-full"></div>
                        <div className="bg-white p-[18px] rounded-full"></div>
                        <div className="bg-white p-[18px] rounded-full"></div>
                        <div className="bg-white p-[18px] rounded-full"></div>
                        <div className="bg-white p-[18px] rounded-full"></div>
                    </div>

                    <div className="hidden md:flex flex-col items-end gap-y-[40px] absolute right-[-20px] top-6">
                        <div className="bg-white p-[18px] rounded-full"></div>
                        <div className="bg-white p-[18px] rounded-full"></div>
                        <div className="bg-white p-[18px] rounded-full"></div>
                        <div className="bg-white p-[18px] rounded-full"></div>
                        <div className="bg-white p-[18px] rounded-full"></div>
                    </div>

                    <div className="flex md:hidden flex-row justify-center gap-x-[30px] absolute top-[-20px] left-1/2 -translate-x-1/2">
                        <div className="bg-white p-[18px] rounded-full"></div>
                        <div className="bg-white p-[18px] rounded-full"></div>
                        <div className="bg-white p-[18px] rounded-full"></div>
                        <div className="bg-white p-[18px] rounded-full"></div>
                        <div className="bg-white p-[18px] rounded-full"></div>
                    </div>

                    <div className="flex md:hidden flex-row justify-center gap-x-[30px] absolute bottom-[-20px] left-1/2 -translate-x-1/2">
                        <div className="bg-white p-[18px] rounded-full"></div>
                        <div className="bg-white p-[18px] rounded-full"></div>
                        <div className="bg-white p-[18px] rounded-full"></div>
                        <div className="bg-white p-[18px] rounded-full"></div>
                        <div className="bg-white p-[18px] rounded-full"></div>
                    </div>
                </div>
            </div>

            <div className="mb-14 px-4 md:px-8 w-full max-w-6xl flex justify-center">
                <div className="flex flex-row gap-x-12">
                    <Link href="/profile?tab=my-tickets">
                        <button
                            className="bg-light-gray text-black px-20 py-4 rounded-full text-lg font-bold mr-4 cursor-pointer"
                        >
                            ย้อนกลับ
                        </button>
                    </Link>
                </div>
            </div>

            <Footer />
        </div>
    )
}