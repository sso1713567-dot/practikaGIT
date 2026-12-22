import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';

import listingsData from './listings';
import { getListings } from '../api/listingsApi';

const delay = (ms) => {
  return new Promise((resolve) => setTimeout(resolve, ms));
};

const useListingStore = create(
  persist(
    (set, get) => ({
      listings: listingsData,
      isLoading: false,
      error: null,

      // Загрузка объявлений без перезаписи сохранённых данных
      loadListings: async () => {
        set({ isLoading: true, error: null });

        try {
          await delay(700);

          const currentListings = get().listings;

          // Загружаем моковые данные только при пустом списке
          if (!currentListings || currentListings.length === 0) {
            const data = await getListings();
            set({
              listings: data,
              isLoading: false,
            });
            return data;
          }

          set({ isLoading: false });
          return currentListings;
        } catch (error) {
          set({
            isLoading: false,
            error: 'Ошибка загрузки объявлений',
          });

          return get().listings;
        }
      },

      // Добавление объявления
      addListing: async (newListing) => {
        await delay(200);

        const date = new Date().toISOString();

        const listing = {
          ...newListing,
          id: Date.now().toString(),
          status: 'active',
          isFavorite: false,
          createdAt: date,
          statusHistory: [
            {
              status: 'active',
              date,
              comment: 'Объявление создано',
            },
          ],
        };

        set((state) => ({
          listings: [...state.listings, listing],
        }));

        return listing;
      },

      // Удаление объявления
      deleteListing: async (id) => {
        await delay(200);

        set((state) => ({
          listings: state.listings.filter(
            (item) => item.id !== id
          ),
        }));
      },

      // Редактирование объявления
      updateListing: async (id, updatedData) => {
        await delay(200);

        set((state) => ({
          listings: state.listings.map((item) =>
            item.id === id
              ? { ...item, ...updatedData }
              : item
          ),
        }));
      },

      // Избранное
      toggleFavorite: (id) => {
        set((state) => ({
          listings: state.listings.map((item) =>
            item.id === id
              ? {
                  ...item,
                  isFavorite: !item.isFavorite,
                }
              : item
          ),
        }));
      },

      // Получение избранных объявлений
      getFavorites: () => {
        return get().listings.filter(
          (item) => item.isFavorite
        );
      },
    }),
    {
      name: 'campus-market-storage',
      storage: createJSONStorage(() => AsyncStorage),

      partialize: (state) => ({
        listings: state.listings,
      }),

      version: 1,
    }
  )
);

export default useListingStore;