import { IoMdCheckmark } from "react-icons/io";

type Step = {
  label: string;
};

const steps: Step[] = [
  { label: "เลือกบัตรและระบุจำนวน" },
  { label: "ตรวจสอบรายการสั่งซื้อและการชำระเงิน" },
  { label: "คำสั่งซื้อบัตรสมบูรณ์" },
];

export default function Stepper({ currentStep }: { currentStep: number }) {
  return (
    <div className="w-full px-4">
      <div className="flex justify-between items-center max-w-3xl mx-auto">
        {steps.map((step, index) => (
          <div key={index} className="flex-1 flex flex-col items-center relative">
            {/* วงกลม + เนื้อหาในวงกลม */}
            <div
              className={`w-8 h-8 flex items-center justify-center rounded-full z-10 border-2 text-sm font-bold ${
                index < currentStep
                  ? "bg-primary border-primary text-white"
                  : index === currentStep
                  ? "bg-white border-primary text-primary"
                  : "bg-white border-gray-300 text-light-gray"
              }`}
            >
              {index < currentStep ? (
                <IoMdCheckmark className="text-white text-lg" />
              ) : (
                index + 1
              )}
            </div>

            {/* เส้น */}
            {index < steps.length - 1 && (
              <div className="absolute top-4 left-1/2 w-full z-0">
                <div
                  className={`h-[2px] ${
                    index < currentStep ? "bg-primary" : "bg-gray-300"
                  }`}
                />
              </div>
            )}

            {/* ข้อความ */}
            <div
                className={`mt-3 text-xs sm:text-sm text-center w-max ${
                    index <= currentStep ? "text-primary" : "text-[#666666]"
                }`}
            >
                {step.label}
            </div>

          </div>
        ))}
      </div>
    </div>
  );
}
