// store/showStore.ts
import { create } from "zustand";
import {Show } from "@/props/props";

type ShowStore = {
  shows: Show[];
  ids_favorites: string[];
  ids_saved: string[];
  loading: boolean;

  toggleFavorite: (show: Show) => Promise<void>;
  toggleSave: (show: Show) => Promise<void>;
  store_setShows: (shows: Show[]) => void;
  store_addInfoShow: (id: string, data: Partial<Show>) => void;
  store_addShows: (newShows: Show[]) => void; 

  store_getFavoriteShows: () => Show[];
  store_getSavedShows: () => Show[];

};

function normalizeShow(row: any): Show {
  return {
    ...row,
    titleGenres: row.titleGenres ? JSON.parse(row.titleGenres) : [],
  };
}
export const useShowStore = create<ShowStore>((set, get) => ({

  shows: [],
  ids_favorites: [],
  ids_saved: [],
  loading: false,

  store_getFavoriteShows: () => {
    const { shows, ids_favorites } = get();
    return shows.filter((s) => ids_favorites.includes(s.id));
  },

  store_getSavedShows: () => {
    const { shows, ids_saved } = get();
    return shows.filter((s) => ids_saved.includes(s.id));
  },

  store_setShows: (shows) => set({ shows }),

  store_addShows: (newShows) => {
    const current = get().shows;
    const merged = [
      ...current.filter((s) => !newShows.some((n) => n.id === s.id)),
      ...newShows,
    ];
    set({ shows: merged });
  },

  store_addInfoShow: (id : string, data : Partial<Show>) => {
    set({
      shows: get().shows.map((s) =>
        s.id === id ? { ...s, ...data } : s
      ),
    });
  },
  toggleFavorite: async (show: Show) => {
    const { ids_favorites} = get();

    if (ids_favorites.some((show_id) => show_id === show.id)) {
      // remove
      set({ ids_favorites: ids_favorites.filter((s_id) => (s_id) !== show.id) });
    } else {
      // add
      set({ ids_favorites: [...ids_favorites, show.id] });
    }
  },
  toggleSave: async (show: Show) => {
    const { ids_saved} = get();

    if (ids_saved.some((s) => s === show.id)) {
      // remove
      set({ ids_saved: ids_saved.filter((s_id) => s_id !== show.id) });
    } else {
      // add
      set({ ids_saved: [...ids_saved, show.id] });
    }
  },
  
}));
