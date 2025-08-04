import { FaRegClock } from "react-icons/fa6";
import { EventSession } from "../types/events";
import { FormatThaiDateWithDay } from "@/lib/functions";

type CardComponentProps = {
  events: EventSession[];
  selectedSessionId: string | null;
  setSelectedSessionId: (id: string) => void;
};

export default function ShowDateCard({ events, selectedSessionId, setSelectedSessionId }: CardComponentProps) {
  return (
    <div className="w-full flex flex-col gap-y-4">
      {[...events]
        .sort((a, b) => new Date(a.start_time).getTime() - new Date(b.start_time).getTime())
        .map((session) => {
          const date = new Date(session.start_time);
          const formattedDate = FormatThaiDateWithDay(session.start_time);
          const timeString = date.toLocaleTimeString("th-TH", {
            hour: "2-digit",
            minute: "2-digit",
            hour12: false,
          });

          const isSelected = selectedSessionId === session.session_id;

          return (
            <div
              key={session.session_id}
              onClick={() => setSelectedSessionId(session.session_id)}
              className={`flex flex-col md:flex-row items-start md:items-center justify-between pt-6 ps-6 pe-6 rounded-xl cursor-pointer
                bg-white text-foreground`}
            >
              <div className="flex flex-col items-start">
                <div className="mb-4">
                  <div className="text-2xl font-bold mb-6">{formattedDate}</div>
                  <button
                    className={`rounded-[100px] flex flex-row px-6 py-2 gap-x-2 items-center border 
                    border-primary text-primary`}
                  >
                    <FaRegClock className="w-4 h-4" />
                    <span className="text-sm">{timeString} น.</span>
                  </button>
                </div>
              </div>

              <div
                className={`rounded-[100px] px-20 py-2 text-xl font-semibold whitespace-nowrap inline-block
                ${isSelected ? "bg-secondary text-foreground" : "border-3 bg-transparent border-secondary text-foreground"}
              `}
              >
                <span>เลือก</span>
              </div>
            </div>
          );
        })}
    </div>
  );
}
