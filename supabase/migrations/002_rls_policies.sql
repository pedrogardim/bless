-- Configuración de Row Level Security (RLS) para todas las tablas
-- Esto asegura que los usuarios solo puedan acceder a sus propios datos

-- Habilitar RLS en todas las tablas
ALTER TABLE users ENABLE ROW LEVEL SECURITY;
ALTER TABLE posts ENABLE ROW LEVEL SECURITY;
ALTER TABLE relations ENABLE ROW LEVEL SECURITY;
ALTER TABLE matches ENABLE ROW LEVEL SECURITY;
ALTER TABLE messages ENABLE ROW LEVEL SECURITY;
ALTER TABLE reports ENABLE ROW LEVEL SECURITY;
ALTER TABLE ads ENABLE ROW LEVEL SECURITY;
ALTER TABLE settings ENABLE ROW LEVEL SECURITY;
ALTER TABLE stats ENABLE ROW LEVEL SECURITY;
ALTER TABLE rewards ENABLE ROW LEVEL SECURITY;
ALTER TABLE deleted_users ENABLE ROW LEVEL SECURITY;

-- =============================================
-- POLÍTICAS PARA USUARIOS
-- =============================================

-- Los usuarios pueden ver su propio perfil
CREATE POLICY "Users can view own profile" ON users
    FOR SELECT USING (auth.uid()::text = id::text);

-- Los usuarios pueden actualizar su propio perfil
CREATE POLICY "Users can update own profile" ON users
    FOR UPDATE USING (auth.uid()::text = id::text);

-- Los usuarios pueden insertar su propio perfil
CREATE POLICY "Users can insert own profile" ON users
    FOR INSERT WITH CHECK (auth.uid()::text = id::text);

-- Los usuarios pueden ver otros perfiles (para descubrimiento)
CREATE POLICY "Users can view other profiles" ON users
    FOR SELECT USING (true);

-- =============================================
-- POLÍTICAS PARA POSTS
-- =============================================

-- Los usuarios pueden ver todos los posts
CREATE POLICY "Users can view all posts" ON posts
    FOR SELECT USING (true);

-- Los usuarios pueden crear sus propios posts
CREATE POLICY "Users can create own posts" ON posts
    FOR INSERT WITH CHECK (auth.uid()::text = user_id::text);

-- Los usuarios pueden actualizar sus propios posts
CREATE POLICY "Users can update own posts" ON posts
    FOR UPDATE USING (auth.uid()::text = user_id::text);

-- Los usuarios pueden eliminar sus propios posts
CREATE POLICY "Users can delete own posts" ON posts
    FOR DELETE USING (auth.uid()::text = user_id::text);

-- =============================================
-- POLÍTICAS PARA RELACIONES (SWIPES)
-- =============================================

-- Los usuarios pueden ver sus propias relaciones
CREATE POLICY "Users can view own relations" ON relations
    FOR SELECT USING (auth.uid()::text = user_id::text);

-- Los usuarios pueden crear relaciones (swipes)
CREATE POLICY "Users can create own relations" ON relations
    FOR INSERT WITH CHECK (auth.uid()::text = user_id::text);

-- Los usuarios pueden actualizar sus propias relaciones
CREATE POLICY "Users can update own relations" ON relations
    FOR UPDATE USING (auth.uid()::text = user_id::text);

-- =============================================
-- POLÍTICAS PARA MATCHES
-- =============================================

-- Los usuarios pueden ver matches donde participan
CREATE POLICY "Users can view own matches" ON matches
    FOR SELECT USING (
        auth.uid()::text = user1_id::text OR 
        auth.uid()::text = user2_id::text
    );

-- Los usuarios pueden crear matches (cuando ambos dan like)
CREATE POLICY "Users can create matches" ON matches
    FOR INSERT WITH CHECK (
        auth.uid()::text = user1_id::text OR 
        auth.uid()::text = user2_id::text
    );

-- Los usuarios pueden actualizar matches donde participan
CREATE POLICY "Users can update own matches" ON matches
    FOR UPDATE USING (
        auth.uid()::text = user1_id::text OR 
        auth.uid()::text = user2_id::text
    );

-- =============================================
-- POLÍTICAS PARA MENSAJES
-- =============================================

-- Los usuarios pueden ver mensajes de sus conversaciones
CREATE POLICY "Users can view messages in own conversations" ON messages
    FOR SELECT USING (
        EXISTS (
            SELECT 1 FROM matches 
            WHERE matches.id = messages.conversation_id 
            AND (
                matches.user1_id::text = auth.uid()::text OR 
                matches.user2_id::text = auth.uid()::text
            )
        )
    );

-- Los usuarios pueden enviar mensajes en sus conversaciones
CREATE POLICY "Users can send messages in own conversations" ON messages
    FOR INSERT WITH CHECK (
        auth.uid()::text = sender_id::text AND
        EXISTS (
            SELECT 1 FROM matches 
            WHERE matches.id = conversation_id 
            AND (
                matches.user1_id::text = auth.uid()::text OR 
                matches.user2_id::text = auth.uid()::text
            )
        )
    );

-- Los usuarios pueden actualizar sus propios mensajes
CREATE POLICY "Users can update own messages" ON messages
    FOR UPDATE USING (auth.uid()::text = sender_id::text);

-- =============================================
-- POLÍTICAS PARA REPORTES
-- =============================================

-- Los usuarios pueden ver sus propios reportes
CREATE POLICY "Users can view own reports" ON reports
    FOR SELECT USING (auth.uid()::text = reporter_id::text);

