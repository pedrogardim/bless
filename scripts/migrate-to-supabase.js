#!/usr/bin/env node

/**
 * Script de migración de MongoDB a Supabase PostgreSQL
 *
 * Este script migra todos los datos de la base de datos MongoDB actual
 * a la nueva base de datos PostgreSQL de Supabase.
 *
 * Uso:
 * 1. Configurar las variables de entorno
 * 2. Ejecutar: node scripts/migrate-to-supabase.js
 */

const { MongoClient } = require("mongodb");
const { createClient } = require("@supabase/supabase-js");
require("dotenv").config();

// Configuración
const MONGODB_URI = process.env.MONGODB_URI;
const SUPABASE_URL = process.env.SUPABASE_URL;
const SUPABASE_SERVICE_ROLE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY;

if (!MONGODB_URI || !SUPABASE_URL || !SUPABASE_SERVICE_ROLE_KEY) {
  console.error("❌ Faltan variables de entorno requeridas");
  process.exit(1);
}

// Clientes
const mongoClient = new MongoClient(MONGODB_URI);
const supabase = createClient(SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY);

// Configuración de migración
const BATCH_SIZE = 100; // Procesar en lotes de 100 registros
const DELAY_BETWEEN_BATCHES = 1000; // 1 segundo entre lotes

// Funciones auxiliares
const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

const log = (message, type = "info") => {
  const timestamp = new Date().toISOString();
  const prefix = type === "error" ? "❌" : type === "success" ? "✅" : "ℹ️";
  console.log(`${prefix} [${timestamp}] ${message}`);
};

// Función para convertir coordenadas MongoDB a PostGIS
const convertLocation = (location) => {
  if (!location || !location.coordinates) return null;
  const [longitude, latitude] = location.coordinates;
  return `POINT(${longitude} ${latitude})`;
};

// Función para convertir fecha MongoDB a ISO string
const convertDate = (date) => {
  if (!date) return null;
  return new Date(date).toISOString();
};

// Migración de usuarios
async function migrateUsers() {
  log("Iniciando migración de usuarios...");

  try {
    const db = mongoClient.db();
    const usersCollection = db.collection("User2");
    const totalUsers = await usersCollection.countDocuments();

    log(`Encontrados ${totalUsers} usuarios para migrar`);

    let processed = 0;
    let errors = 0;

    const cursor = usersCollection.find({}).batchSize(BATCH_SIZE);

    while (await cursor.hasNext()) {
      const batch = [];

      // Recopilar lote
      for (let i = 0; i < BATCH_SIZE && (await cursor.hasNext()); i++) {
        const user = await cursor.next();
        batch.push(user);
      }

      // Procesar lote
      for (const user of batch) {
        try {
          const supabaseUser = {
            id: user._id.toString(),
            email: user.email || null,
            first_name: user.profile?.firstName || null,
            last_name: user.profile?.lastName || null,
            bio: user.profile?.bio || null,
            faith_description: user.profile?.faithDescription || null,
            images: user.profile?.images || [],
            gender: user.profile?.gender || null,
            birthday: convertDate(user.profile?.birthday),
            children: user.profile?.children || false,
            interests: user.profile?.interests || [],
            church: user.profile?.church || null,
            marital_status: user.profile?.maritalStatus || null,
            drinking_habits: user.profile?.drinkingHabits || null,
            invisible_mode: user.preferences?.invisibleMode || false,
            block_suggestion: user.preferences?.blockSuggestion || false,
            block_instant: user.preferences?.blockInstant || false,
            push_on_message: user.preferences?.pushOnMessage !== false,
            push_on_like: user.preferences?.pushOnLike !== false,
            push_on_connect: user.preferences?.pushOnConnect !== false,
            filter_distance: user.filter?.distance || 50,
            filter_age_range: user.filter?.ageRange || [18, 65],
            filter_relationship: user.filter?.relationship || null,
            filter_show_gender: user.filter?.showGender || null,
            filter_children: user.filter?.children || null,
            filter_sort_mode: user.filter?.sortMode || "distance",
            rewards: user.rewards || {},
            gold_until: convertDate(user.goldUntil),
            plan: user.plan || "free",
            plan_expiration_date: convertDate(user.planExpirationDate),
            expo_push_tokens: user.expoPushTokens || [],
            fb_id: user.fbId || null,
            social_auth_type: user.socialAuthType || null,
            referrer_id: user.referrerId?.toString() || null,
            affiliate_url: user.affiliateUrl || null,
            platform: user.platform || null,
            created_at: convertDate(user.createdAt),
            last_login_at: convertDate(user.lastLoginAt),
            last_activity_at: convertDate(user.lastActivityAt),
            energy_level: user.energyLevel || 100,
            affinity: user.affinity || 0.0,
            distance: user.distance || null,
            posts_count: user.postsCount || 0,
            matches_count: user.matchesCount || 0,
            location: convertLocation(user.location),
            recommendations: user.recommendations || [],
          };

          const { error } = await supabase.from("users").upsert(supabaseUser, { onConflict: "id" });

          if (error) {
            log(`Error migrando usuario ${user._id}: ${error.message}`, "error");
            errors++;
          } else {
            processed++;
          }
        } catch (error) {
          log(`Error procesando usuario ${user._id}: ${error.message}`, "error");
          errors++;
        }
      }

      log(`Procesados ${processed}/${totalUsers} usuarios (${errors} errores)`);

      if (await cursor.hasNext()) {
        await delay(DELAY_BETWEEN_BATCHES);
      }
    }

    log(`Migración de usuarios completada: ${processed} exitosos, ${errors} errores`, "success");
    return { processed, errors };
  } catch (error) {
    log(`Error en migración de usuarios: ${error.message}`, "error");
    throw error;
  }
}

