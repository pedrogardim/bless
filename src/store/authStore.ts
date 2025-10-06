import { create } from "zustand";
import { persist } from "zustand/middleware";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { supabase } from "../lib/supabase";
import * as Google from "expo-auth-session/providers/google";
import * as WebBrowser from "expo-web-browser";
import { Platform } from "react-native";
import * as Notifications from "expo-notifications";
import { getExpoPushToken } from "../utils/notificationsUtils";
import { Database } from "../../types/database.types";
// Configurar WebBrowser para OAuth
WebBrowser.maybeCompleteAuthSession();

export type AuthUser = Database["public"]["Tables"]["users"]["Row"];

interface AuthState {
  user: AuthUser | null;
  isLoading: boolean;
  isAuthenticated: boolean;
  error: string | null;

  // Acciones básicas
  loginWithGoogle: (referrerId?: string) => Promise<void>;
  loginSignup: (params: { key: string; userData: any }) => Promise<void>;
  logout: () => Promise<void>;
  loadSession: () => Promise<void>;
  updateUser: (updates: Partial<AuthUser>) => Promise<void>;
  clearError: () => void;

  // Acciones del appUserSlice migradas
  loadUser: (userId: string) => Promise<void>;
  updateUserEnergy: (energyLevel: number) => Promise<void>;
  logoutUser: () => Promise<void>;
  deleteUser: () => Promise<void>;
}

// Función para obtener información del usuario de Google
const getGoogleUserInfo = async (accessToken: string) => {
  const response = await fetch("https://www.googleapis.com/userinfo/v2/me", {
    headers: { Authorization: `Bearer ${accessToken}` },
  });

  if (!response.ok) {
    throw new Error("Failed to fetch user info from Google");
  }

  return await response.json();
};

// Función para crear/actualizar usuario en Supabase
const createOrUpdateUser = async (googleUserData: any, referrerId?: string): Promise<AuthUser> => {
  console.log("🔄 createOrUpdateUser called with:", { email: googleUserData.email, referrerId });

  // Verificar configuración de Supabase
  const supabaseUrl = process.env.EXPO_PUBLIC_SUPABASE_URL;
  const supabaseKey = process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY;
  console.log("🔧 Supabase config:", {
    hasUrl: !!supabaseUrl,
    hasKey: !!supabaseKey,
    url: supabaseUrl?.substring(0, 30) + "...",
  });

  const userData = {
    email: googleUserData.email,
    first_name: googleUserData.given_name,
    last_name: googleUserData.family_name,
    referrer_id: referrerId,
    last_login_at: new Date().toISOString(),
    platform: Platform.OS,
  };

  console.log("🔄 User data prepared:", userData);

  // Verificar si el usuario ya existe
  console.log("🔄 Checking if user exists...");
  const { data: existingUser, error: fetchError } = await (supabase as any)
    .from("users")
    .select("*")
    .eq("email", googleUserData.email)
    .single();

  if (fetchError && fetchError.code !== "PGRST116") {
    console.error("❌ Error checking existing user:", fetchError);
    throw fetchError;
  }

  if (existingUser) {
    console.log("✅ User exists, updating:", existingUser.id);
    // Actualizar usuario existente
    const { data, error } = await (supabase as any)
      .from("users")
      .update({
        ...userData,
        last_login_at: new Date().toISOString(),
      })
      .eq("id", existingUser.id)
      .select()
      .single();

    if (error) {
      console.error("❌ Error updating user:", error);
      throw error;
    }
    console.log("✅ User updated successfully:", data);
    return data as AuthUser;
  } else {
    console.log("🔄 User doesn't exist, creating new user...");

    // Generar UUID compatible con React Native
    const generateUUID = () => {
      return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, function (c) {
        const r = (Math.random() * 16) | 0;
        const v = c === "x" ? r : (r & 0x3) | 0x8;
        return v.toString(16);
      });
    };

    // Crear nuevo usuario
    const { data, error } = await (supabase as any)
      .from("users")
      .insert({
        id: generateUUID(),
        ...userData,
        created_at: new Date().toISOString(),
      })
      .select()
      .single();

    if (error) {
      console.error("❌ Error creating user:", error);
      throw error;
    }
    console.log("✅ User created successfully:", data);
    return data as AuthUser;
  }
};

