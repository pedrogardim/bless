import { create } from "zustand";
import { persist } from "zustand/middleware";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { supabase } from "../lib/supabase";
import * as Google from "expo-auth-session/providers/google";
import * as WebBrowser from "expo-web-browser";
import { Platform } from "react-native";
import * as Notifications from "expo-notifications";
import { getExpoPushToken } from "../utils/notificationsUtils";

// Configurar WebBrowser para OAuth
WebBrowser.maybeCompleteAuthSession();

export interface AuthUser {
  id: string;
  email: string | null;
  first_name: string | null;
  last_name: string | null;
  bio?: string | null;
  faith_description?: string | null;
  images?: any;
  gender?: string | null;
  birthday?: string | null;
  children?: boolean | null;
  interests?: any;
  church?: string | null;
  marital_status?: string | null;
  drinking_habits?: string | null;
  invisible_mode?: boolean | null;
  block_suggestion?: boolean | null;
  block_instant?: boolean | null;
  push_on_message?: boolean | null;
  push_on_like?: boolean | null;
  push_on_connect?: boolean | null;
  filter_distance?: number | null;
  filter_age_range?: any;
  filter_relationship?: string | null;
  filter_show_gender?: string | null;
  filter_children?: string | null;
  filter_sort_mode?: string | null;
  rewards?: any;
  gold_until?: string | null;
  plan?: string | null;
  plan_expiration_date?: string | null;
  expo_push_tokens?: any;
  fb_id?: string | null;
  social_auth_type?: string | null;
  referrer_id?: string | null;
  affiliate_url?: string | null;
  platform?: string | null;
  created_at?: string | null;
  last_login_at?: string | null;
  last_activity_at?: string | null;
  energy_level?: number | null;
  affinity?: number | null;
  distance?: number | null;
  posts_count?: number | null;
  matches_count?: number | null;
  location?: any;
  recommendations?: any;
}

interface AuthState {
  user: AuthUser | null;
  isLoading: boolean;
  isAuthenticated: boolean;
  error: string | null;

  // Acciones básicas
  loginWithGoogle: (referrerId?: string) => Promise<void>;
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

// Función para intercambiar código por token de acceso usando PKCE
const exchangeCodeForToken = async (code: string, codeVerifier?: string) => {
  const params = new URLSearchParams({
    client_id: process.env.EXPO_PUBLIC_GOOGLE_WEB_CLIENT_ID || "",
    code: code,
    grant_type: "authorization_code",
    redirect_uri: "io.lightstand.bless://",
  });

  // Agregar code_verifier si está disponible (PKCE)
  if (codeVerifier) {
    params.append("code_verifier", codeVerifier);
  }

  const response = await fetch("https://oauth2.googleapis.com/token", {
    method: "POST",
    headers: {
      "Content-Type": "application/x-www-form-urlencoded",
    },
    body: params.toString(),
  });

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(`Failed to exchange code for token: ${errorText}`);
  }

  const tokenData = await response.json();
  return tokenData.access_token;
};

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