// Migración de posts
async function migratePosts() {
  log("Iniciando migración de posts...");

  try {
    const db = mongoClient.db();
    const postsCollection = db.collection("Post");
    const totalPosts = await postsCollection.countDocuments();

    log(`Encontrados ${totalPosts} posts para migrar`);

    let processed = 0;
    let errors = 0;

    const cursor = postsCollection.find({}).batchSize(BATCH_SIZE);

    while (await cursor.hasNext()) {
      const batch = [];

      for (let i = 0; i < BATCH_SIZE && (await cursor.hasNext()); i++) {
        const post = await cursor.next();
        batch.push(post);
      }

      for (const post of batch) {
        try {
          const supabasePost = {
            id: post._id.toString(),
            user_id: post.userId.toString(),
            image_url: post.imageUrl || null,
            caption: post.caption || null,
            category: post.category || null,
            location: convertLocation(post.location),
            created_at: convertDate(post.createdAt),
            reactions: post.reactions || [],
          };

          const { error } = await supabase.from("posts").upsert(supabasePost, { onConflict: "id" });

          if (error) {
            log(`Error migrando post ${post._id}: ${error.message}`, "error");
            errors++;
          } else {
            processed++;
          }
        } catch (error) {
          log(`Error procesando post ${post._id}: ${error.message}`, "error");
          errors++;
        }
      }

      log(`Procesados ${processed}/${totalPosts} posts (${errors} errores)`);

      if (await cursor.hasNext()) {
        await delay(DELAY_BETWEEN_BATCHES);
      }
    }

    log(`Migración de posts completada: ${processed} exitosos, ${errors} errores`, "success");
    return { processed, errors };
  } catch (error) {
    log(`Error en migración de posts: ${error.message}`, "error");
    throw error;
  }
}

// Migración de relaciones/swipes
async function migrateRelations() {
  log("Iniciando migración de relaciones...");

  try {
    const db = mongoClient.db();
    const relationsCollection = db.collection("Relation2");
    const totalRelations = await relationsCollection.countDocuments();

    log(`Encontradas ${totalRelations} relaciones para migrar`);

    let processed = 0;
    let errors = 0;

    const cursor = relationsCollection.find({}).batchSize(BATCH_SIZE);

    while (await cursor.hasNext()) {
      const batch = [];

      for (let i = 0; i < BATCH_SIZE && (await cursor.hasNext()); i++) {
        const relation = await cursor.next();
        batch.push(relation);
      }

      for (const relation of batch) {
        try {
          // Procesar cada swipe en la relación
          if (relation.swipes && Array.isArray(relation.swipes)) {
            for (const swipe of relation.swipes) {
              const supabaseRelation = {
                id: `${relation._id}_${swipe.userId}_${swipe.targetUserId}`,
                user_id: swipe.userId.toString(),
                target_user_id: swipe.targetUserId.toString(),
                swipe_type: swipe.type || "like",
                created_at: convertDate(swipe.createdAt),
              };

              const { error } = await supabase
                .from("relations")
                .upsert(supabaseRelation, { onConflict: "id" });

              if (error) {
                log(`Error migrando relación ${relation._id}: ${error.message}`, "error");
                errors++;
              } else {
                processed++;
              }
            }
          }
        } catch (error) {
          log(`Error procesando relación ${relation._id}: ${error.message}`, "error");
          errors++;
        }
      }

      log(`Procesadas ${processed} relaciones (${errors} errores)`);

      if (await cursor.hasNext()) {
        await delay(DELAY_BETWEEN_BATCHES);
      }
    }

    log(`Migración de relaciones completada: ${processed} exitosos, ${errors} errores`, "success");
    return { processed, errors };
  } catch (error) {
    log(`Error en migración de relaciones: ${error.message}`, "error");
    throw error;
  }
}

