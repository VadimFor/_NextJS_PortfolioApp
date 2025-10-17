"use client";

import { useState } from "react";
import { X } from "lucide-react";
import { useLangStore } from "@/_STORE/idiomas_Store";
import { useShowStore } from "@/_STORE/show_Store";
import {
  json_parse_search,
  parseDate,
  Show,
  Searched_Show,
} from "@/props/props";
import { ShowCard } from "@/src/app/components/showcard";

export default function SearchTab({ isDark }: { isDark?: boolean }) {
  const { t } = useLangStore();
  const { store_addShows } = useShowStore();

  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(false);
  const [searchedShows, setSearchedShows] = useState<Show[] | null>(null);
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const handleSearch = async () => {
    if (query.trim().length === 0) return;
    setLoading(true);
    setSearchedShows(null);

    try {
      const res = await fetch(
        `https://corsproxy.io/?https://www.imdb.com/find/?q=${encodeURIComponent(
          query
        )}&ref_=fn_nv_srb_sm`,
        {
          headers: {
            "Accept-Language": "en-US,en;q=0.9",
            "User-Agent":
              "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/119 Safari/537.36",
          },
        }
      );

      const html = await res.text();

      const start = html.indexOf(
        '<script id="__NEXT_DATA__" type="application/json">'
      );
      const end = html.indexOf("</script>", start);
      const jsonText = html.substring(
        start + '<script id="__NEXT_DATA__" type="application/json">'.length,
        end
      );

      const searched: Searched_Show[] = json_parse_search(jsonText);
      const shows: Show[] = [];

      // Fetch details for top 10 search results
      for (const show of searched.slice(0, 10)) {
        try {
          const detailRes = await fetch(
            `https://corsproxy.io/?https://www.imdb.com/title/${show.id}/`,
            {
              headers: {
                "Accept-Language": "en-US,en;q=0.9",
                "User-Agent":
                  "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/119 Safari/537.36",
              },
            }
          );
          const detailHtml = await detailRes.text();

          const dStart = detailHtml.indexOf(
            '<script id="__NEXT_DATA__" type="application/json">'
          );
          const dEnd = detailHtml.indexOf("</script>", dStart);
          const detailJsonText = detailHtml.substring(
            dStart +
              '<script id="__NEXT_DATA__" type="application/json">'.length,
            dEnd
          );

          const detailJson = JSON.parse(detailJsonText);
          const pageProps = detailJson?.props?.pageProps;
          const above = pageProps?.aboveTheFoldData;
          const main = pageProps?.mainColumnData;

          shows.push({
            id: show.id,
            rank: above?.meterRanking?.currentRank ?? null,
            title: show.titleNameText,
            image: above?.primaryImage?.url,
            rating: above?.ratingsSummary?.aggregateRating,
            votes: above?.ratingsSummary?.voteCount,
            releaseDate: above?.releaseDate
              ? `${above.releaseDate.day ?? ""}/${
                  above.releaseDate.month ?? ""
                }/${above.releaseDate.year ?? ""}`
              : undefined,
            plot: above?.plot?.plotText?.plainText || "No plot available.",
            titleGenres: Array.isArray(above?.genres?.genres)
              ? above.genres.genres.map((g: any) => g?.text ?? "")
              : [],
            episodes: main?.episodes?.episodes?.total || null,
            trailer:
              above?.primaryVideos?.edges?.[0]?.node?.playbackURLs?.[0]?.url,
            seasons: main?.episodes?.seasons?.length ?? null,
          });
        } catch (err) {
          console.warn("Failed to fetch details for", show.id, err);
        }
      }

      setSearchedShows(shows);
      store_addShows(shows);
    } catch (err) {
      console.error("Search fetch error:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleClear = () => {
    setQuery("");
    setSearchedShows(null);
  };

  return (
    <div
      className={`flex flex-col min-h-full transition-colors duration-300 ${
        isDark ? "bg-gray-900 text-white" : "bg-gray-100 text-gray-900"
      }`}
    >
      {/* Header */}
      <div
        className={`flex justify-between px-5 pb-2 pt-4 ${
          isDark ? "bg-orange-700" : "bg-orange-500"
        }`}
      >
        <h1 className="text-2xl font-bold text-white">{t("search")}</h1>
      </div>

      {/* Search Bar */}
      <div
        className={`flex items-center px-1 py-2 shadow-md ${
          isDark ? "bg-gray-800" : "bg-white"
        }`}
      >
        <div
          className={`relative flex items-center flex-1 border rounded-lg px-2 py-1 ${
            isDark ? "border-gray-700 bg-gray-700" : "border-gray-300 bg-white"
          }`}
        >
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t("searchSeries")}
            className={`flex-1 bg-transparent outline-none py-1 pr-8 ${
              isDark ? "text-white" : "text-gray-800"
            }`}
            onKeyDown={(e) => e.key === "Enter" && handleSearch()}
          />

          {/* Fixed positioned icon (no layout shift) */}
          {query.length > 0 && (
            <button
              onClick={handleClear}
              className="absolute right-2 p-1 rounded hover:bg-gray-600/20"
            >
              <X
                size={18}
                className={isDark ? "text-gray-300" : "text-gray-500"}
              />
            </button>
          )}
        </div>

        <button
          onClick={handleSearch}
          className={`ml-2 rounded-lg px-5 py-2 font-medium text-white transition ${
            isDark
              ? "bg-orange-600 hover:bg-orange-500"
              : "bg-orange-500 hover:bg-orange-600"
          }`}
        >
          {t("searchButton")}
        </button>
      </div>

      {/* Loading State */}
      {loading && (
        <div className="flex-1 flex items-center justify-center">
          <p className="text-lg font-semibold">{t("loadingShows")}</p>
        </div>
      )}

      {/* Results */}
      {!loading && searchedShows && (
        <div className="flex-1 overflow-y-auto p-2 space-y-4">
          {searchedShows.length > 0 ? (
            searchedShows.map((item) => (
              <ShowCard
                key={item.id}
                item={item}
                expandedId={expandedId}
                setExpandedId={setExpandedId}
                isDark={isDark}
              />
            ))
          ) : (
            <div className="flex items-center justify-center py-10">
              <p
                className={`text-lg font-semibold ${
                  isDark ? "text-gray-400" : "text-gray-500"
                }`}
              >
                {t("noShowsFound")}
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
