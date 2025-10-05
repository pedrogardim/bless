# Migración de Autenticación Simplificada con Zustand

Esta guía describe la migración del sistema de autenticación a Supabase Auth con Google OAuth usando Zustand para el manejo de estado.

## 🎯 **Simplificación Realizada**

### **Antes (Redux + Múltiples archivos):**

- ❌ `authSlice.ts` - Redux slice complejo
- ❌ `lib/auth.ts` - 324 líneas de código
- ❌ `hooks/useAuth.ts` - Hook con Redux
- ❌ Configuración compleja de Redux

### **Después (Zustand + Un solo archivo):**

- ✅ `store/authStore.ts` - Un solo archivo con todo
- ✅ `hooks/useAuth.ts` - Hook simple de 30 líneas
- ✅ Componente de login simplificado
- ✅ Persistencia automática con AsyncStorage

## 📁 **Archivos del Sistema Simplificado**

### **1. `src/store/authStore.ts` - Store Principal**

```typescript
// Contiene todo el estado y lógica de autenticación
// - Estado del usuario
// - Funciones de login/logout
// - Persistencia automática
// - Manejo de errores
```

### **2. `src/hooks/useAuth.ts` - Hook Simplificado**

```typescript
// Hook de 30 líneas que expone:
// - Estado del usuario
// - Funciones de autenticación
// - Carga automática de sesión
```

### **3. `components/Login/LoginGoogleButton/LoginGoogleButton.js` - Componente Actualizado**

```javascript
// Componente simplificado que usa:
// - useAuth hook
// - Manejo automático de loading
// - Integración con Google OAuth
```

## 🚀 **Configuración Requerida**

### **1. Variables de Entorno**

```bash
# Supabase
EXPO_PUBLIC_SUPABASE_URL=https://tu-proyecto.supabase.co
EXPO_PUBLIC_SUPABASE_ANON_KEY=tu_anon_key

# Google OAuth
EXPO_PUBLIC_GOOGLE_IOS_CLIENT_ID=tu_google_ios_client_id
EXPO_PUBLIC_GOOGLE_ANDROID_CLIENT_ID=tu_google_android_client_id
EXPO_PUBLIC_GOOGLE_WEB_CLIENT_ID=tu_google_web_client_id
```

### **2. Dependencias**

```bash
# Ya incluidas en package.json
npm install zustand @supabase/supabase-js expo-auth-session
```

## 💻 **Uso en la Aplicación**

### **1. Hook useAuth**

```typescript
import { useAuth } from "src/hooks/useAuth";

const MyComponent = () => {
  const { user, isAuthenticated, loginWithGoogle, logout, isLoading } = useAuth();

  const handleLogin = async () => {
    try {
      await loginWithGoogle(referrerId);
    } catch (error) {
      console.error("Login failed:", error);
    }
  };

  return (
    <View>
      {isAuthenticated ? (
        <Text>Bienvenido, {user?.first_name}!</Text>
      ) : (
        <Button onPress={handleLogin} title="Login con Google" />
      )}
    </View>
  );
};
```

### **2. Componente de Login**

```typescript
import LoginGoogleButton from "components/Login/LoginGoogleButton/LoginGoogleButton";

const LoginScreen = () => {
  const handleLogin = (provider) => {
    console.log(`Login successful with ${provider}`);
    // Navegar a la siguiente pantalla
  };

  return (
    <View>
      <LoginGoogleButton setIsLoading={setIsLoading} onLogin={handleLogin} variant="primary" />
    </View>
  );
};
```

## 🔧 **Funciones Disponibles**

### **Estado:**

- `user` - Datos del usuario autenticado
- `isAuthenticated` - Boolean si está autenticado
- `isLoading` - Boolean si está cargando
- `error` - String con error si existe

### **Acciones:**

- `loginWithGoogle(referrerId?)` - Login con Google OAuth
- `logout()` - Cerrar sesión
- `updateUser(updates)` - Actualizar perfil
- `clearError()` - Limpiar errores

## 🎯 **Beneficios de la Simplificación**

### **1. Menos Código:**

- ✅ **324 líneas → 150 líneas** (53% menos código)
- ✅ **4 archivos → 2 archivos** (50% menos archivos)
- ✅ **Sin configuración de Redux**

### **2. Más Simple:**

- ✅ **Un solo store** con Zustand
- ✅ **Persistencia automática** con AsyncStorage
- ✅ **Hook simple** de 30 líneas
- ✅ **Sin boilerplate** de Redux

### **3. Mejor Performance:**

- ✅ **Menos re-renders** con Zustand
- ✅ **Persistencia selectiva** (solo user y isAuthenticated)
- ✅ **Carga automática** de sesión

### **4. Mejor Developer Experience:**

- ✅ **Tipado TypeScript** completo
- ✅ **IntelliSense** mejorado
- ✅ **Debugging** más fácil
- ✅ **Testing** más simple

## 🔄 **Flujo de Autenticación Simplificado**

```
1. Usuario hace clic en "Login con Google"
2. Google OAuth → Obtiene accessToken
3. getGoogleUserInfo() → Obtiene datos del usuario
4. createOrUpdateUser() → Crea/actualiza en Supabase
5. Zustand store se actualiza automáticamente
6. Persistencia automática en AsyncStorage
7. Componente se re-renderiza con nuevo estado
```

## 🐛 **Troubleshooting**

### **Problemas Comunes:**

1. **Error de configuración de Google OAuth:**

   ```bash
   # Verificar variables de entorno
   echo $EXPO_PUBLIC_GOOGLE_IOS_CLIENT_ID
   ```

2. **Error de Supabase:**

   ```bash
   # Verificar configuración
   echo $EXPO_PUBLIC_SUPABASE_URL
   ```

3. **Error de persistencia:**
   ```typescript
   // Verificar AsyncStorage
   import AsyncStorage from "@react-native-async-storage/async-storage";
   AsyncStorage.getItem("auth-storage").then(console.log);
   ```

## ✅ **Checklist de Migración**

- [x] Variables de entorno configuradas
- [x] Supabase Auth configurado con Google OAuth
- [x] Zustand store implementado
- [x] Hook useAuth simplificado
- [x] Componente LoginGoogleButton actualizado
- [x] Redux authSlice eliminado
- [x] Archivos innecesarios eliminados
- [x] Documentación actualizada

## 🚀 **Próximos Pasos**

1. **Testing:**

   - Probar login con Google
   - Verificar persistencia de sesión
   - Probar logout

2. **Optimizaciones:**

   - Agregar más providers OAuth
   - Implementar refresh tokens
   - Agregar 2FA

3. **Migrar otras funcionalidades:**
   - Chat en tiempo real
   - Sistema de matches
   - Notificaciones push

---

**¡Sistema de Autenticación Simplificado!** 🎉

Tu app ahora usa Supabase Auth con Google OAuth y Zustand para un manejo de estado simple y eficiente.
