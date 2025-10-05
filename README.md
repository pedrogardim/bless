# Vine App - React Native con Expo

Este proyecto ha sido migrado de un monorepo con Turbo a una estructura simple de Expo.

## Estructura del Proyecto

```
vine/
├── app/                    # Páginas de la aplicación (Expo Router)
├── components/             # Componentes reutilizables
├── modules/               # Módulos de la aplicación
├── src/                   # Código fuente principal
│   ├── hooks/            # Custom hooks
│   ├── store/            # Estado global (Redux/Zustand)
│   ├── utils/            # Utilidades
│   └── translations/     # Archivos de traducción
├── types/                # Definiciones de tipos TypeScript
├── settings/             # Configuraciones de la aplicación
├── uikit/               # Sistema de diseño
├── assets/              # Recursos estáticos
├── reference/           # Código de referencia (API Node.js antigua)
└── supabase/           # Configuración de Supabase
```

## Migración Completada

- ✅ Eliminado Turbo y monorepo
- ✅ App Expo movido a la raíz
- ✅ Packages comunes integrados en el proyecto principal
- ✅ API Node.js movida a carpeta de referencia
- ✅ Importaciones actualizadas para usar rutas relativas
- ✅ Migración a Supabase en progreso

## Comandos Disponibles

```bash
# Desarrollo
yarn dev

# Android
yarn android

# iOS
yarn ios

# Web
yarn web

# Storybook
yarn storybook

# Linting
yarn lint
yarn lint-fix
```

## Tecnologías

- **Framework**: Expo con React Native
- **Navegación**: Expo Router
- **Estado**: Redux Toolkit + Zustand
- **Base de datos**: Supabase (migración desde MongoDB)
- **UI**: NativeWind (Tailwind CSS para React Native)
- **Autenticación**: Supabase Auth
- **API**: tRPC (migración en progreso)

## Notas de Migración

El proyecto está en proceso de migración de MongoDB a Supabase. El código de la API Node.js original se mantiene en la carpeta `reference/` para consulta durante la migración.
