"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Heart, Bookmark } from "lucide-react";
import { useShowStore } from "@/_STORE/show_Store";
import { useLangStore } from "@/_STORE/idiomas_Store";
import { ShowCard } from "@/src/app/components/showcard";

export default function LikedTab({ isDark }: { isDark?: boolean }) {
  const { t } = useLangStore();
  const { store_getFavoriteShows, store_getSavedShows } = useShowStore();

  const favorites = store_getFavoriteShows();
  const saved = store_getSavedShows();

  const [tab, setTab] = useState<"favorites" | "saved">("favorites");
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const currentList = tab === "favorites" ? favorites : saved;

  return (
    <div
      className={`flex flex-col h-full ${
        isDark ? "bg-gray-900 text-white" : "bg-gray-100 text-gray-900"
      }`}
    >
      {/* Header */}
      <div className={`pb-2 px-5 pt-4 ${isDark ? "bg-red-800" : "bg-red-500"}`}>
        <h1 className="text-2xl font-bold text-white">{t("liked")}</h1>
      </div>

      {/* Tabs */}
      <div
        className={`relative flex border-b ${
          isDark ? "border-gray-700 bg-gray-800" : "border-gray-200 bg-white"
        }`}
      >
        <button
          onClick={() => setTab("favorites")}
          className={`flex-1 flex items-center justify-center py-3 font-semibold transition-all ${
            tab === "favorites"
              ? isDark
                ? "text-red-400"
                : "text-red-600"
              : isDark
              ? "text-gray-400"
              : "text-gray-600"
          }`}
        >
          <Heart
            size={20}
            color={tab === "favorites" ? "red" : "gray"}
            fill={tab === "favorites" ? "red" : "none"}
            className="mr-2"
          />
          {t("followed")}
        </button>

        <button
          onClick={() => setTab("saved")}
          className={`flex-1 flex items-center justify-center py-3 font-semibold transition-all ${
            tab === "saved"
              ? isDark
                ? "text-blue-400"
                : "text-blue-600"
              : isDark
              ? "text-gray-400"
              : "text-gray-600"
          }`}
        >
          <Bookmark
            size={20}
            color={tab === "saved" ? "#3B82F6" : "gray"}
            fill={tab === "saved" ? "#3B82F6" : "none"}
            className="mr-2"
          />
          {t("saved")}
        </button>

        {/* Animated underline */}
        <motion.div
          className={`absolute bottom-0 h-0.5 ${
            tab === "favorites" ? "bg-red-500" : "bg-blue-500"
          }`}
          initial={false}
          animate={{ left: tab === "favorites" ? "0%" : "50%" }}
          transition={{ type: "spring", stiffness: 300, damping: 30 }}
          style={{ width: "50%" }}
        />
      </div>

      {/* Show List */}
      <div className="flex-1 overflow-y-auto p-2 space-y-4">
        {currentList.length > 0 ? (
          currentList.map((item) => (
            <ShowCard
              key={item.id}
              item={item}
              expandedId={expandedId}
              setExpandedId={setExpandedId}
              isDark={isDark}
            />
          ))
        ) : (
          <div className="flex items-center justify-center h-full">
            <p
              className={`text-lg font-medium ${
                isDark ? "text-gray-400" : "text-gray-600"
              }`}
            >
              {tab === "favorites"
                ? t("noFavoritesFound")
                : t("noSavedShowsFound")}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
