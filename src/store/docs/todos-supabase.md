## **📋 LISTA EXTENSIVA DE USO DE REDUX Y LLAMADAS A API**

### **🔧 SLICES DE REDUX**

#### **Slices principales:**

1. [MIGRATED TO ZUSTAND!] **`src/store/appUserSlice.js`** - Usuario principal ✅
2. [MIGRATED TO ZUSTAND!] **`src/store/appStatusSlice.ts`** - Estado de la aplicación
3. [ELIMINATED] **`src/store/appSettingsSlice.js`** - Configuraciones
4. [ELIMINATED] **`src/store/messagesSlice.js`** - Mensajes de chat
5. [MIGRATED TO SUPABASE!] **`src/store/matchesSlice.js`** - Matches/coincidencias ✅
6. [ELIMINATED] **`src/store/cardsSlice.js`** - Tarjetas de recomendaciones
7. [ELIMINATED] **`src/store/adsSlice.js`** - Anuncios
8. **`src/store/relationsSlice.js`** - Relaciones (likes/dislikes)
9. **`src/store/profilingSlice.js`** - Perfil de usuario

#### **RTK Query APIs:**

10. [ELIMINATED] **`src/store/userApi.js`** - API de usuarios
11. [MIGRATED TO SUPABASE!] **`src/store/matchApi.js`** - API de matches ✅
12. **`src/store/relationApi.js`** - API de relaciones
13. [ELIMINATED] **`src/store/referralListApi.js`** - API de referidos

### **🎣 HOOKS PERSONALIZADOS**

#### **Hooks que usan Redux:**

14. **`src/hooks/useEnergy.ts`** - Sistema de energía
15. **`src/hooks/useSubscription.js`** - Suscripciones
16. **`src/hooks/useAppInit.js`** - Inicialización de la app
17. **`src/hooks/useBadgeCounter.ts`** - Contadores de badges
18. **`src/hooks/useChatConnection.js`** - Conexión de chat
19. **`src/hooks/useProfileForm.js`** - Formulario de perfil
20. **`src/hooks/useProfilingForm.js`** - Formulario de profiling
21. **`src/hooks/useSetupDeepLink.js`** - Deep links
22. [ELIMINATED]**`src/hooks/useVideoChatConnection.js`** - Video llamadas
23. **`src/hooks/useNotificationListeners.js`** - Notificaciones

#### **Hooks que usan Supabase/React Query:**

24. **`src/hooks/useChat.ts`** - Chat con Supabase
25. **`src/hooks/useMatches.ts`** - Matches con Supabase
26. **`src/hooks/useRecommendations.ts`** - Recomendaciones con Supabase
27. **`src/hooks/useRelations.ts`** - Relaciones con Supabase
28. **`src/hooks/useStorage.ts`** - Almacenamiento con Supabase
29. **`src/hooks/useUserActions.ts`** - Acciones de usuario con Supabase

### **🧩 COMPONENTES**

#### **Componentes que usan Redux:**

30. **`components/Navbar/BottomBar/BottomBar.tsx`** - Barra inferior
31. **`components/Navbar/TopBar/TopBar.tsx`** - Barra superior
32. **`components/PhotoSelector/PhotoSelector.tsx`** - Selector de fotos
33. **`components/UserProfile/ConnectActionBarWrapper/ConnectActionBarWrapper.tsx`** - Barra de acciones
34. **`components/UserProfile/ReportUserModal/ReportUserModal.tsx`** - Modal de reporte
35. **`components/UserProfile/BlockUserModal/BlockUserModal.tsx`** - Modal de bloqueo
36. **`components/Chat/giftedChat/CustomAudioMessage.tsx`** - Mensaje de audio
37. **`components/Banners/BannerCompleteProfile/BannerCompleteProfile.tsx`** - Banner de perfil completo
38. **`components/Banners/BannerReferAFriend/BannerReferAFriend.tsx`** - Banner de referidos
39. **`components/Login/LoginAppleButton/LoginAppleButton.js`** - Botón de login Apple
40. **`components/Login/LoginFacebookButton/LoginFacebookButton.js`** - Botón de login Facebook

### **📱 PANTALLAS DE LA APP**

#### **Pantallas que usan Redux:**

41. **`app/index.tsx`** - Pantalla principal
42. **`app/_layout.js`** - Layout principal
43. **`app/chat.tsx`** - Chat individual
44. **`app/modal/filters.tsx`** - Modal de filtros
45. **`app/modal/refer.tsx`** - Modal de referidos
46. **`app/modal/myenergy.tsx`** - Modal de energía
47. **`app/modal/userprofile.tsx`** - Modal de perfil de usuario
48. **`app/modal/match.tsx`** - Modal de match
49. **`app/main/chatList.tsx`** - Lista de chats
50. **`app/main/connections/matches.tsx`** - Pantalla de matches
51. **`app/main/connections/likes.tsx`** - Pantalla de likes
52. **`app/main/connections/dislikes.tsx`** - Pantalla de dislikes
53. **`app/main/connections/likesReceived.tsx`** - Pantalla de likes recibidos
54. **`app/main/profile.tsx`** - Perfil principal
55. **`app/settings/myphotos.tsx`** - Configuración de fotos
56. **`app/settings/preferences.tsx`** - Preferencias
57. **`app/profiling/_layout.js`** - Layout de profiling
58. **`app/onboarding.js`** - Onboarding

### **🔗 MÓDULOS**

#### **Módulos que usan Redux:**

59. **`modules/relation/application/useRelation.ts`** - Relaciones
60. **`modules/relation/application/useSwipeCard.ts`** - Swipe de tarjetas
61. **`modules/recommendation/application/useRecommendations.ts`** - Recomendaciones
62. **`modules/subscription/application/useSubscription.ts`** - Suscripciones
63. **`modules/storage/application/useUploadFile.ts`** - Subida de archivos

### **🛠️ UTILIDADES**

#### **Utilidades que usan authRequest/httpRequest:**

64. **`src/utils/http.js`** - Funciones HTTP principales
65. **`src/utils/notificationsUtils.js`** - Utilidades de notificaciones
66. **`src/utils/reportUtils.ts`** - Utilidades de reportes
67. **`src/utils/analyticsUtils.ts`** - Utilidades de analytics

### **📊 RESUMEN POR TIPO DE USO:**

#### **Usan `authRequest`:**

- **Slices:** appUserSlice, messagesSlice, cardsSlice, matchesSlice, adsSlice, relationsSlice, appSettingsSlice
- **Hooks:** useAppInit, useVideoChatConnection
- **Utilidades:** notificationsUtils, reportUtils

#### **Usan `httpRequest`:**

- **Hooks:** useVideoChatConnection
- **Utilidades:** http.js (función base)

#### **Usan Redux hooks (`useSelector`/`useDispatch`):**

- **40 archivos** en total incluyendo componentes, pantallas y hooks

#### **Usan RTK Query hooks:**

- **14 archivos** que usan hooks como `useGetUserProfileQuery`, `useGetUserMatchesQuery`, etc.

#### **Usan Supabase directamente:**

- **5 hooks nuevos** (useChat, useMatches, useRecommendations, useRelations, useStorage, useUserActions)

Esta lista representa **todos los archivos** en el proyecto que interactúan con el estado de Redux o realizan llamadas a la API a través de los métodos especificados.