export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      user: null,
      isLoading: false,
      isAuthenticated: false,
      error: null,

      loginWithGoogle: async (googleAuthResult: any, referrerId?: string) => {
        set({ isLoading: true, error: null });

        try {
          if (!googleAuthResult || googleAuthResult.type !== "success") {
            throw new Error("Google authentication failed");
          }

          console.log("🔄 Google auth result:", googleAuthResult);

          // Google Auth funcionó pero necesitamos crear un usuario temporal
          if (googleAuthResult.params?.code) {
            console.log("✅ Google auth success, creating temporary user...");

            // Crear usuario temporal usando signUp de Supabase Auth
            const tempEmail = `google_user_${Date.now()}@temp.com`;
            const tempPassword = Math.random().toString(36).slice(-12);

            console.log("🔄 Creating temporary user with Supabase Auth...");

            try {
              // Crear usuario en Supabase Auth
              const { data: authData, error: authError } = await supabase.auth.signUp({
                email: tempEmail,
                password: tempPassword,
                options: {
                  data: {
                    first_name: "Google",
                    last_name: "User",
                  },
                },
              });

              if (authError) {
                console.error("❌ Auth signup error:", authError);
                throw authError;
              }

              console.log("✅ User created in Supabase Auth:", authData.user?.id);

              // Generar UUID compatible con React Native
              const generateUUID = () => {
                return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, function (c) {
                  const r = (Math.random() * 16) | 0;
                  const v = c === "x" ? r : (r & 0x3) | 0x8;
                  return v.toString(16);
                });
              };

              // Crear objeto de usuario compatible con nuestro sistema
              const userData = {
                id: authData.user?.id || generateUUID(),
                email: authData.user?.email || null,
                first_name: "Google",
                last_name: "User",
                created_at: authData.user?.created_at,
                last_login_at: new Date().toISOString(),
                platform: Platform.OS,
                // Campos adicionales que la app espera
                bio: null,
                faith_description: null,
                images: null,
                gender: null,
                birthday: null,
                children: null,
                interests: null,
                church: null,
                marital_status: null,
                drinking_habits: null,
                invisible_mode: false,
                block_suggestion: false,
                block_instant: false,
                push_on_message: true,
                push_on_like: true,
                push_on_connect: true,
                filter_distance: 50,
                filter_age_range: null,
                filter_relationship: null,
                filter_show_gender: null,
                filter_children: null,
                filter_sort_mode: null,
                rewards: null,
                gold_until: null,
                plan: "free",
                plan_expiration_date: null,
                expo_push_tokens: null,
                fb_id: null,
                social_auth_type: "google",
                referrer_id: referrerId,
                affiliate_url: null,
                last_activity_at: new Date().toISOString(),
                energy_level: 100,
                affinity: null,
                distance: null,
                posts_count: 0,
                matches_count: 0,
                location: null,
                recommendations: null,
              };

              console.log("✅ User data prepared for app:", userData);

              set({
                user: userData,
                isAuthenticated: true,
                isLoading: false,
                error: null,
              });

              console.log("✅ Auth store updated successfully");
            } catch (error) {
              console.error("❌ Error in temporary user creation:", error);
              throw error;
            }
          } else if (googleAuthResult.authentication?.accessToken) {
            // Fallback para el caso donde ya tenemos el token de acceso
            console.log("✅ Google auth success, getting user info...");

            const googleUserData = await getGoogleUserInfo(
              googleAuthResult.authentication.accessToken
            );

            console.log("✅ Google user data received:", googleUserData);

            const user = await createOrUpdateUser(googleUserData, referrerId);
            console.log("✅ User created/updated successfully:", user);

            set({
              user,
              isAuthenticated: true,
              isLoading: false,
              error: null,
            });

            console.log("✅ Auth store updated successfully");
          } else {
            throw new Error("Google authentication failed - no authorization code or access token");
          }
        } catch (error) {
          console.error("❌ Login error:", error);
          set({
            isLoading: false,
            error: error instanceof Error ? error.message : "Login failed",
          });
          throw error;
        }
      },

      loginSignup: async (params: { key: string; userData: any }) => {
        // TODO: Implementar loginSignup para Facebook/Apple
        console.log("loginSignup called with:", params);
        throw new Error("loginSignup not implemented yet");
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
            error: null,
          });
        } catch (error) {
          set({
            isLoading: false,
            error: error instanceof Error ? error.message : "Logout failed",
          });
          throw error;
        }
      },

      loadSession: async () => {
        set({ isLoading: true });

        try {
          // Intentar obtener sesión de Supabase
          const { data: supabaseSession, error } = await supabase.auth.getSession();

          if (error) {
            console.error("Error getting Supabase session:", error);
            set({ isLoading: false, isAuthenticated: false, user: null });
            return;
          }

          if (supabaseSession.session) {
            // Si hay sesión de Supabase, obtener datos del usuario
            const { data: user, error: userError } = await (supabase as any)
              .from("users")
              .select("*")
              .eq("id", supabaseSession.session.user.id)
              .single();

            if (userError) throw userError;

            set({
              user,
              isAuthenticated: true,
              isLoading: false,
              error: null,
            });
          } else {
            // No hay sesión activa
            set({
              isLoading: false,
              isAuthenticated: false,
              user: null,
              error: null,
            });
          }
        } catch (error) {
          console.error("Error in loadSession:", error);
          set({
            isLoading: false,
            isAuthenticated: false,
            user: null,
            error: error instanceof Error ? error.message : "Failed to load session",
          });
        }
      },

      updateUser: async (updates: Partial<AuthUser>) => {
        const { user } = get();
        if (!user) throw new Error("No user logged in");

        set({ isLoading: true });

        try {
          const { data, error } = await (supabase as any)
            .from("users")
            .update({
              ...updates,
              last_activity_at: new Date().toISOString(),
            })
            .eq("id", user.id)
            .select()
            .single();

          if (error) throw error;

          set({
            user: data,
            isLoading: false,
            error: null,
          });
        } catch (error) {
          set({
            isLoading: false,
            error: error instanceof Error ? error.message : "Failed to update user",
          });
          throw error;
        }
      },

      clearError: () => set({ error: null }),

      // Funciones migradas del appUserSlice
      loadUser: async (userId: string) => {
        set({ isLoading: true, error: null });

        try {
          const { data, error } = await (supabase as any)
            .from("users")
            .select("*")
            .eq("id", userId)
            .single();

          if (error) throw error;

          set({
            user: data,
            isAuthenticated: true,
            isLoading: false,
            error: null,
          });
        } catch (error) {
          set({
            isLoading: false,
            error: error instanceof Error ? error.message : "Failed to load user",
          });
          throw error;
        }
      },

      updateUserEnergy: async (energyLevel: number) => {
        const { user } = get();
        if (!user) throw new Error("No user logged in");

        set({ isLoading: true });

        try {
          const { data, error } = await (supabase as any)
            .from("users")
            .update({
              energy_level: energyLevel,
              last_activity_at: new Date().toISOString(),
            })
            .eq("id", user.id)
            .select()
            .single();

          if (error) throw error;

          set({
            user: data,
            isLoading: false,
            error: null,
          });
        } catch (error) {
          set({
            isLoading: false,
            error: error instanceof Error ? error.message : "Failed to update energy",
          });
          throw error;
        }
      },

      logoutUser: async () => {
        const { user } = get();
        if (!user) return;

        set({ isLoading: true });

        try {
          // Remover token de push notifications del usuario
          const token = await getExpoPushToken();
          const currentTokens = (user.expo_push_tokens as string[]) || [];
          const updatedTokens = currentTokens.filter((t) => t !== token);

          // Actualizar usuario en Supabase
          await (supabase as any)
            .from("users")
            .update({
              expo_push_tokens: updatedTokens,
              last_activity_at: new Date().toISOString(),
            })
            .eq("id", user.id);

          // Cancelar todas las notificaciones programadas
          await Notifications.cancelAllScheduledNotificationsAsync();

          // Limpiar sesión de Supabase
          const { error } = await supabase.auth.signOut();
          if (error) throw error;

          set({
            user: null,
            isAuthenticated: false,
            isLoading: false,
            error: null,
          });
        } catch (error) {
          set({
            isLoading: false,
            error: error instanceof Error ? error.message : "Logout failed",
          });
          throw error;
        }
      },

      deleteUser: async () => {
        const { user } = get();
        if (!user) throw new Error("No user logged in");

        set({ isLoading: true });

        try {
          // Eliminar usuario de Supabase
          const { error } = await (supabase as any).from("users").delete().eq("id", user.id);

          if (error) throw error;

          // Cancelar todas las notificaciones programadas
          await Notifications.cancelAllScheduledNotificationsAsync();

          set({
            user: null,
            isAuthenticated: false,
            isLoading: false,
            error: null,
          });
        } catch (error) {
          set({
            isLoading: false,
            error: error instanceof Error ? error.message : "Failed to delete user",
          });
          throw error;
        }
      },
    }),
    {
      name: "auth-storage",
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
        },
      },
      partialize: (state) => ({
        user: state.user,
        isAuthenticated: state.isAuthenticated,
      }),
    }
  )
);
