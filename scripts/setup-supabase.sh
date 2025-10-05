#!/bin/bash

# Script de configuración inicial de Supabase
# Este script instala Supabase CLI y configura el proyecto

set -e

echo "🚀 Configurando Supabase para el proyecto Vine..."

# Colores para output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Función para imprimir mensajes con colores
print_message() {
    echo -e "${GREEN}✅ $1${NC}"
}

print_warning() {
    echo -e "${YELLOW}⚠️  $1${NC}"
}

print_error() {
    echo -e "${RED}❌ $1${NC}"
}

print_info() {
    echo -e "${BLUE}ℹ️  $1${NC}"
}

# Verificar si Node.js está instalado
if ! command -v node &> /dev/null; then
    print_error "Node.js no está instalado. Por favor instala Node.js 18+ primero."
    exit 1
fi

print_info "Node.js encontrado: $(node --version)"

# Verificar si npm está instalado
if ! command -v npm &> /dev/null; then
    print_error "npm no está instalado."
    exit 1
fi

print_info "npm encontrado: $(npm --version)"

# Instalar Supabase CLI
print_info "Instalando Supabase CLI..."
if ! command -v supabase &> /dev/null; then
    npm install -g supabase
    print_message "Supabase CLI instalado exitosamente"
else
    print_message "Supabase CLI ya está instalado: $(supabase --version)"
fi

# Verificar si Docker está instalado (requerido para desarrollo local)
print_info "Verificando Docker..."
if ! command -v docker &> /dev/null; then
    print_warning "Docker no está instalado. Es requerido para desarrollo local con Supabase."
    print_info "Puedes instalarlo desde: https://docs.docker.com/get-docker/"
else
    print_message "Docker encontrado: $(docker --version)"
fi

# Crear directorio supabase si no existe
if [ ! -d "supabase" ]; then
    print_info "Inicializando proyecto Supabase..."
    supabase init
    print_message "Proyecto Supabase inicializado"
else
    print_message "Directorio supabase ya existe"
fi

# Verificar archivo de configuración
if [ ! -f "supabase/config.toml" ]; then
    print_error "Archivo supabase/config.toml no encontrado"
    exit 1
fi

print_message "Archivo de configuración encontrado"

# Crear archivo .env si no existe
if [ ! -f ".env" ]; then
    print_info "Creando archivo .env..."
    cp env.example .env
    print_warning "Archivo .env creado. Por favor configura las variables de entorno."
else
    print_message "Archivo .env ya existe"
fi

# Instalar dependencias del proyecto
print_info "Instalando dependencias del proyecto..."
npm install

# Instalar dependencias específicas para migración
print_info "Instalando dependencias para migración..."
npm install mongodb dotenv @supabase/supabase-js

print_message "Dependencias instaladas"

# Verificar estructura de directorios
print_info "Verificando estructura de directorios..."

required_dirs=("supabase/migrations" "scripts" "apps/expo-app/src/lib")
for dir in "${required_dirs[@]}"; do
    if [ ! -d "$dir" ]; then
        print_error "Directorio requerido no encontrado: $dir"
        exit 1
    fi
done

print_message "Estructura de directorios verificada"

# Verificar archivos de migración
migration_files=("supabase/migrations/001_initial_schema.sql" "supabase/migrations/002_rls_policies.sql")
for file in "${migration_files[@]}"; do
    if [ ! -f "$file" ]; then
        print_error "Archivo de migración no encontrado: $file"
        exit 1
    fi
done

print_message "Archivos de migración verificados"

# Verificar archivos de configuración de la app
app_files=("apps/expo-app/src/lib/supabase.ts" "apps/expo-app/types/database.types.ts")
for file in "${app_files[@]}"; do
    if [ ! -f "$file" ]; then
        print_error "Archivo de configuración de app no encontrado: $file"
        exit 1
    fi
done

print_message "Archivos de configuración de app verificados"

# Mostrar próximos pasos
echo ""
print_message "¡Configuración inicial completada!"
echo ""
print_info "Próximos pasos:"
echo "1. Configura las variables de entorno en el archivo .env"
echo "2. Crea un proyecto en Supabase (https://supabase.com)"
echo "3. Ejecuta las migraciones: supabase db push"
echo "4. Configura OAuth providers en el dashboard de Supabase"
echo "5. Ejecuta la migración de datos: node scripts/migrate-to-supabase.js"
echo ""
print_info "Para más información, consulta SUPABASE_MIGRATION.md"
echo ""

# Verificar si el usuario quiere iniciar Supabase localmente
read -p "¿Quieres iniciar Supabase localmente ahora? (y/n): " -n 1 -r
echo
if [[ $REPLY =~ ^[Yy]$ ]]; then
    print_info "Iniciando Supabase localmente..."
    if command -v docker &> /dev/null; then
        supabase start
        print_message "Supabase iniciado localmente"
        print_info "Dashboard local: http://localhost:54323"
        print_info "API local: http://localhost:54321"
    else
        print_warning "Docker no está disponible. No se puede iniciar Supabase localmente."
    fi
fi

print_message "¡Setup completado! 🎉"
