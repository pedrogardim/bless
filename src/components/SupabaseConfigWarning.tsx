import React from "react";
import { View, Text, ScrollView, Alert } from "react-native";
import { Button } from "uikit";
import { getSupabaseConfig } from "../lib/supabase";

export const SupabaseConfigWarning = () => {
  const config = getSupabaseConfig();

  if (config.isConfigured) {
    return null; // No mostrar nada si está configurado
  }

  const showInstructions = () => {
    Alert.alert(
      "Configuración Requerida",
      `Para usar la aplicación, necesitas configurar Supabase:

1. Copia env.example a .env:
   cp env.example .env

2. Configura tus credenciales de Supabase:
   EXPO_PUBLIC_SUPABASE_URL=tu_url_supabase
   EXPO_PUBLIC_SUPABASE_ANON_KEY=tu_key_supabase

3. Reinicia la aplicación

¿Necesitas ayuda para configurar Supabase?`,
      [
        { text: "Cancelar", style: "cancel" },
        {
          text: "Ver Documentación",
          onPress: () => {
            // Aquí podrías abrir un enlace a la documentación
            console.log("Abrir documentación de Supabase");
          },
        },
      ]
    );
  };

  return (
    <View className="flex-1 bg-red-50 p-4 justify-center">
      <ScrollView className="flex-1">
        <View className="bg-white rounded-lg p-6 shadow-lg">
          <Text className="text-2xl font-bold text-red-600 mb-4 text-center">
            ⚠️ Configuración Requerida
          </Text>

          <Text className="text-lg text-gray-800 mb-4">
            Para usar la aplicación, necesitas configurar Supabase:
          </Text>

          <View className="bg-gray-100 p-4 rounded-lg mb-4">
            <Text className="text-sm font-mono text-gray-700 mb-2">Estado actual:</Text>
            <Text className="text-sm text-gray-600">
              • URL: {config.hasUrl ? "✅ Configurada" : "❌ Faltante"}
            </Text>
            <Text className="text-sm text-gray-600">
              • Key: {config.hasKey ? "✅ Configurada" : "❌ Faltante"}
            </Text>
          </View>

          <View className="space-y-3">
            <Text className="text-base font-semibold text-gray-800">Pasos para configurar:</Text>

            <Text className="text-sm text-gray-700">1. Copia el archivo de ejemplo:</Text>
            <View className="bg-gray-800 p-2 rounded">
              <Text className="text-green-400 font-mono text-xs">cp env.example .env</Text>
            </View>

            <Text className="text-sm text-gray-700 mt-3">
              2. Edita el archivo .env y configura:
            </Text>
            <View className="bg-gray-800 p-2 rounded">
              <Text className="text-green-400 font-mono text-xs">
                EXPO_PUBLIC_SUPABASE_URL=tu_url_supabase{"\n"}
                EXPO_PUBLIC_SUPABASE_ANON_KEY=tu_key_supabase
              </Text>
            </View>

            <Text className="text-sm text-gray-700 mt-3">3. Reinicia la aplicación</Text>
          </View>

          <Button
            label="Ver Instrucciones Detalladas"
            variant="primary"
            block
            className="mt-6"
            onPress={showInstructions}
          />
        </View>
      </ScrollView>
    </View>
  );
};
