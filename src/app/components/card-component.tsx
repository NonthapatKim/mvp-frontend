import Image from 'next/image';
import Link from 'next/link';
import { Event } from '../types/events';

import { FormatImageUrl } from '@/lib/functions';

type CardComponentProps = {
    events: Event[];
};

export default function CardComponent({ events }: CardComponentProps) {
    return (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 w-full">
            {events.map((event) => (
                <Link href={`/event/${event.event_id}`} key={event.event_id}>
                    <div className="flex flex-col gap-2 items-start group transition-transform hover:-translate-y-2 hover:cursor-pointer">
                        <div className="relative w-full">
                            <Image
                                src={FormatImageUrl(event.event_image_url)}
                                alt={event.event_name}
                                width={206}
                                height={277}
                                className="rounded-lg mb-2 w-full transition-shadow hover:shadow-xl/30 hover:shadow-indigo-700 object-cover"
                            />

                            <button
                                className={`absolute bottom-5 right-2 text-white text-sm font-semibold px-6 py-2 rounded-full shadow-md ${
                                    event.event_type_id === "EVENT_1" ? 'bg-primary' : 'bg-tertiary'
                                }`}
                            >
                                {event.event_type_id === "EVENT_1" ? 'บัตรรีเซลล์' : 'บัตรออฟฟิเชียล'}
                            </button>
                        </div>

                        <div className="text-base md:text-xl font-bold">{event.event_name}</div>

                        <div className="flex flex-row gap-x-2 text-sm md:text-base text-gray">
                            <Image
                                src="/icon-calendar.svg"
                                alt="calendar-icon"
                                width={16}
                                height={16}
                            />
                            <div>{formatThaiDateRange(event.sessions)}</div>
                        </div>

                        <div className="flex flex-row gap-x-2 text-sm md:text-base text-gray">
                            <Image
                                src="/icon-location.svg"
                                alt="location-icon"
                                width={16}
                                height={16}
                            />
                            <div>{event.event_venue || 'ไม่ระบุสถานที่'}</div>
                        </div>
                    </div>
                </Link>
            ))}
        </div>
    );
}

// ฟังก์ชันแปลงวันที่เป็นแบบไทย เช่น 02/08/2568
// function formatDateThai(dateStr: string): string {
//     const date = new Date(dateStr);
//     const day = date.getDate().toString().padStart(2, '0');
//     const month = (date.getMonth() + 1).toString().padStart(2, '0');
//     const year = date.getFullYear() + 543;
//     return `${day}/${month}/${year}`;
// }

function formatThaiDateRange(sessions: { start_time: string }[]): string {
  if (!sessions || sessions.length === 0) return "ไม่พบวันแสดง";

  // แปลงเป็น Date แล้ว sort
  const dates = sessions
    .map((s) => new Date(s.start_time))
    .sort((a, b) => a.getTime() - b.getTime());

  const start = dates[0];
  const end = dates[dates.length - 1];

  const startDay = start.getDate().toString().padStart(2, '0');
  const endDay = end.getDate().toString().padStart(2, '0');
  const month = (end.getMonth() + 1).toString().padStart(2, '0');
  const year = (end.getFullYear() + 543).toString();

  return `${startDay}-${endDay}/${month}/${year}`;
}