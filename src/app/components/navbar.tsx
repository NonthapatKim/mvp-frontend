'use client'
import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";

import { useSelector, useDispatch } from 'react-redux';
import { RootState, AppDispatch } from '@/store';

import { fetchUser } from '@/store/slices/authSlice';
import { openLoginModal } from '@/store/slices/uiSlice';

export default function Navbar() {
    const dispatch = useDispatch<AppDispatch>();

    // const showLogin = useSelector((state: RootState) => state.ui.showLoginModal);
    const user = useSelector((state: RootState) => state.auth.user);
    const loading = useSelector((state: RootState) => state.auth.loading);

    const [menuOpen, setMenuOpen] = useState(false);

    useEffect(() => {
        dispatch(fetchUser());
    }, [dispatch]);

    if (loading) {
        return null; // หรือ skeleton loading
    }

    return (
        <>
            {/* navbar */}
            <div className="bg-white w-full h-16 md:h-20 main-app-header z-40 flex justify-center items-center">
                <div className="flex items-center h-full max-w-6xl px-8 flex-1">
                    <Link href="/">
                        <Image
                            src="/tixxa-logo.png"
                            alt="tixxa-logo"
                            width={100}
                            height={56}
                            className="cursor-pointer transition-opacity duration-500 ease-in-out opacity-100 pointer-events-auto"
                            priority
                        />
                    </Link>

                    {/* search form */}
                    <div className="absolute top-0 left-0 right-0 flex items-center justify-center gap-x-2 h-full w-full px-5 transition-opacity duration-500 ease-in-out opacity-0 pointer-events-none">
                        <form className="flex flex-col gap-2 items-start w-full">
                            <div className="relative w-full">
                                <input
                                    type="text"
                                    placeholder="ค้นหาชื่ออีเว้นท์ หรือ ศิลปิน"
                                    className="rounded-[100px] bg-white px-4 py-2 focus:outline-none focus:ring-0 pr-10 border-[--primary] border-1 w-full"
                                />
                                <div className="absolute right-3 top-1/2 transform -translate-y-1/2 cursor-pointer">
                                    <Image
                                        src="/icon-search.svg"
                                        alt="search-icon"
                                        width={32}
                                        height={32}
                                        className="cursor-pointer"
                                    />
                                </div>
                            </div>
                        </form>
                    </div>

                    <div className="flex items-center gap-x-6 ml-auto justify-self-end">
                        <div className="opacity-100 pointer-events-auto hidden md:flex items-center justify-end transition-opacity duration-500 ease-in-out font-semibold text-lg gap-x-10">
                            <Link href="/events">
                                <div>อีเวนต์</div>
                            </Link>
                            <Link href="#">
                                <div>แจ้งชำระเงิน</div>
                            </Link>

                            <Image
                                src="/icon-search.svg"
                                alt="search-icon"
                                width={24}
                                height={24}
                                className="cursor-pointer"
                            />

                            <div className="flex items-center justify-end gap-x-4">
                                <button
                                    type="button"
                                    className="rounded-[100px] text-lg py-2 px-6 bg-primary text-white font-semibold"
                                >
                                    ขายบัตร
                                </button>

                                {user ? (
                                    <>
                                        <Link href="/profile">
                                            <button
                                                className="rounded-[100px] text-lg py-2 px-6 border-1 border-primary text-primary hover:bg-primary hover:text-white transition-colors duration-200 ease-in-out font-semibold cursor-pointer"
                                            >
                                                {`คุณ ${user.first_name}`}
                                            </button>
                                        </Link>
                                    </>
                                ) : (
                                    <button
                                        onClick={() => dispatch(openLoginModal())}
                                        className="rounded-[100px] text-lg py-2 px-6 border-1 border-primary text-primary hover:bg-primary hover:text-white transition-colors duration-200 ease-in-out font-semibold cursor-pointer"
                                    >
                                        เข้าสู่ระบบ
                                    </button>
                                )}
                            </div>
                        </div>

                        {/* Mobile*/}
                        <Image
                            src="/icon-search.svg"
                            alt="search-icon"
                            width={24}
                            height={24}
                            className="md:hidden cursor-pointer"
                        />
                        <div className="relative w-6 h-6 md:hidden">
                            <Image
                                src="/icon-hamburger.svg"
                                alt="hamburger-icon"
                                width={24}
                                height={24}
                                className={`absolute top-0 left-0 cursor-pointer transition-opacity duration-300 ease-in-out min-h-6 min-w-6 ${menuOpen ? "opacity-0 pointer-events-none" : "opacity-100 pointer-events-auto"
                                    }`}
                                onClick={() => setMenuOpen(true)}
                            />
                            <Image
                                src="/icon-close.svg"
                                alt="hamburger-icon"
                                width={24}
                                height={24}
                                className={`absolute top-0 left-0 cursor-pointer transition-opacity duration-300 ease-in-out min-h-6 min-w-6 ${menuOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
                                    }`}
                                onClick={() => setMenuOpen(false)}
                            />
                        </div>
                    </div>
                </div>
                <div className={`fixed top-16 left-0 h-full w-full flex flex-col items-center gap-y-10 pt-20 font-semibold text-lg transition-opacity duration-300 ease-in-out z-50 bg-white text-white ${menuOpen ? "opacity-100 default-backdrop pointer-events-auto" : "opacity-0 pointer-events-none"}`}>
                    <Link href="/events">
                        <div>อีเวนต์</div>
                    </Link>
                    <Link href="#">
                        <div>แจ้งชำระเงิน</div>
                    </Link>

                    <button
                        type="button"
                        className="rounded-[100px] text-lg py-2 px-6 bg-primary text-white font-semibold"
                    >
                        ขายบัตร
                    </button>

                    <Link href="/profile">
                        <button
                            type="button"
                            className="rounded-[100px] text-lg py-2 px-6 bg-white text-primary font-semibold cursor-pointer"
                            onClick={() => dispatch(openLoginModal())}
                        >
                            {user ? `คุณ ${user.first_name}` : 'เข้าสู่ระบบ'}
                        </button>
                    </Link>
                </div>
            </div>
        </>
    );
}