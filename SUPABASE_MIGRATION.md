# Migración a Supabase - Guía Completa

Este documento describe el proceso de migración de la aplicación de citas cristianas Vine de MongoDB/Node.js a Supabase.

## 🎯 Objetivo

Migrar completamente la aplicación de:

- **Backend**: Node.js + MongoDB + Fastify → Supabase (PostgreSQL + Edge Functions)
- **Autenticación**: JWT personalizado → Supabase Auth con OAuth
- **Real-time**: Socket.io → Supabase Realtime
- **Base de datos**: MongoDB → PostgreSQL con PostGIS

## 📋 Prerrequisitos

1. **Cuenta de Supabase**: [Crear cuenta en supabase.com](https://supabase.com)
2. **Node.js**: Versión 18+ instalada
3. **Datos de MongoDB**: Acceso a la base de datos actual para migración

## 🚀 Configuración Inicial

### 1. Crear Proyecto en Supabase

1. Ve a [supabase.com](https://supabase.com) y crea una nueva cuenta
2. Crea un nuevo proyecto:
   - **Nombre**: `vine-dating-app`
   - **Región**: Elige la más cercana a tus usuarios
   - **Plan**: Pro (para producción) o Free (para desarrollo)

### 2. Configurar Variables de Entorno

Copia el archivo `env.example` a `.env` y configura las siguientes variables:

```bash
# Supabase Configuration
SUPABASE_URL=https://tu-proyecto.supabase.co
SUPABASE_ANON_KEY=tu_anon_key_aqui
SUPABASE_SERVICE_ROLE_KEY=tu_service_role_key_aqui

# OAuth Configuration (opcional para desarrollo)
SUPABASE_AUTH_EXTERNAL_APPLE_CLIENT_ID=tu_apple_client_id
SUPABASE_AUTH_EXTERNAL_APPLE_SECRET=tu_apple_secret
SUPABASE_AUTH_EXTERNAL_APPLE_REDIRECT_URI=tu_apple_redirect_uri

SUPABASE_AUTH_EXTERNAL_GOOGLE_CLIENT_ID=tu_google_client_id
SUPABASE_AUTH_EXTERNAL_GOOGLE_SECRET=tu_google_secret
SUPABASE_AUTH_EXTERNAL_GOOGLE_REDIRECT_URI=tu_google_redirect_uri

# Para Expo (React Native)
EXPO_PUBLIC_SUPABASE_URL=https://tu-proyecto.supabase.co
EXPO_PUBLIC_SUPABASE_ANON_KEY=tu_anon_key_aqui
```

### 3. Instalar Dependencias

```bash
# En la raíz del proyecto
npm install

# En la app de Expo
cd apps/expo-app
npm install @supabase/supabase-js
```

## 🗄️ Configuración de Base de Datos

### 1. Aplicar Migraciones

Las migraciones ya están creadas en `supabase/migrations/`. Para aplicarlas:

```bash
# Si tienes Supabase CLI instalado
supabase db push

# O ejecuta las migraciones manualmente en el SQL Editor de Supabase
```

### 2. Verificar Esquema

Después de aplicar las migraciones, verifica que las siguientes tablas estén creadas:

- ✅ `users` - Perfiles de usuarios
- ✅ `posts` - Posts/publicaciones
- ✅ `relations` - Swipes/likes entre usuarios
- ✅ `matches` - Matches entre usuarios
- ✅ `messages` - Mensajes de chat
- ✅ `reports` - Reportes de usuarios
- ✅ `ads` - Anuncios
- ✅ `settings` - Configuración de la app
- ✅ `stats` - Estadísticas
- ✅ `rewards` - Sistema de recompensas
- ✅ `deleted_users` - Auditoría de usuarios eliminados

## 🔐 Configuración de Autenticación

### 1. Configurar OAuth Providers

En el dashboard de Supabase, ve a **Authentication > Providers** y configura:

#### Apple Sign-In

1. Habilita "Apple"
2. Configura el `Client ID` y `Secret` de Apple
3. Configura la `Redirect URI`

#### Google Sign-In

1. Habilita "Google"
2. Configura el `Client ID` y `Secret` de Google
3. Configura la `Redirect URI`

### 2. Configurar Row Level Security (RLS)

Las políticas de RLS ya están configuradas en la migración `002_rls_policies.sql`. Esto asegura que:

- Los usuarios solo pueden ver/editar sus propios datos
- Los perfiles son públicos para descubrimiento
- Los mensajes solo son visibles para participantes del match
- Los matches solo son visibles para los participantes

## 📱 Migración de Datos

### 1. Ejecutar Script de Migración

```bash
# Instalar dependencias para el script
npm install mongodb dotenv

# Ejecutar migración
node scripts/migrate-to-supabase.js
```

El script migrará automáticamente:

- ✅ Usuarios
- ✅ Posts
- ✅ Relaciones/Swipes
- ✅ Matches
- ✅ Mensajes

### 2. Verificar Migración

Después de la migración, verifica en el dashboard de Supabase que los datos se hayan migrado correctamente.

## 🔄 Configuración de Realtime

### 1. Habilitar Realtime

En el dashboard de Supabase:

1. Ve a **Database > Replication**
2. Habilita Realtime para las tablas:
   - `messages` (para chat en tiempo real)
   - `matches` (para notificaciones de nuevos matches)
   - `posts` (para feed en tiempo real)

### 2. Configurar Listeners en la App

El cliente Supabase ya está configurado con listeners de Realtime en `apps/expo-app/src/lib/supabase.ts`.

## 📱 Actualización de la App Móvil

### 1. Configurar Cliente Supabase

El cliente ya está configurado en `apps/expo-app/src/lib/supabase.ts` con:

- ✅ Autenticación automática
- ✅ Persistencia de sesión
- ✅ Listeners de Realtime
- ✅ Funciones auxiliares para todas las operaciones

### 2. Reemplazar Llamadas HTTP

Reemplaza gradualmente las llamadas HTTP actuales con las funciones de Supabase:

```typescript
// Antes (HTTP)
const response = await authRequest("users/profile", userData, "POST");

// Después (Supabase)
const { data, error } = await supabase.from("users").update(userData).eq("id", userId);
```

### 3. Actualizar Autenticación

Reemplaza el sistema de autenticación actual:

```typescript
// Antes (JWT personalizado)
const token = await AsyncStorage.getItem("jwtToken");

// Después (Supabase Auth)
const {
  data: { session },
} = await supabase.auth.getSession();
```

## 🧪 Testing

### 1. Testing Local

```bash
# Iniciar Supabase localmente
supabase start

# Ejecutar tests
npm test
```

### 2. Testing en Producción

1. Configura un proyecto de staging en Supabase
2. Migra datos de prueba
3. Prueba todas las funcionalidades principales
4. Verifica performance y escalabilidad

## 🚀 Deploy

### 1. Configurar Producción

1. Crea un proyecto de producción en Supabase
2. Configura las variables de entorno de producción
3. Aplica todas las migraciones
4. Migra datos de producción

### 2. Actualizar App Stores

1. Actualiza la configuración de OAuth en las stores
2. Actualiza las URLs de callback
3. Sube la nueva versión de la app

## 📊 Monitoreo

### 1. Dashboard de Supabase

Monitorea en tiempo real:

- ✅ Uso de la base de datos
- ✅ Performance de queries
- ✅ Uso de autenticación
- ✅ Uso de Realtime
- ✅ Logs de Edge Functions

### 2. Métricas Importantes

- **Latencia de queries**: < 100ms
- **Uso de Realtime**: Monitorear conexiones concurrentes
- **Autenticación**: Tasa de éxito de login
- **Storage**: Uso de almacenamiento de archivos

## 🔧 Troubleshooting

### Problemas Comunes

1. **Error de RLS**: Verificar que las políticas estén configuradas correctamente
2. **Timeout de Realtime**: Verificar configuración de red y firewalls
3. **Error de OAuth**: Verificar configuración de providers
4. **Migración fallida**: Verificar conectividad a MongoDB y permisos

### Logs y Debugging

```typescript
// Habilitar logs detallados de Supabase
const supabase = createClient(url, key, {
  auth: {
    debug: true,
  },
});
```

## 📚 Recursos Adicionales

- [Documentación de Supabase](https://supabase.com/docs)
- [Guía de Migración de MongoDB](https://supabase.com/docs/guides/database/migrating-from-mongodb)
- [React Native con Supabase](https://supabase.com/docs/guides/getting-started/tutorials/with-expo-react-native)
- [Supabase Auth](https://supabase.com/docs/guides/auth)
- [Supabase Realtime](https://supabase.com/docs/guides/realtime)

## ✅ Checklist de Migración

- [ ] Proyecto Supabase creado
- [ ] Variables de entorno configuradas
- [ ] Migraciones aplicadas
- [ ] RLS configurado
- [ ] OAuth providers configurados
- [ ] Datos migrados
- [ ] Realtime configurado
- [ ] App móvil actualizada
- [ ] Testing completado
- [ ] Deploy a producción
- [ ] Monitoreo configurado

---

**¡Felicitaciones!** 🎉 Has migrado exitosamente tu aplicación de MongoDB a Supabase. Tu app ahora tiene:

- ✅ Base de datos PostgreSQL más robusta
- ✅ Autenticación OAuth integrada
- ✅ Realtime nativo
- ✅ Escalabilidad automática
- ✅ Dashboard de monitoreo
- ✅ Backup automático
- ✅ Seguridad de nivel empresarial
