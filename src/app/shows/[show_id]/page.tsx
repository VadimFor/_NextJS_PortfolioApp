"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { useParams, useRouter, useSearchParams } from "next/navigation";
import { Heart, Bookmark, ArrowLeft, Play } from "lucide-react";
import { useShowStore } from "@/_STORE/show_Store";
import { useLangStore } from "@/_STORE/idiomas_Store";
import { Show } from "@/props/props";

export default function ShowDetailsPage() {
  const router = useRouter();
  const { show_id } = useParams<{ show_id: string }>();
  const searchParams = useSearchParams();
  const theme = searchParams.get("theme");
  const isDark = theme === "dark"; // ✅ extract from URL query

  const { t } = useLangStore();
  const {
    shows,
    store_addInfoShow,
    toggleFavorite,
    toggleSave,
    ids_favorites,
    ids_saved,
  } = useShowStore();

  const [loading, setLoading] = useState(false);
  const [show, setShow] = useState<Show | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);

  const isFav = show ? ids_favorites.includes(show.id) : false;
  const isSaved = show ? ids_saved.includes(show.id) : false;

  useEffect(() => {
    const found = shows.find((s) => s.id === show_id);
    setShow(found || null);

    const fetchExtraData = async () => {
      if (!show_id) return;
      setLoading(true);
      try {
        const url = `https://corsproxy.io/?https://www.imdb.com/title/${show_id}/?ref_=chttvm_i_1`;
        const res = await fetch(url, {
          headers: {
            "User-Agent":
              "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 " +
              "(KHTML, like Gecko) Chrome/119 Safari/537.36",
            "Accept-Language": "en-US,en;q=0.9",
          },
        });

        const html = await res.text();

        const dStart = html.indexOf(
          '<script id="__NEXT_DATA__" type="application/json">'
        );
        const dEnd = html.indexOf("</script>", dStart);
        const jsonText = html.substring(
          dStart + '<script id="__NEXT_DATA__" type="application/json">'.length,
          dEnd
        );

        const detailJson = JSON.parse(jsonText);
        const pageProps = detailJson?.props?.pageProps;
        const above = pageProps?.aboveTheFoldData;
        const main = pageProps?.mainColumnData;

        const trailer =
          above?.primaryVideos?.edges?.[0]?.node?.playbackURLs?.[0]?.url;
        const seasons = main?.episodes?.seasons?.length;

        if (found) {
          const updatedShow: Show = {
            ...found,
            trailer: trailer ?? found.trailer,
            seasons: seasons ?? found.seasons,
          };
          store_addInfoShow(show_id, { trailer, seasons });
          setShow(updatedShow);
        }
      } catch (err) {
        console.error("Error fetching IMDb show details:", err);
      } finally {
        setLoading(false);
      }
    };

    if (!found) fetchExtraData();
  }, [show_id]);

  if (!show) {
    return (
      <div
        className={`flex flex-col h-screen items-center justify-center ${
          isDark ? "bg-neutral-900 text-white" : "bg-gray-100 text-gray-700"
        }`}
      >
        <p className="text-lg">{t("noShowsFound")}</p>
        <button
          onClick={() => router.back()}
          className={`mt-4 px-4 py-2 rounded-lg ${
            isDark ? "bg-emerald-600 text-white" : "bg-emerald-500 text-white"
          }`}
        >
          ← {t("back")}
        </button>
      </div>
    );
  }

  return (
    <div
      className={`min-h-screen relative ${
        isDark ? "bg-black text-white" : "bg-white text-black"
      }`}
    >
      {/* Header image */}
      <div className="relative h-[500px] w-full">
        <Image
          src={show.image || "/fallback-poster.png"}
          alt={show.title}
          fill
          priority
          className="object-cover opacity-50"
        />
        <button
          onClick={() => router.back()}
          className={`absolute top-4 left-4 rounded-full p-2 ${
            isDark
              ? "bg-white/10 hover:bg-white/20"
              : "bg-black/40 hover:bg-black/60"
          }`}
        >
          <ArrowLeft size={28} color={isDark ? "white" : "black"} />
        </button>
        <div
          className={`absolute bottom-0 w-full h-1/2 ${
            isDark
              ? "bg-gradient-to-t from-black via-black/60 to-transparent"
              : "bg-gradient-to-t from-white via-white/60 to-transparent"
          }`}
        />
      </div>

      {/* Content */}
      <div
        className={`relative z-10 -mt-20 rounded-t-3xl px-6 pb-12 pt-8 ${
          isDark ? "bg-neutral-900" : "bg-gray-100"
        }`}
      >
        <h1 className="text-3xl font-bold mb-2">{show.title}</h1>
        {show.rating && (
          <p
            className={`text-xl mb-2 ${
              isDark ? "text-yellow-400" : "text-yellow-600"
            }`}
          >
            ⭐ {show.rating}
          </p>
        )}
        {show.releaseDate && (
          <p
            className={`text-lg mb-1 ${
              isDark ? "text-gray-300" : "text-gray-800"
            }`}
          >
            <span className="font-semibold">{t("releaseDate")}:</span>{" "}
            {show.releaseDate}
          </p>
        )}
        {show.seasons && (
          <p
            className={`text-lg mb-1 ${
              isDark ? "text-gray-300" : "text-gray-800"
            }`}
          >
            <span className="font-semibold">{t("seasons")}:</span>{" "}
            {show.seasons}
          </p>
        )}
        {show.titleGenres?.length ? (
          <p
            className={`italic mb-3 ${
              isDark ? "text-gray-400" : "text-gray-700"
            }`}
          >
            {show.titleGenres.join(", ")}
          </p>
        ) : null}
        {show.plot && (
          <p
            className={`leading-relaxed ${
              isDark ? "text-gray-300" : "text-gray-700"
            }`}
          >
            {show.plot}
          </p>
        )}
        {/* Trailer */}
        {show.trailer && (
          <div className="mt-6 rounded-2xl overflow-hidden relative">
            {isPlaying ? (
              <video
                src={show.trailer}
                controls
                autoPlay
                className="w-full rounded-2xl"
                onEnded={() => setIsPlaying(false)}
              />
            ) : (
              <button
                onClick={() => setIsPlaying(true)}
                className="relative w-full"
              >
                <Image
                  src={show.image || "/fallback-poster.png"}
                  alt="Trailer thumbnail"
                  width={800}
                  height={400}
                  className="w-full h-[220px] object-cover rounded-2xl opacity-70"
                />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div
                    className={`h-16 w-16 rounded-full flex items-center justify-center ${
                      isDark ? "bg-white/20" : "bg-black/40"
                    }`}
                  >
                    <Play size={40} color={isDark ? "white" : "black"} />
                  </div>
                </div>
              </button>
            )}
          </div>
        )}
        {/* Actions */}
        <div className="mt-8 flex justify-center gap-8">
          <button
            onClick={() => toggleFavorite(show)}
            className={`h-16 w-16 flex items-center justify-center rounded-full ${
              isFav
                ? "bg-red-600"
                : isDark
                ? "bg-gray-700"
                : "bg-gray-300 hover:bg-gray-400"
            }`}
          >
            <Heart size={32} color="white" fill={isFav ? "white" : "none"} />
          </button>

          <button
            onClick={() => toggleSave(show)}
            className={`h-16 w-16 flex items-center justify-center rounded-full ${
              isSaved
                ? "bg-blue-600"
                : isDark
                ? "bg-gray-700"
                : "bg-gray-300 hover:bg-gray-400"
            }`}
          >
            <Bookmark
              size={32}
              color="white"
              fill={isSaved ? "white" : "none"}
            />
          </button>
        </div>
      </div>
    </div>
  );
}
