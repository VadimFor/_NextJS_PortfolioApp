"use client";

export default function StatusBar({ time }: { time: string }) {
  return (
    <div className="flex items-center justify-between px-3 h-6 pt-2 bg-black text-white text-[11px] font-semibold">
      {/* Left side - notifications */}
      <div className="flex items-center space-x-2 pl-3">
        <div className="w-3.5 h-3.5 bg-green-500 rounded-full flex items-center justify-center text-[9px]">
          💬
        </div>
        <div className="w-3.5 h-3.5 bg-red-500 rounded-sm flex items-center justify-center text-[9px]">
          ✉️
        </div>
      </div>

      {/* Right side - signal, wifi, battery, time */}
      <div className="flex items-center space-x-2 pr-3">
        {/* Signal bars */}
        <div className="flex space-x-[1px] items-end">
          <div className="w-[2px] h-[4px] bg-white opacity-70"></div>
          <div className="w-[2px] h-[6px] bg-white opacity-80"></div>
          <div className="w-[2px] h-[8px] bg-white opacity-90"></div>
          <div className="w-[2px] h-[10px] bg-white"></div>
        </div>

        {/* Wi-Fi icon */}
        <div className="w-3 h-3 border-t-2 border-l-2 border-r-2 border-white rounded-full mt-[2px]"></div>

        {/* Battery icon */}
        <div className="flex items-center">
          <div className="w-4 h-2 border border-white rounded-sm relative">
            <div className="w-[70%] h-full bg-white"></div>
          </div>
          <div className="w-[1px] h-1 bg-white ml-[1px]"></div>
        </div>

        {/* Time */}
        <span className="ml-1">{time}</span>
      </div>
    </div>
  );
}
