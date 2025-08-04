import Image from "next/image"
import Link from "next/link"

export default function Footer() {
    return (
        <div className="relative w-full">
            <Image 
                src="/icon-rotated-ticket.svg"
                alt="ticket"
                width={145}
                height={132}
                className="absolute -top-10 sm:-top-16 left-[10%] w-20 sm:w-32 z-30"
            />

            <footer className="bg-primary relative text-white font-medium w-full py-12 px-8 flex gap-6 flex-wrap items-center justify-center overflow-hidden">
                <Image 
                    src="/icon-asterisk.svg"
                    alt="icon-asterisk"
                    width={64}
                    height={64}
                    className="absolute -right-24 w-48 h-48 scale-50 md:scale-100"
                />

                <div className="flex flex-col items-center justify-center gap-6">
                    <Image 
                        src="/tixxa-logo2.png"
                        alt="tixxa logo 2"
                        width={300}
                        height={300}
                        className="mb-2 w-24 h-12 md:w-40 md:h-20"
                    />

                    <div className="flex flex-col sm:flex-row items-center justify-center gap-6 text-lg font-medium mb-2">
                        <Link href="/">
                            หน้าหลัก
                        </Link>
                        <Link href="/events">
                            อีเวนต์
                        </Link>
                        <Link href="/sell">
                            ขายบัตร
                        </Link>
                        <Link href="/faq">
                            คำถามที่พบบ่อย
                        </Link>
                    </div>
                    
                    <div className="flex flex-row items-center justify-center gap-6 text-lg font-semibold mb-2">
                        <Link href="https://line.me/R/ti/p/@107intmq?oat_content=url" target="_blank">
                            <Image 
                                src="/icon-line.png"
                                alt="line-icon"
                                width={32}
                                height={32}
                            />
                        </Link>

                        <Link href="https://www.facebook.com/tixxa.official" target="_blank">
                            <Image 
                                src="/icon-facebook.png"
                                alt="facebook-icon"
                                width={32}
                                height={32}
                            />
                        </Link>

                        <Link href="https://www.instagram.com/tixxa_official" target="_blank">
                            <Image 
                                src="/icon-instagram.png"
                                alt="instagram-icon"
                                width={32}
                                height={32}
                            />
                        </Link>

                        <Link href="https://www.x.com/Tixxa_official" target="_blank">
                            <Image 
                                src="/icon-x.png"
                                alt="x-icon"
                                width={32}
                                height={32}
                            />
                        </Link>

                        <Link href="mailto:tixxa.contact@gmail.com" target="_blank">
                            <Image 
                                src="/icon-mail.svg"
                                alt="mail-icon"
                                width={32}
                                height={32}
                            />
                        </Link>
                    </div>

                    <Image
                        src="/nia-logo.svg"
                        alt="nia-logo"
                        width={342}
                        height={157}
                        className="mb-2 w-24 h-12 md:w-32 md:h-20"
                    />

                    <div className="flex flex-col sm:flex-row items-center justify-center gap-4 text-base font-light mb-6 sm:mb-0">
                        <div className="text-center">
                            <div>หากมีปัญหาหรือข้อมูลเพิ่มเติม กรุณาติดต่อแอดมิน</div>
                            <div>
                                ผ่านทาง Line: &nbsp;
                                <Link
                                    href="https://line.me/R/ti/p/@107intmq?oat_content=url" 
                                    target="_blank"
                                    className="text-tertiary"
                                >
                                    @tixxa &nbsp;
                                </Link>
                                หรือ สแกน QR Code
                            </div>
                        </div>

                        <Image 
                            src="/qr.jpg"
                            alt="tixxa line qr code"
                            width={100}
                            height={100}
                        />
                    </div>

                    <div className="text-center text-sm px-4">
                        <div className="font-light">ติดต่อเรา</div>
                        <div className="flex flex-col font-light">
                            <div className="flex flex-col sm:flex-wrap sm:flex-row sm:justify-center">
                                <div className="sm:text-right">
                                    บริษัท ทิกเก็ต เอกซ์ จำกัด 5 ซอยงามวงศ์วาน 2 แยก 5
                                    <span>&nbsp;</span>
                                </div>
                                <div className="sm:text-right">
                                    ถนนงามวงศ์วาน ตำบลบางเขน
                                    <span>&nbsp;</span>
                                </div>
                                <div className="sm:text-right">
                                    อำเภอเมือง นนทบุรี 11000
                                </div>
                            </div>
                            <div>เลขประจำตัวผู้เสียภาษี 012 5566 035 051</div>
                        </div>
                    </div>

                    <div className="text-center text-sm text-slate-400 flex flex-col sm:flex-row">
                        <div>
                            สงวนลิขสิทธ์ © 2025 บริษัท ทิกเก็ต เอกซ์ จำกัด.
                            <span>&nbsp;</span>
                        </div>
                        <Link href="/terms-of-service">เงื่อนไขและข้อตกลงในการให้บริการ</Link>
                    </div>
                </div>
            </footer>
        </div>
    )
}