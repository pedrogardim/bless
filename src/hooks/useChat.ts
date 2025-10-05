import { useState, useEffect, useCallback } from "react";
import { supabase } from "../lib/supabase";
import { getCurrentUser } from "../lib/supabase";

export interface Message {
  _id: string;
  text: string;
  createdAt: string;
  user: {
    _id: string;
    name: string;
    avatar?: string;
  };
  image?: string;
  audio?: string;
  location?: {
    latitude: number;
    longitude: number;
  };
  sent?: boolean;
  received?: boolean;
}

export interface Conversation {
  _id: string;
  participants: {
    _id: string;
    name: string;
    avatar?: string;
  }[];
  lastMessage?: Message;
  updatedAt: string;
  unreadCount?: number;
}

export const useChat = (conversationId?: string) => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [conversations, setConversations] = useState<Conversation[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isLoadingMessages, setIsLoadingMessages] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchConversations = useCallback(async () => {
    try {
      setIsLoading(true);
      setError(null);

      const user = await getCurrentUser();
      if (!user) {
        throw new Error("Usuario no autenticado");
      }

      // Obtener matches del usuario
      const { data: matches, error: matchesError } = await supabase
        .from("matches")
        .select(
          `
          *,
          user1:users!matches_user1_id_fkey(*),
          user2:users!matches_user2_id_fkey(*)
        `
        )
        .or(`user1_id.eq.${user.id},user2_id.eq.${user.id}`)
        .eq("deleted", false)
        .order("created_at", { ascending: false });

      if (matchesError) throw matchesError;

      // Obtener el último mensaje de cada conversación
      const conversationsWithLastMessage = await Promise.all(
        (matches || []).map(async (match) => {
          const { data: lastMessage, error: messageError } = await supabase
            .from("messages")
            .select(
              `
              *,
              sender:users!messages_sender_id_fkey(*)
            `
            )
            .eq("conversation_id", match.id)
            .order("created_at", { ascending: false })
            .limit(1)
            .single();

          const otherUser = match.user1_id === user.id ? match.user2 : match.user1;

          return {
            _id: match.id,
            participants: [
              {
                _id: user.id,
                name: user.user_metadata?.full_name || user.email || "Usuario",
                avatar: user.user_metadata?.avatar_url,
              },
              {
                _id: otherUser.id,
                name: otherUser.first_name || "Usuario",
                avatar: otherUser.images?.[0],
              },
            ],
            lastMessage: lastMessage
              ? {
                  _id: lastMessage.id,
                  text: lastMessage.text || "",
                  createdAt: lastMessage.created_at,
                  user: {
                    _id: lastMessage.sender.id,
                    name: lastMessage.sender.first_name || "Usuario",
                    avatar: lastMessage.sender.images?.[0],
                  },
                  image: lastMessage.image_url || undefined,
                  audio: lastMessage.audio_url || undefined,
                  sent: lastMessage.sent || false,
                  received: lastMessage.received || false,
                }
              : undefined,
            updatedAt: match.created_at,
          };
        })
      );

      setConversations(conversationsWithLastMessage);
    } catch (err) {
      console.error("Error fetching conversations:", err);
      setError(err instanceof Error ? err.message : "Error desconocido");
    } finally {
      setIsLoading(false);
    }
  }, []);

  const fetchMessages = useCallback(
    async (convId: string, limit: number = 50, offset: number = 0) => {
      try {
        setIsLoadingMessages(true);
        setError(null);

        const { data: messagesData, error } = await supabase
          .from("messages")
          .select(
            `
          *,
          sender:users!messages_sender_id_fkey(*)
        `
          )
          .eq("conversation_id", convId)
          .order("created_at", { ascending: false })
          .range(offset, offset + limit - 1);

        if (error) throw error;

        const transformedMessages: Message[] = (messagesData || []).reverse().map((msg) => ({
          _id: msg.id,
          text: msg.text || "",
          createdAt: msg.created_at,
          user: {
            _id: msg.sender.id,
            name: msg.sender.first_name || "Usuario",
            avatar: msg.sender.images?.[0],
          },
          image: msg.image_url || undefined,
          audio: msg.audio_url || undefined,
          location: msg.location
            ? {
                latitude: msg.location.coordinates[1],
                longitude: msg.location.coordinates[0],
              }
            : undefined,
          sent: msg.sent || false,
          received: msg.received || false,
        }));

        if (offset === 0) {
          setMessages(transformedMessages);
        } else {
          setMessages((prev) => [...transformedMessages, ...prev]);
        }

        return transformedMessages;
      } catch (err) {
        console.error("Error fetching messages:", err);
        setError(err instanceof Error ? err.message : "Error desconocido");
        throw err;
      } finally {
        setIsLoadingMessages(false);
      }
    },
    []
  );

  const sendMessage = useCallback(
    async (
      convId: string,
      text?: string,
      imageUrl?: string,
      audioUrl?: string,
      location?: { latitude: number; longitude: number }
    ) => {
      try {
        const user = await getCurrentUser();
        if (!user) {
          throw new Error("Usuario no autenticado");
        }

        const messageData: any = {
          conversation_id: convId,
          sender_id: user.id,
          text,
          image_url: imageUrl,
          audio_url: audioUrl,
          sent: true,
          received: false,
        };

        if (location) {
          messageData.location = `POINT(${location.longitude} ${location.latitude})`;
        }

        const { data: newMessage, error } = await supabase
          .from("messages")
          .insert(messageData)
          .select(
            `
          *,
          sender:users!messages_sender_id_fkey(*)
        `
          )
          .single();

        if (error) throw error;

        const transformedMessage: Message = {
          _id: newMessage.id,
          text: newMessage.text || "",
          createdAt: newMessage.created_at,
          user: {
            _id: newMessage.sender.id,
            name: newMessage.sender.first_name || "Usuario",
            avatar: newMessage.sender.images?.[0],
          },
          image: newMessage.image_url || undefined,
          audio: newMessage.audio_url || undefined,
          location: newMessage.location
            ? {
                latitude: newMessage.location.coordinates[1],
                longitude: newMessage.location.coordinates[0],
              }
            : undefined,
          sent: newMessage.sent || false,
          received: newMessage.received || false,
        };

        setMessages((prev) => [...prev, transformedMessage]);

        // Actualizar conversaciones
        await fetchConversations();

        return transformedMessage;
      } catch (err) {
        console.error("Error sending message:", err);
        throw err;
      }
    },
    [fetchConversations]
  );

  const markMessageAsReceived = useCallback(async (messageId: string) => {
    try {
      const { error } = await supabase
        .from("messages")
        .update({ received: true })
        .eq("id", messageId);

      if (error) throw error;

      setMessages((prev) =>
        prev.map((msg) => (msg._id === messageId ? { ...msg, received: true } : msg))
      );
    } catch (err) {
      console.error("Error marking message as received:", err);
    }
  }, []);

  const setupRealtimeListener = useCallback(
    (convId: string) => {
      const channel = supabase
        .channel(`messages:${convId}`)
        .on(
          "postgres_changes",
          {
            event: "INSERT",
            schema: "public",
            table: "messages",
            filter: `conversation_id=eq.${convId}`,
          },
          async (payload) => {
            const newMessage = payload.new;

            // Obtener datos del sender
            const { data: sender, error: senderError } = await supabase
              .from("users")
              .select("*")
              .eq("id", newMessage.sender_id)
              .single();

            if (senderError) {
              console.error("Error fetching sender:", senderError);
              return;
            }

            const transformedMessage: Message = {
              _id: newMessage.id,
              text: newMessage.text || "",
              createdAt: newMessage.created_at,
              user: {
                _id: sender.id,
                name: sender.first_name || "Usuario",
                avatar: sender.images?.[0],
              },
              image: newMessage.image_url || undefined,
              audio: newMessage.audio_url || undefined,
              location: newMessage.location
                ? {
                    latitude: newMessage.location.coordinates[1],
                    longitude: newMessage.location.coordinates[0],
                  }
                : undefined,
              sent: newMessage.sent || false,
              received: newMessage.received || false,
            };

            setMessages((prev) => [...prev, transformedMessage]);
            await fetchConversations();
          }
        )
        .subscribe();

      return () => {
        supabase.removeChannel(channel);
      };
    },
    [fetchConversations]
  );

  useEffect(() => {
    fetchConversations();
  }, [fetchConversations]);

  return {
    messages,
    conversations,
    isLoading,
    isLoadingMessages,
    error,
    fetchConversations,
    fetchMessages,
    sendMessage,
    markMessageAsReceived,
    setupRealtimeListener,
  };
};
