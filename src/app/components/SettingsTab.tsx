"use client";

import { useLangStore } from "@/_STORE/idiomas_Store";
import { Sun, Moon } from "lucide-react";

export default function SettingsTab({
  isDark,
  toggleTheme,
}: {
  isDark: boolean;
  toggleTheme: () => void;
}) {
  const { t, setLang, lang } = useLangStore(); // ✅ access global translations

  // 🌍 Language data with real flag images
  const languages = [
    { name: "English", code: "en", flag: "https://flagcdn.com/w40/gb.png" },
    { name: "Español", code: "es", flag: "https://flagcdn.com/w40/es.png" },
    { name: "Русский", code: "ru", flag: "https://flagcdn.com/w40/ru.png" },
  ];

  return (
    <div
      className={`p-6 ${
        isDark ? "bg-gray-900 text-white" : "bg-gray-50 text-gray-900"
      }`}
    >
      {/* 🌐 Language Section */}
      <h2
        className={`mb-6 text-3xl font-bold text-left ${
          isDark ? "text-emerald-400" : "text-emerald-600"
        }`}
      >
        {t("language")}
      </h2>

      <div className="flex justify-between w-[90%] mx-auto">
        {languages.map((l) => (
          <button
            key={l.code}
            onClick={() => setLang(l.code as any)}
            className={`w-[30%] py-3 rounded-xl font-semibold text-sm flex flex-col items-center transition-all ${
              lang === l.code
                ? isDark
                  ? "bg-emerald-600 text-white"
                  : "bg-emerald-500 text-white"
                : isDark
                ? "bg-gray-800 text-gray-300 hover:bg-gray-700"
                : "bg-gray-200 text-gray-800 hover:bg-gray-300"
            }`}
          >
            {/* Flag */}
            <img
              src={l.flag}
              alt={`${l.name} flag`}
              className="w-8 h-6 mb-1 rounded-sm shadow-sm"
            />
            <span>{l.name}</span>
          </button>
        ))}
      </div>

      {/* Divider */}
      <div
        className={`mt-12 border-t ${
          isDark ? "border-gray-700" : "border-gray-300"
        }`}
      ></div>

      {/* 🌙 Dark Mode Section */}
      <h2
        className={`mt-10 mb-6 text-3xl font-bold text-left ${
          isDark ? "text-emerald-400" : "text-emerald-600"
        }`}
      >
        {t("darkMode")}
      </h2>

      <div className="mt-6 flex justify-center">
        <button
          onClick={toggleTheme}
          className={`flex items-center space-x-3 rounded-full px-3 py-3 shadow-lg transition-all ${
            isDark
              ? "bg-emerald-600 hover:bg-emerald-500"
              : "bg-emerald-500 hover:bg-emerald-600"
          }`}
        >
          {isDark ? (
            <Sun size={22} color="white" />
          ) : (
            <Moon size={22} color="white" />
          )}
          <span className="text-sm font-semibold text-white">
            {isDark ? t("switchToLightMode") : t("switchToDarkMode")}
          </span>
        </button>
      </div>
    </div>
  );
}