// Migración de matches
async function migrateMatches() {
  log("Iniciando migración de matches...");

  try {
    const db = mongoClient.db();
    const matchesCollection = db.collection("Match2");
    const totalMatches = await matchesCollection.countDocuments();

    log(`Encontrados ${totalMatches} matches para migrar`);

    let processed = 0;
    let errors = 0;

    const cursor = matchesCollection.find({}).batchSize(BATCH_SIZE);

    while (await cursor.hasNext()) {
      const batch = [];

      for (let i = 0; i < BATCH_SIZE && (await cursor.hasNext()); i++) {
        const match = await cursor.next();
        batch.push(match);
      }

      for (const match of batch) {
        try {
          if (match.match && Array.isArray(match.match) && match.match.length >= 2) {
            const supabaseMatch = {
              id: match._id.toString(),
              user1_id: match.match[0].toString(),
              user2_id: match.match[1].toString(),
              created_at: convertDate(match.createdAt),
              deleted: match.deleted || false,
              is_instant: match.isInstant || false,
            };

            const { error } = await supabase
              .from("matches")
              .upsert(supabaseMatch, { onConflict: "id" });

            if (error) {
              log(`Error migrando match ${match._id}: ${error.message}`, "error");
              errors++;
            } else {
              processed++;
            }
          }
        } catch (error) {
          log(`Error procesando match ${match._id}: ${error.message}`, "error");
          errors++;
        }
      }

      log(`Procesados ${processed}/${totalMatches} matches (${errors} errores)`);

      if (await cursor.hasNext()) {
        await delay(DELAY_BETWEEN_BATCHES);
      }
    }

    log(`Migración de matches completada: ${processed} exitosos, ${errors} errores`, "success");
    return { processed, errors };
  } catch (error) {
    log(`Error en migración de matches: ${error.message}`, "error");
    throw error;
  }
}

// Migración de mensajes
async function migrateMessages() {
  log("Iniciando migración de mensajes...");

  try {
    const db = mongoClient.db();
    const messagesCollection = db.collection("Message");
    const totalMessages = await messagesCollection.countDocuments();

    log(`Encontrados ${totalMessages} mensajes para migrar`);

    let processed = 0;
    let errors = 0;

    const cursor = messagesCollection.find({}).batchSize(BATCH_SIZE);

    while (await cursor.hasNext()) {
      const batch = [];

      for (let i = 0; i < BATCH_SIZE && (await cursor.hasNext()); i++) {
        const message = await cursor.next();
        batch.push(message);
      }

      for (const message of batch) {
        try {
          const supabaseMessage = {
            id: message._id.toString(),
            conversation_id: message.conversationId.toString(),
            sender_id: message.userId.toString(),
            text: message.text || null,
            image_url: message.image || null,
            audio_url: message.audio || null,
            location: convertLocation(message.location),
            sent: message.sent !== false,
            received: message.received !== false,
            created_at: convertDate(message.createdAt),
          };

          const { error } = await supabase
            .from("messages")
            .upsert(supabaseMessage, { onConflict: "id" });

          if (error) {
            log(`Error migrando mensaje ${message._id}: ${error.message}`, "error");
            errors++;
          } else {
            processed++;
          }
        } catch (error) {
          log(`Error procesando mensaje ${message._id}: ${error.message}`, "error");
          errors++;
        }
      }

      log(`Procesados ${processed}/${totalMessages} mensajes (${errors} errores)`);

      if (await cursor.hasNext()) {
        await delay(DELAY_BETWEEN_BATCHES);
      }
    }

    log(`Migración de mensajes completada: ${processed} exitosos, ${errors} errores`, "success");
    return { processed, errors };
  } catch (error) {
    log(`Error en migración de mensajes: ${error.message}`, "error");
    throw error;
  }
}

// Función principal
async function main() {
  log("🚀 Iniciando migración de MongoDB a Supabase...");

  try {
    // Conectar a MongoDB
    log("Conectando a MongoDB...");
    await mongoClient.connect();
    log("Conectado a MongoDB", "success");

    // Ejecutar migraciones
    const results = {
      users: await migrateUsers(),
      posts: await migratePosts(),
      relations: await migrateRelations(),
      matches: await migrateMatches(),
      messages: await migrateMessages(),
    };

    // Resumen final
    log("📊 Resumen de migración:", "success");
    Object.entries(results).forEach(([table, result]) => {
      log(`  ${table}: ${result.processed} exitosos, ${result.errors} errores`);
    });

    const totalProcessed = Object.values(results).reduce((sum, r) => sum + r.processed, 0);
    const totalErrors = Object.values(results).reduce((sum, r) => sum + r.errors, 0);

    log(`Total: ${totalProcessed} registros migrados, ${totalErrors} errores`, "success");

    if (totalErrors === 0) {
      log("🎉 ¡Migración completada sin errores!", "success");
    } else {
      log(`⚠️  Migración completada con ${totalErrors} errores`, "error");
    }
  } catch (error) {
    log(`Error fatal: ${error.message}`, "error");
    process.exit(1);
  } finally {
    // Cerrar conexiones
    await mongoClient.close();
    log("Conexiones cerradas");
  }
}

// Ejecutar si es llamado directamente
if (require.main === module) {
  main().catch(console.error);
}

module.exports = {
  migrateUsers,
  migratePosts,
  migrateRelations,
  migrateMatches,
  migrateMessages,
};
