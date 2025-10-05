-- Migración inicial: Esquema de base de datos para app de citas cristianas
-- Basado en los modelos MongoDB existentes

-- Habilitar extensiones necesarias
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "postgis";

-- Tabla de usuarios (equivalente a User2 en MongoDB)
CREATE TABLE users (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    email TEXT UNIQUE,
    
    -- Perfil del usuario
    first_name TEXT,
    last_name TEXT,
    bio TEXT,
    faith_description TEXT,
    images JSONB DEFAULT '[]'::jsonb, -- Array de URLs de imágenes
    gender TEXT CHECK (gender IN ('male', 'female', 'other')),
    birthday DATE,
    children BOOLEAN DEFAULT false,
    interests JSONB DEFAULT '[]'::jsonb, -- Array de intereses
    church TEXT,
    marital_status TEXT,
    drinking_habits TEXT,
    
    -- Preferencias de usuario
    invisible_mode BOOLEAN DEFAULT false,
    block_suggestion BOOLEAN DEFAULT false,
    block_instant BOOLEAN DEFAULT false,
    push_on_message BOOLEAN DEFAULT true,
    push_on_like BOOLEAN DEFAULT true,
    push_on_connect BOOLEAN DEFAULT true,
    
    -- Filtros de búsqueda
    filter_distance INTEGER DEFAULT 50, -- en km
    filter_age_range JSONB DEFAULT '[18, 65]'::jsonb, -- [min, max]
    filter_relationship TEXT,
    filter_show_gender TEXT,
    filter_children TEXT,
    filter_sort_mode TEXT DEFAULT 'distance',
    
    -- Sistema de recompensas
    rewards JSONB DEFAULT '{
        "extraInterests": false,
        "extraImages": false,
        "completedBio": false,
        "maritalStatus": false,
        "drinkingHabits": false,
        "firstLikeReceived": null,
        "firstConnection": null
    }'::jsonb,
    
    -- Plan premium
    gold_until TIMESTAMP WITH TIME ZONE,
    plan TEXT DEFAULT 'free',
    plan_expiration_date TIMESTAMP WITH TIME ZONE,
    
    -- Tokens y autenticación
    expo_push_tokens JSONB DEFAULT '[]'::jsonb,
    fb_id TEXT UNIQUE,
    social_auth_type TEXT,
    referrer_id UUID REFERENCES users(id),
    affiliate_url TEXT,
    platform TEXT,
    
    -- Metadatos
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    last_login_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    last_activity_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    
    -- Sistema de energía y afinidad
    energy_level INTEGER DEFAULT 100,
    affinity REAL DEFAULT 0.0,
    distance REAL, -- Distancia calculada dinámicamente
    
    -- Contadores
    posts_count INTEGER DEFAULT 0,
    matches_count INTEGER DEFAULT 0,
    
    -- Ubicación (usando PostGIS)
    location GEOGRAPHY(POINT, 4326),
    
    -- Recomendaciones
    recommendations JSONB DEFAULT '[]'::jsonb
);

-- Tabla de posts (equivalente a Post en MongoDB)
CREATE TABLE posts (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    image_url TEXT,
    caption TEXT,
    category TEXT,
    location GEOGRAPHY(POINT, 4326),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    reactions JSONB DEFAULT '[]'::jsonb -- Array de reacciones
);

-- Tabla de relaciones/swipes (equivalente a Relation2 en MongoDB)
CREATE TABLE relations (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    target_user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    swipe_type TEXT NOT NULL CHECK (swipe_type IN ('like', 'dislike', 'super_like')),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    
    UNIQUE(user_id, target_user_id)
);

-- Tabla de matches (equivalente a Match2 en MongoDB)
CREATE TABLE matches (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user1_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    user2_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    deleted BOOLEAN DEFAULT false,
    is_instant BOOLEAN DEFAULT false,
    
    UNIQUE(user1_id, user2_id),
    CHECK (user1_id < user2_id) -- Evitar duplicados
);

