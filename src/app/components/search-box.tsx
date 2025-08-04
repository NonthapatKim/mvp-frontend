import Image from "next/image"

export default function SearchBox() {
    return (
        <div className="flex justify-center w-full items-center mb-6 md:mb-0">
            <div className="md:py-14 w-full flex flex-col items-center justify-center gap-y-4 max-w-2xl">
                <div className="text-primary font-bold text-xl md:text-3xl text-center">มีอีเวนต์ในใจแล้ว? ค้นหาเลย!</div>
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
            </div>
        </div>
    )
}