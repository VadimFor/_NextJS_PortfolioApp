"use client";

import { useLangStore } from "@/_STORE/idiomas_Store";
import { useShowStore } from "@/_STORE/show_Store";
import { useEffect, useState, useMemo } from "react";
import { json_parse_top100, parseDate, Show } from "@/props/props";
import { ShowCard } from "@/src/app/components/showcard";

export default function PopularTab({ isDark }: { isDark?: boolean }) {
  const { t } = useLangStore();
  const { shows, store_setShows } = useShowStore();
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [sortBy, setSortBy] = useState<"rank" | "releaseDate">("rank");

  // Fetch IMDb data
  useEffect(() => {
    const fetchShows = async () => {
      try {
        setLoading(true);
        const res = await fetch(
          "https://corsproxy.io/?https://www.imdb.com/chart/tvmeter/?language=en-US",
          {
            headers: {
              "Accept-Language": "en-US,en;q=0.9",
              "User-Agent":
                "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 " +
                "(KHTML, like Gecko) Chrome/117.0 Safari/537.36",
            },
          }
        );

        const html = await res.text();

        // Extract IMDb embedded JSON
        const start = html.indexOf(
          '<script id="__NEXT_DATA__" type="application/json">'
        );
        const end = html.indexOf("</script>", start);
        const jsonText = html.substring(
          start + '<script id="__NEXT_DATA__" type="application/json">'.length,
          end
        );

        const parsed: Show[] = json_parse_top100(jsonText);
        store_setShows(parsed);
      } catch (err) {
        console.error("Error fetching IMDb data:", err);
      } finally {
        setLoading(false);
      }
    };

    if (!shows || shows.length === 0) fetchShows();
  }, [shows, store_setShows]);

  // Sort logic
  const sortedShows = useMemo(() => {
    if (!shows) return [];
    const sorted = [...shows].sort((a, b) => {
      if (sortBy === "releaseDate") {
        const da = parseDate(a.releaseDate);
        const db = parseDate(b.releaseDate);
        if (da && db) return db.getTime() - da.getTime();
        if (db) return 1;
        if (da) return -1;
        return 0;
      }
      const rankA = a.rank ?? Infinity;
      const rankB = b.rank ?? Infinity;
      return rankA - rankB;
    });
    return sorted;
  }, [shows, sortBy]);

  // Loading view
  if (loading || !shows || shows.length === 0) {
    return (
      <div
        className={`flex flex-col  min-h-screen ${
          isDark ? "bg-gray-900" : "bg-gray-100"
        }`}
      >
        {/* Header */}
        <div
          className={`pb-2 px-5 pt-4 ${
            isDark ? "bg-green-800" : "bg-emerald-600"
          }`}
        >
          <h1 className="text-2xl font-bold text-white">{t("popular")}</h1>
        </div>

        {/* Centered loading text */}
        <div className="flex-1 flex items-center justify-center  -translate-y-30">
          <p className="text-base font-semibold">{t("loadingShows")}</p>
        </div>
      </div>
    );
  }

  return (
    <div
      className={`flex flex-col min-h-screen ${
        isDark ? "bg-gray-900 text-white" : "bg-gray-300 text-black"
      }`}
    >
      {/* Header */}
      <div
        className={`flex justify-between px-5 pb-2 pt-4  sticky top-0 z-10 ${
          isDark ? "bg-green-800" : "bg-emerald-500"
        }`}
      >
        <h1 className="text-2xl font-bold text-white">{t("popular")}</h1>

        {/* Sort button */}
        <button
          onClick={() => setSortBy(sortBy === "rank" ? "releaseDate" : "rank")}
          className="rounded-full bg-white/20 px-4 py-1 text-sm font-medium text-white hover:bg-white/30 transition"
        >
          {t("sortBy")} {sortBy === "rank" ? t("releaseDate") : t("rank")}
        </button>
      </div>

      {/* Show List */}
      <div className="flex-1 overflow-y-auto p-2 space-y-4">
        {sortedShows.map((item) => (
          <ShowCard
            key={item.id}
            item={item}
            expandedId={expandedId}
            setExpandedId={setExpandedId}
            isDark={isDark}
          />
        ))}
      </div>
    </div>
  );
}
