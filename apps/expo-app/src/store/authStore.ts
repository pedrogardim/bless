import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { supabase } from '../lib/supabase';
import * as Google from 'expo-auth-session/providers/google';
import * as WebBrowser from 'expo-web-browser';
import { Platform } from 'react-native';

// Configurar WebBrowser para OAuth
WebBrowser.maybeCompleteAuthSession();

export interface AuthUser {
  id: string;
  email: string;
  first_name: string | null;
  last_name: string | null;
  profile_image_url?: string;
  created_at: string;
  last_login_at: string;
  referrer_id?: string;
  platform: string;
}

interface AuthState {
  user: AuthUser | null;
  isLoading: boolean;
  isAuthenticated: boolean;
  error: string | null;

  // Acciones
  loginWithGoogle: (referrerId?: string) => Promise<void>;
  logout: () => Promise<void>;
  loadSession: () => Promise<void>;
  updateUser: (updates: Partial<AuthUser>) => Promise<void>;
  clearError: () => void;
}

// Función para obtener información del usuario de Google
const getGoogleUserInfo = async (accessToken: string) => {
  const response = await fetch('https://www.googleapis.com/userinfo/v2/me', {
    headers: { Authorization: `Bearer ${accessToken}` }
  });

  if (!response.ok) {
    throw new Error('Failed to fetch user info from Google');
  }

  return await response.json();
};

// Función para crear/actualizar usuario en Supabase
const createOrUpdateUser = async (
  googleUserData: any,
  referrerId?: string
): Promise<AuthUser> => {
  const userData = {
    email: googleUserData.email,
    first_name: googleUserData.given_name,
    last_name: googleUserData.family_name,
    referrer_id: referrerId,
    last_login_at: new Date().toISOString(),
    platform: Platform.OS
  };

  // Verificar si el usuario ya existe
  const { data: existingUser, error: fetchError } = await supabase
    .from('users')
    .select('*')
    .eq('email', googleUserData.email)
    .single();

  if (fetchError && fetchError.code !== 'PGRST116') {
    throw fetchError;
  }

  if (existingUser) {
    // Actualizar usuario existente
    const { data, error } = await supabase
      .from('users')
      .update({
        ...userData,
        last_login_at: new Date().toISOString()
      })
      .eq('id', existingUser.id)
      .select()
      .single();

    if (error) throw error;
    return data;
  } else {
    // Crear nuevo usuario
    const { data, error } = await supabase
      .from('users')
      .insert({
        id: crypto.randomUUID(),
        ...userData,
        created_at: new Date().toISOString()
      })
      .select()
      .single();

    if (error) throw error;
    return data;
  }
};

export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      user: null,
      isLoading: false,
      isAuthenticated: false,
      error: null,

      loginWithGoogle: async (referrerId?: string) => {
        set({ isLoading: true, error: null });

        try {
          // Configurar Google Auth Request
          const [request, response, promptAsync] = Google.useAuthRequest({
            iosClientId: process.env.EXPO_PUBLIC_GOOGLE_IOS_CLIENT_ID!,
            androidClientId: process.env.EXPO_PUBLIC_GOOGLE_ANDROID_CLIENT_ID!,
            webClientId: process.env.EXPO_PUBLIC_GOOGLE_WEB_CLIENT_ID!
          });

          if (!request) {
            throw new Error('Google auth request not ready');
          }

          // Mostrar prompt de Google
          const result = await promptAsync();

          if (result.type === 'success' && result.authentication?.accessToken) {
            // Obtener información del usuario de Google
            const googleUserData = await getGoogleUserInfo(
              result.authentication.accessToken
            );

            // Crear/actualizar usuario en Supabase
            const user = await createOrUpdateUser(googleUserData, referrerId);

            set({
              user,
              isAuthenticated: true,
              isLoading: false,
              error: null
            });
          } else if (result.type === 'cancel') {
            set({ isLoading: false, error: 'Login canceled by user' });
          } else {
            throw new Error('Google authentication failed');
          }
        } catch (error) {
          set({
            isLoading: false,
            error: error instanceof Error ? error.message : 'Login failed'
          });
          throw error;
        }
      },

      logout: async () => {
        set({ isLoading: true });

        try {
          // Limpiar sesión de Supabase
          const { error } = await supabase.auth.signOut();
          if (error) throw error;

          set({
            user: null,
            isAuthenticated: false,
            isLoading: false,
            error: null
          });
        } catch (error) {
          set({
            isLoading: false,
            error: error instanceof Error ? error.message : 'Logout failed'
          });
          throw error;
        }
      },

      loadSession: async () => {
        set({ isLoading: true });

        try {
          // Intentar obtener sesión de Supabase
          const { data: supabaseSession, error } =
            await supabase.auth.getSession();

          if (error) {
            console.error('Error getting Supabase session:', error);
            set({ isLoading: false, isAuthenticated: false });
            return;
          }

          if (supabaseSession.session) {
            // Si hay sesión de Supabase, obtener datos del usuario
            const { data: user, error: userError } = await supabase
              .from('users')
              .select('*')
              .eq('id', supabaseSession.session.user.id)
              .single();

            if (userError) throw userError;

            set({
              user,
              isAuthenticated: true,
              isLoading: false,
              error: null
            });
          } else {
            set({ isLoading: false, isAuthenticated: false });
          }
        } catch (error) {
          set({
            isLoading: false,
            isAuthenticated: false,
            error:
              error instanceof Error ? error.message : 'Failed to load session'
          });
        }
      },

      updateUser: async (updates: Partial<AuthUser>) => {
        const { user } = get();
        if (!user) throw new Error('No user logged in');

        set({ isLoading: true });

        try {
          const { data, error } = await supabase
            .from('users')
            .update(updates)
            .eq('id', user.id)
            .select()
            .single();

          if (error) throw error;

          set({
            user: data,
            isLoading: false,
            error: null
          });
        } catch (error) {
          set({
            isLoading: false,
            error:
              error instanceof Error ? error.message : 'Failed to update user'
          });
          throw error;
        }
      },

      clearError: () => set({ error: null })
    }),
    {
      name: 'auth-storage',
      storage: {
        getItem: async (name: string) => {
          const value = await AsyncStorage.getItem(name);
          return value ? JSON.parse(value) : null;
        },
        setItem: async (name: string, value: any) => {
          await AsyncStorage.setItem(name, JSON.stringify(value));
        },
        removeItem: async (name: string) => {
          await AsyncStorage.removeItem(name);
        }
      },
      partialize: state => ({
        user: state.user,
        isAuthenticated: state.isAuthenticated
      })
    }
  )
);
