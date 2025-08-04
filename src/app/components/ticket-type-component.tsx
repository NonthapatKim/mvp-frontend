import Image from "next/image"
import { EventTicketType } from "../types/events";

type TicketTypeCardProps = {
  counts: number[];
  increase: (index: number) => void;
  decrease: (index: number) => void;
  ticketData: EventTicketType[] | undefined;
};

export default function TicketTypeCard({
  counts,
  increase,
  decrease,
  ticketData,
}: TicketTypeCardProps) {
  if (!ticketData) return null;

  return (
    <div className="mb-8 px-4 md:px-8 w-full max-w-6xl">
      <div className="flex items-center w-full mb-6">
        <div className="text-3xl font-bold">ประเภทบัตร</div>
      </div>

      <div className="w-full flex flex-col gap-y-4">
        {ticketData.map((ticket, index) => (
          <div
            key={ticket.ticket_type_id}
            className="flex flex-col md:flex-row items-start md:items-center justify-between pt-6 ps-6 pe-6 bg-white rounded-xl cursor-pointer"
          >
            <div className="flex flex-col items-start">
              <div className="mb-4">
                <div className="text-2xl text-primary font-bold mb-6">
                  {ticket.type_name}
                </div>
                <button className="bg-white rounded-[100px] px-8 py-2 gap-x-2 border border-primary text-primary">
                  <span className="text-sm">{parseInt(ticket.price).toLocaleString()} บาท</span>
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between rounded-full border border-primary p-2 w-fit">
              <button
                onClick={() => decrease(index)}
                className="px-3 py-1 rounded-full text-xl transition disabled:opacity-50"
                disabled={counts[index] === 0}
              >
                <Image src="/icon-remove.svg" alt="icon-remove" width={32} height={32} />
              </button>
              <span className="text-lg text-center px-16">{counts[index]}</span>
              <button
                onClick={() => increase(index)}
                className="px-3 py-1 rounded-full text-xl transition disabled:opacity-50"
                disabled={counts[index] === 5}
              >
                <Image src="/icon-add.svg" alt="icon-add" width={32} height={32} />
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="flex flex-col text-gray text-lg mt-4">
        <span>
          (จำนวน {counts.reduce((a, b) => a + b, 0)}/5 ใบ)
        </span>
        <span>*ผู้ใช้สามารถซื้อได้สูงสุดไม่เกิน 5 ใบต่อบัญชี</span>
      </div>
    </div>
  );
}