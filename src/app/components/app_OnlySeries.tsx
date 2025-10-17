"use client";

import { Flame, Heart, Search, Settings as SettingsIcon } from "lucide-react";
import StatusBar from "./StatusBar";
import PopularTab from "./PopularTab";
import LikedTab from "./LikedTab";
import SearchTab from "./SearchTab";
import SettingsTab from "./SettingsTab";
import { useState, useEffect } from "react";
import { useLangStore } from "@/_STORE/idiomas_Store";

export default function OnlySeries({
  children,
}: {
  children?: React.ReactNode;
}) {
  const [activeTab, setActiveTab] = useState("popular");
  const [time, setTime] = useState("");
  const { t } = useLangStore();

  const [isDark, setIsDark] = useState(true);
  const toggleTheme = () => setIsDark((prev) => !prev);

  // ⏰ Time update
  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      const formatted = now.toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      });
      setTime(formatted);
    };
    updateTime();
    const interval = setInterval(updateTime, 60000);
    return () => clearInterval(interval);
  }, []);

  const isActive = (tab: string) =>
    activeTab === tab
      ? "text-blue-500"
      : "text-gray-500 hover:text-blue-400 transition-colors";

  // ✅ Detect if we’re showing a child page (like /shows/[id])
  const hasChildren = Boolean(children);

  return (
    <div className="relative flex items-center justify-center">
      {/* 🌈 Glowing halo behind phone */}
      <div
        className="absolute inset-0 blur-3xl"
        style={{
          background:
            "radial-gradient(circle at 50% 50%, rgba(59,130,246,0.3), rgba(17,24,39,0))",
          transform: "scale(1.2)",
        }}
      ></div>

      {/* 🟦 3D Depth Frame */}
      <div
        className={`absolute w-[360px] h-[710px] rounded-[40px] scale-[1.01] translate-x-2 translate-y-2 transition-all duration-500 ${
          isDark
            ? "bg-gray-800 border border-gray-700 shadow-[0_15px_50px_rgba(0,0,0,0.6)]"
            : "bg-gray-200 border border-gray-400 shadow-[0_15px_50px_rgba(0,0,0,0.4)]"
        }`}
      ></div>

      {/* 📱 Main Phone Frame */}
      <div
        className={`relative w-[360px] h-[720px] rounded-[40px] overflow-hidden flex flex-col border-4 transition-all duration-300 shadow-[0_20px_80px_rgba(0,0,0,0.5)] ${
          isDark
            ? "bg-gray-900 border-gray-700 text-white"
            : "bg-white border-gray-300 text-black"
        }`}
      >
        {/* 🕓 Status Bar */}
        <StatusBar time={time} />

        {/* 📄 Content */}
        <div className="flex-1 overflow-y-auto scrollbar-hide">
          {hasChildren ? (
            // 🧩 Render child page (e.g., ShowDetailsPage)
            children
          ) : (
            // 🏠 Default tabs (home sections)
            <>
              {activeTab === "popular" && <PopularTab isDark={isDark} />}
              {activeTab === "liked" && <LikedTab isDark={isDark} />}
              {activeTab === "search" && <SearchTab isDark={isDark} />}
              {activeTab === "settings" && (
                <SettingsTab isDark={isDark} toggleTheme={toggleTheme} />
              )}
            </>
          )}
        </div>

        {/* 🔘 Bottom Navigation Bar */}
        {!hasChildren && (
          <div
            className={`h-[70px] flex justify-around items-center border-t transition-colors duration-300 ${
              isDark
                ? "bg-gray-900 border-gray-700"
                : "bg-white border-gray-300"
            }`}
          >
            <button
              onClick={() => setActiveTab("popular")}
              className={`flex flex-col items-center ${isActive("popular")}`}
            >
              <Flame size={24} />
              <span className="text-xs font-bold mt-1">{t("popular")}</span>
            </button>

            <button
              onClick={() => setActiveTab("liked")}
              className={`flex flex-col items-center ${isActive("liked")}`}
            >
              <Heart size={24} />
              <span className="text-xs font-bold mt-1">{t("liked")}</span>
            </button>

            <button
              onClick={() => setActiveTab("search")}
              className={`flex flex-col items-center ${isActive("search")}`}
            >
              <Search size={24} />
              <span className="text-xs font-bold mt-1">{t("search")}</span>
            </button>

            <button
              onClick={() => setActiveTab("settings")}
              className={`flex flex-col items-center ${isActive("settings")}`}
            >
              <SettingsIcon size={24} />
              <span className="text-xs font-bold mt-1">{t("settings")}</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
