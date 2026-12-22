import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';

const useUserStore = create(
  persist(
    (set) => ({
      // Данные пользователя
      user: {
        id: 'student1',
        name: 'Студент',
        email: 'student@campus.ru',
        phone: '',
        avatar: null,
      },

      // Состояние авторизации
      isAuthenticated: false,

      // Вход пользователя
      login: (userData) => {
        set({
          user: userData,
          isAuthenticated: true,
        });
      },

      // Выход пользователя
      logout: () => {
        set({
          user: null,
          isAuthenticated: false,
        });
      },

      // Изменение профиля
      updateProfile: (updatedData) => {
        set((state) => ({
          user: {
            ...state.user,
            ...updatedData,
          },
        }));
      },
    }),
    {
      name: 'campus-market-user',
      storage: createJSONStorage(() => AsyncStorage),
      partialize: (state) => ({
        user: state.user,
        isAuthenticated: state.isAuthenticated,
      }),
    }
  )
);

export default useUserStore;