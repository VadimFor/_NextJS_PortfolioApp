"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Heart, Bookmark, ChevronDown, ChevronUp } from "lucide-react";
import { parseDate, Show } from "@/props/props";
import { useShowStore } from "@/_STORE/show_Store";
import { useLangStore } from "@/_STORE/idiomas_Store";

export interface ShowCardProps {
  item: Show;
  expandedId?: string | null;
  setExpandedId?: (id: string | null) => void;
  isDark?: boolean;
}

export const ShowCard: React.FC<ShowCardProps> = ({
  item,
  expandedId = null,
  setExpandedId = () => {},
  isDark = false,
}) => {
  const { ids_favorites, ids_saved, toggleFavorite, toggleSave } =
    useShowStore();
  const { t } = useLangStore();

  const releaseDate = parseDate(item.releaseDate);
  const isFuture = releaseDate ? releaseDate.getTime() > Date.now() : false;

  const isFav = ids_favorites.includes(item.id);
  const isSaved = ids_saved.includes(item.id);

  const getTextClass = (rating: number) => {
    if (rating == null) return isDark ? "text-gray-400" : "text-gray-500";
    if (rating < 6) return "text-red-500";
    if (rating < 7) return "text-green-600";
    if (rating < 9) return isDark ? "text-blue-400" : "text-blue-600";
    return "text-yellow-500";
  };

  return (
    <div
      className={`mb-4 overflow-hidden rounded-xl border shadow-md transition-colors ${
        isDark
          ? "border-gray-700 bg-gray-800 text-white"
          : "border-gray-200 bg-white text-gray-900"
      }`}
    >
      <div className="flex flex-row relative items-start">
        {/* Poster */}
        <Link
          href={`/shows/${item.id}?isDark=${isDark ? "dark" : "light"}`}
          className="focus:outline-none"
        >
          <Image
            src={item.image || "/fallback-poster.png"}
            alt={item.title || "Show poster"}
            width={80}
            height={120}
            className="h-32 w-20 object-cover rounded-md"
          />
        </Link>

        {/* Title + Details */}
        <Link
          href={`/shows/${item.id}?isDark=${isDark ? "dark" : "light"}`}
          className="flex-1 justify-start pl-1 pb-1 text-left"
        >
          <div className="flex items-center justify-between">
            <h2
              className={`mb-1 flex-1 text-base font-bold line-clamp-1 ${
                isDark ? "text-white" : "text-gray-900"
              }`}
              title={item.title}
            >
              <span
                className={`text-xs font-bold ${
                  isDark ? "text-gray-300" : "text-gray-800"
                }`}
              >
                {item.rank}.
              </span>{" "}
              {item.title}
            </h2>
          </div>

          {item.releaseDate && (
            <p
              className={`text-xs italic ${
                isDark ? "text-gray-300" : "text-gray-800"
              }`}
            >
              <span className="font-semibold">{t("releaseDate")}:</span>{" "}
              <span className={isDark ? "text-gray-400" : "text-gray-600"}>
                {item.releaseDate}
              </span>
            </p>
          )}

          {(item.episodes || item.seasons) && (
            <p
              className={`text-xs italic ${
                isDark ? "text-gray-300" : "text-gray-800"
              }`}
            >
              {item.episodes && (
                <>
                  <span className="font-semibold">{t("episodes")}:</span>{" "}
                  <span className={isDark ? "text-gray-400" : "text-gray-600"}>
                    {item.episodes}
                  </span>
                </>
              )}
              {item.seasons && (
                <>
                  <span className="font-semibold"> • {t("seasons")}:</span>{" "}
                  <span className={isDark ? "text-gray-400" : "text-gray-600"}>
                    {item.seasons}
                  </span>
                </>
              )}
            </p>
          )}

          {(item.titleGenres?.length ?? 0) > 0 && (
            <p
              className={`mt-1 text-xs italic line-clamp-1 ${
                isDark ? "text-gray-400" : "text-gray-600"
              }`}
              title={item.titleGenres?.join(", ")}
            >
              {item.titleGenres?.join(", ")}
            </p>
          )}
        </Link>

        {/* Right Column */}
        <div className="flex flex-col items-end justify-start py-1 pr-2">
          {isFuture ? (
            <span
              className={`text-xs font-semibold ${
                isDark ? "text-gray-300" : "text-gray-700"
              }`}
            >
              {t("notReleased")}
            </span>
          ) : item.rating != null ? (
            <>
              <span
                className={`text-xl font-extrabold ${getTextClass(
                  item.rating
                )}`}
              >
                {item.rating}
              </span>
              {item.votes && (
                <span
                  className={`text-xs italic ${
                    isDark ? "text-gray-400" : "text-gray-700"
                  }`}
                >
                  {item.votes.toLocaleString()}
                </span>
              )}
            </>
          ) : (
            <span
              className={`text-sm font-semibold ${
                isDark ? "text-gray-300" : "text-gray-700"
              }`}
            >
              ⏳ Not Released
            </span>
          )}

          {/* Actions */}
          <div className="mt-2 flex flex-row">
            <button
              onClick={() => toggleFavorite(item)}
              className="h-10 w-10 flex items-center justify-center"
            >
              <Heart
                size={40}
                color={isFav ? "red" : isDark ? "#bbb" : "gray"}
                fill={isFav ? "red" : "none"}
                strokeWidth={0.8}
              />
            </button>

            <button
              onClick={() => toggleSave(item)}
              className="h-10 w-10 flex items-center justify-center"
            >
              <Bookmark
                size={40}
                color={isSaved ? "#3B82F6" : isDark ? "#bbb" : "gray"}
                fill={isSaved ? "#3B82F6" : "none"}
                strokeWidth={0.8}
              />
            </button>
          </div>
        </div>

        {/* Chevron */}
        <div className="absolute bottom-1 left-0 right-0 flex justify-center">
          <button
            onClick={() =>
              setExpandedId(expandedId === item.id ? null : item.id)
            }
            className={`h-8 w-10 flex items-center justify-center rounded-xl border transition-colors ${
              isDark
                ? "border-gray-600 bg-gray-800"
                : "border-gray-300 bg-white"
            }`}
          >
            {expandedId === item.id ? (
              <ChevronUp size={16} color={isDark ? "white" : "gray"} />
            ) : (
              <ChevronDown size={16} color={isDark ? "white" : "gray"} />
            )}
          </button>
        </div>
      </div>

      {/* Expanded plot */}
      {expandedId === item.id && item.plot && (
        <div
          className={`border-t-2 px-4 py-3 ${
            isDark
              ? "border-gray-700 bg-gray-800 text-gray-200"
              : "border-gray-200 bg-white text-gray-800"
          }`}
        >
          <p className="text-sm">{item.plot}</p>
        </div>
      )}
    </div>
  );
};