-- Los usuarios pueden crear reportes
CREATE POLICY "Users can create reports" ON reports
    FOR INSERT WITH CHECK (auth.uid()::text = reporter_id::text);

-- Los usuarios pueden actualizar sus propios reportes
CREATE POLICY "Users can update own reports" ON reports
    FOR UPDATE USING (auth.uid()::text = reporter_id::text);

-- =============================================
-- POLÍTICAS PARA ANUNCIOS
-- =============================================

-- Todos los usuarios autenticados pueden ver anuncios activos
CREATE POLICY "Users can view active ads" ON ads
    FOR SELECT USING (
        is_active = true AND 
        (start_date IS NULL OR start_date <= NOW()) AND
        (end_date IS NULL OR end_date >= NOW())
    );

-- =============================================
-- POLÍTICAS PARA CONFIGURACIÓN
-- =============================================

-- Todos los usuarios pueden leer configuración pública
CREATE POLICY "Users can view settings" ON settings
    FOR SELECT USING (true);

-- =============================================
-- POLÍTICAS PARA ESTADÍSTICAS
-- =============================================

-- Solo administradores pueden ver estadísticas (se implementará con roles)
CREATE POLICY "Admins can view stats" ON stats
    FOR SELECT USING (false); -- Se actualizará cuando se implementen roles

-- =============================================
-- POLÍTICAS PARA RECOMPENSAS
-- =============================================

-- Los usuarios pueden ver sus propias recompensas
CREATE POLICY "Users can view own rewards" ON rewards
    FOR SELECT USING (auth.uid()::text = user_id::text);

-- Los usuarios pueden actualizar sus propias recompensas (marcar como usadas)
CREATE POLICY "Users can update own rewards" ON rewards
    FOR UPDATE USING (auth.uid()::text = user_id::text);

-- =============================================
-- POLÍTICAS PARA USUARIOS ELIMINADOS
-- =============================================

-- Solo administradores pueden ver usuarios eliminados
CREATE POLICY "Admins can view deleted users" ON deleted_users
    FOR SELECT USING (false); -- Se actualizará cuando se implementen roles

-- =============================================
-- FUNCIONES AUXILIARES
-- =============================================

-- Función para verificar si un usuario es admin
CREATE OR REPLACE FUNCTION is_admin()
RETURNS BOOLEAN AS $$
BEGIN
    -- Por ahora retorna false, se implementará con roles de Supabase
    RETURN false;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Función para obtener la distancia entre dos usuarios
CREATE OR REPLACE FUNCTION get_distance_between_users(user1_id UUID, user2_id UUID)
RETURNS REAL AS $$
DECLARE
    user1_location GEOGRAPHY;
    user2_location GEOGRAPHY;
BEGIN
    SELECT location INTO user1_location FROM users WHERE id = user1_id;
    SELECT location INTO user2_location FROM users WHERE id = user2_id;
    
    IF user1_location IS NULL OR user2_location IS NULL THEN
        RETURN NULL;
    END IF;
    
    RETURN ST_Distance(user1_location, user2_location) / 1000; -- Convertir a km
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Función para crear un match automáticamente cuando ambos usuarios se dan like
CREATE OR REPLACE FUNCTION create_match_if_both_liked()
RETURNS TRIGGER AS $$
BEGIN
    -- Verificar si ambos usuarios se han dado like mutuamente
    IF EXISTS (
        SELECT 1 FROM relations 
        WHERE user_id = NEW.target_user_id 
        AND target_user_id = NEW.user_id 
        AND swipe_type = 'like'
    ) AND NEW.swipe_type = 'like' THEN
        -- Crear match (asegurarse de que user1_id < user2_id)
        INSERT INTO matches (user1_id, user2_id, created_at)
        VALUES (
            LEAST(NEW.user_id, NEW.target_user_id),
            GREATEST(NEW.user_id, NEW.target_user_id),
            NOW()
        )
        ON CONFLICT (user1_id, user2_id) DO NOTHING;
    END IF;
    
    RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Trigger para crear matches automáticamente
CREATE TRIGGER trigger_create_match
    AFTER INSERT ON relations
    FOR EACH ROW
    EXECUTE FUNCTION create_match_if_both_liked();

-- Función para actualizar contadores de usuarios
CREATE OR REPLACE FUNCTION update_user_counters()
RETURNS TRIGGER AS $$
BEGIN
    IF TG_TABLE_NAME = 'posts' THEN
        IF TG_OP = 'INSERT' THEN
            UPDATE users SET posts_count = posts_count + 1 WHERE id = NEW.user_id;
        ELSIF TG_OP = 'DELETE' THEN
            UPDATE users SET posts_count = posts_count - 1 WHERE id = OLD.user_id;
        END IF;
    ELSIF TG_TABLE_NAME = 'matches' THEN
        IF TG_OP = 'INSERT' THEN
            UPDATE users SET matches_count = matches_count + 1 WHERE id IN (NEW.user1_id, NEW.user2_id);
        ELSIF TG_OP = 'DELETE' THEN
            UPDATE users SET matches_count = matches_count - 1 WHERE id IN (OLD.user1_id, OLD.user2_id);
        END IF;
    END IF;
    
    RETURN COALESCE(NEW, OLD);
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Triggers para actualizar contadores
CREATE TRIGGER trigger_update_posts_count
    AFTER INSERT OR DELETE ON posts
    FOR EACH ROW
    EXECUTE FUNCTION update_user_counters();

CREATE TRIGGER trigger_update_matches_count
    AFTER INSERT OR DELETE ON matches
    FOR EACH ROW
    EXECUTE FUNCTION update_user_counters();
