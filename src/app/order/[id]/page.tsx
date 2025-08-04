"use client";
import Footer from "@/app/components/footer";
import Navbar from "@/app/components/navbar";
import Image from "next/image";
import Link from "next/link";

import { useSelector } from 'react-redux';
import { RootState } from '@/store';
import { getFullName } from "@/lib/functions";

export default function OrderDetail() {

    const user = useSelector((state: RootState) => state.auth.user);

    return (
        <div className="flex flex-col items-center min-h-screen gap-6 md:gap-10 font-adellesansThai">
            <Navbar />

            <div className="bg-white w-full max-w-5xl mx-auto p-10 mb-6 rounded-xl">
                <div className="text-2xl text-primary font-bold">รายละเอียดคำสั่งซื้อ</div>

                <div className="my-4 mb-14 flex flex-col gap-y-2 p-10 py-10 bg-primary text-white relative rounded-xl h-fit">
                    <div className="w-full mb-6">
                        <div className="text-2xl md:text-3xl font-bold">มาม่า Present - Ink waruntorn Concert สิบปีว่าไม่เท่าตาเห็น Concert</div>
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
                                    <div className="text-white">Ink Waruntorn</div>
                                </div>

                                <div className="flex items-center justify-start gap-x-4 w-fit">
                                    <Image
                                        src="/icon-calendar.svg"
                                        alt="icon-calendar"
                                        width={16}
                                        height={16}
                                    />
                                    <div className="text-white">
                                        รอบการแสดง
                                    </div>
                                </div>


                                <div className="flex items-center justify-start gap-x-4 w-fit">
                                    <Image
                                        src="/icon-location.svg"
                                        alt="icon-location"
                                        width={16}
                                        height={16}
                                    />
                                    <div className="text-white">IMPACT ARENA</div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="border-soft-grey border-t-2 border-dashed my-6 w-full opacity-50"></div>

                    <div className="flex flex-col md:flex-row w-full gap-8">
                        <div className="flex-1">
                            <div className="text-xl font-bold mb-4">ข้อมูลผู้ซื้อ</div>
                            <div className="mb-2">ชื่อ-สกุล: {getFullName(user?.first_name, user?.last_name)}</div>
                            <div className="mb-2">โทรศัพท์: {user?.phone_number ? user.phone_number : "-"}</div>
                            <div className="mb-2">อีเมล: {user?.email}</div>
                        </div>

                        <div className="hidden md:block w-px bg-white"></div>

                        <div className="flex-1">
                            <div className="mb-2">หมายเลขคำสั่งซื้อ: TMR120239</div>
                            <div className="mb-2">โซน GA (General Admission) จำนวน x1 ใบ</div>
                            <div className="mb-2">โซน VIP Standing จำนวน x1 ใบ</div>
                            <div className="mb-2">วิธีการจัดส่งบัตร: บัตรอิเล็กทรอนิกส์</div>
                            <div className="mb-2">อีเมล: {user?.email}</div>
                        </div>
                    </div>
                </div>

                <div className="my-4 flex flex-col gap-y-2 p-10 py-10 bg-primary text-white relative rounded-xl h-fit">
                    <div className="w-full">
                        <div className="text-2xl md:text-3xl font-bold">รายละเอียดการชำระเงิน</div>
                    </div>

                    <div className="border-soft-grey border-t-2 border-dashed my-6 w-full opacity-50"></div>

                    <div className="flex flex-col gap-y-3 text-white text-base">
                        <div className="flex justify-between flex-wrap">
                            <div>โซน GA (General Admission)</div>
                            <div className="text-right">ราคา 500 บาท | จำนวน x1 ใบ</div>
                        </div>
                        <div className="flex justify-between flex-wrap">
                            <div>โซน VIP Standing</div>
                            <div className="text-right">ราคา 1,000 บาท | จำนวน x1 ใบ</div>
                        </div>
                        <div className="flex justify-between flex-wrap">
                            <div>ค่าบริการ</div>
                            <div>70.40 บาท</div>
                        </div>
                        <div className="flex justify-between flex-wrap">
                            <div>ค่าธรรมเนียมทางธุรกรรม</div>
                            <div>100.20 บาท</div>
                        </div>
                    </div>

                    <div className="border-soft-grey border-t-2 border-dashed my-6 w-full opacity-50"></div>

                    <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-y-4">
                        <div className="text-xl font-bold text-pink-400">
                            ยอดชำระสุทธิ 1,670.60 บาท
                        </div>
                        <div className="text-sm md:text-base text-white">
                            วิธีการชำระ: Credit cards (Mastercard xx0777)<br />
                            ชำระสำเร็จเมื่อ 28 มิถุนายน 2568 เวลา 21:23
                        </div>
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