-- Tabla de mensajes (equivalente a Message en MongoDB)
CREATE TABLE messages (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    conversation_id UUID NOT NULL REFERENCES matches(id) ON DELETE CASCADE,
    sender_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    text TEXT,
    image_url TEXT,
    audio_url TEXT,
    location GEOGRAPHY(POINT, 4326),
    sent BOOLEAN DEFAULT false,
    received BOOLEAN DEFAULT false,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Tabla de reportes
CREATE TABLE reports (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    reporter_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    reported_user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    reason TEXT NOT NULL,
    description TEXT,
    status TEXT DEFAULT 'pending' CHECK (status IN ('pending', 'reviewed', 'resolved', 'dismissed')),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Tabla de anuncios
CREATE TABLE ads (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    title TEXT NOT NULL,
    description TEXT,
    image_url TEXT,
    target_audience JSONB, -- Configuración de audiencia
    start_date TIMESTAMP WITH TIME ZONE,
    end_date TIMESTAMP WITH TIME ZONE,
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Tabla de configuración de la app
CREATE TABLE settings (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    key TEXT UNIQUE NOT NULL,
    value JSONB NOT NULL,
    description TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Tabla de estadísticas
CREATE TABLE stats (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    metric TEXT NOT NULL,
    value JSONB NOT NULL,
    date DATE DEFAULT CURRENT_DATE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    
    UNIQUE(metric, date)
);

-- Tabla de recompensas
CREATE TABLE rewards (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    type TEXT NOT NULL, -- 'energy', 'premium_time', 'feature_unlock'
    amount INTEGER NOT NULL,
    description TEXT,
    expires_at TIMESTAMP WITH TIME ZONE,
    used BOOLEAN DEFAULT false,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Tabla de usuarios eliminados (para auditoría)
CREATE TABLE deleted_users (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_data JSONB NOT NULL, -- Datos del usuario eliminado
    matches_data JSONB DEFAULT '[]'::jsonb, -- Datos de matches
    relations_data JSONB DEFAULT '[]'::jsonb, -- Datos de relaciones
    deleted_by TEXT, -- 'user', 'admin', 'system'
    deleted_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Índices para optimizar consultas
CREATE INDEX idx_users_email ON users(email);
CREATE INDEX idx_users_gender ON users(gender);
CREATE INDEX idx_users_birthday ON users(birthday);
CREATE INDEX idx_users_location ON users USING GIST(location);
CREATE INDEX idx_users_last_activity ON users(last_activity_at);
CREATE INDEX idx_users_created_at ON users(created_at);

CREATE INDEX idx_posts_user_id ON posts(user_id);
CREATE INDEX idx_posts_created_at ON posts(created_at);
CREATE INDEX idx_posts_location ON posts USING GIST(location);

CREATE INDEX idx_relations_user_id ON relations(user_id);
CREATE INDEX idx_relations_target_user_id ON relations(target_user_id);
CREATE INDEX idx_relations_swipe_type ON relations(swipe_type);

CREATE INDEX idx_matches_user1_id ON matches(user1_id);
CREATE INDEX idx_matches_user2_id ON matches(user2_id);
CREATE INDEX idx_matches_created_at ON matches(created_at);

CREATE INDEX idx_messages_conversation_id ON messages(conversation_id);
CREATE INDEX idx_messages_sender_id ON messages(sender_id);
CREATE INDEX idx_messages_created_at ON messages(created_at);

CREATE INDEX idx_reports_reporter_id ON reports(reporter_id);
CREATE INDEX idx_reports_reported_user_id ON reports(reported_user_id);
CREATE INDEX idx_reports_status ON reports(status);

-- Comentarios en las tablas
COMMENT ON TABLE users IS 'Usuarios de la aplicación de citas cristianas';
COMMENT ON TABLE posts IS 'Posts/publicaciones de los usuarios';
COMMENT ON TABLE relations IS 'Relaciones de swipe entre usuarios (likes/dislikes)';
COMMENT ON TABLE matches IS 'Matches entre usuarios que se han dado like mutuamente';
COMMENT ON TABLE messages IS 'Mensajes entre usuarios en conversaciones';
COMMENT ON TABLE reports IS 'Reportes de usuarios';
COMMENT ON TABLE ads IS 'Anuncios de la aplicación';
COMMENT ON TABLE settings IS 'Configuración general de la aplicación';
COMMENT ON TABLE stats IS 'Estadísticas de la aplicación';
COMMENT ON TABLE rewards IS 'Sistema de recompensas para usuarios';
COMMENT ON TABLE deleted_users IS 'Auditoría de usuarios eliminados';
