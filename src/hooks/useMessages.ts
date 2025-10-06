import { useQuery, useMutation, useQueryClient, useInfiniteQuery } from "@tanstack/react-query";
import { supabase } from "../lib/supabase";
import { getCurrentUser } from "../lib/supabase";
import { Database } from "../../types/database.types";

// Tipos basados en la estructura de Supabase
export type Message = Database["public"]["Tables"]["messages"]["Row"] & {
  sender: Database["public"]["Tables"]["users"]["Row"];
};

export type ChatMessage = {
  _id: string;
  text: string;
  createdAt: Date;
  user: {
    _id: string;
    name: string;
    avatar?: string;
  };
  image?: string;
  location?: {
    latitude: number;
    longitude: number;
  };
  sent?: boolean;
  received?: boolean;
};

// Función para transformar mensajes de Supabase al formato de GiftedChat
const transformMessage = (message: Message): ChatMessage => ({
  _id: message.id,
  text: message.text || "",
  createdAt: new Date(message.created_at),
  user: {
    _id: message.sender.id,
    name: message.sender.first_name || "Usuario",
    avatar: message.sender.images?.[0],
  },
  image: message.image_url || undefined,
  location: message.location
    ? {
        latitude: message.location.coordinates[1],
        longitude: message.location.coordinates[0],
      }
    : undefined,
  sent: message.sent || false,
  received: message.received || false,
});

// Función para obtener mensajes de una conversación
const fetchMessages = async (
  conversationId: string,
  limit: number = 50,
  offset: number = 0
): Promise<{ messages: ChatMessage[]; totalCount: number }> => {
  const {
    data: messagesData,
    error,
    count,
  } = await supabase
    .from("messages")
    .select(
      `
      *,
      sender:users!messages_sender_id_fkey(*)
    `,
      { count: "exact" }
    )
    .eq("conversation_id", conversationId)
    .order("created_at", { ascending: false })
    .range(offset, offset + limit - 1);

  if (error) throw error;

  const messages = (messagesData || []).reverse().map(transformMessage);

  return {
    messages,
    totalCount: count || 0,
  };
};

// Función para enviar un mensaje
const sendMessageMutation = async ({
  conversationId,
  text,
  imageUrl,
  location,
}: {
  conversationId: string;
  text?: string;
  imageUrl?: string;
  location?: { latitude: number; longitude: number };
}): Promise<ChatMessage> => {
  const user = await getCurrentUser();
  if (!user) {
    throw new Error("Usuario no autenticado");
  }

  const messageData: any = {
    conversation_id: conversationId,
    sender_id: user.id,
    text,
    image_url: imageUrl,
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

  return transformMessage(newMessage);
};

// Función para marcar mensaje como recibido
const markMessageAsReceivedMutation = async (messageId: string): Promise<void> => {
  const { error } = await supabase.from("messages").update({ received: true }).eq("id", messageId);

  if (error) throw error;
};

// Hook principal para manejar mensajes
export const useMessages = (conversationId?: string) => {
  const queryClient = useQueryClient();

  // Query infinita para cargar mensajes con paginación
  const {
    data: messagesData,
    isLoading,
    error,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    refetch,
  } = useInfiniteQuery({
    queryKey: ["messages", conversationId],
    queryFn: ({ pageParam = 0 }) => fetchMessages(conversationId!, 50, pageParam * 50),
    getNextPageParam: (lastPage, allPages) => {
      const totalLoaded = allPages.reduce((sum, page) => sum + page.messages.length, 0);
      return totalLoaded < lastPage.totalCount ? allPages.length : undefined;
    },
    enabled: !!conversationId,
    staleTime: 30 * 1000, // 30 segundos
    gcTime: 5 * 60 * 1000, // 5 minutos
  });

  // Mutation para enviar mensajes
  const sendMessageMutation_ = useMutation({
    mutationFn: sendMessageMutation,
    onSuccess: (newMessage) => {
      // Actualizar cache local
      queryClient.setQueryData(["messages", conversationId], (oldData: any) => {
        if (!oldData) return oldData;

        const newPages = [...oldData.pages];
        if (newPages.length > 0) {
          newPages[0] = {
            ...newPages[0],
            messages: [newMessage, ...newPages[0].messages],
          };
        }

        return {
          ...oldData,
          pages: newPages,
        };
      });

      // Invalidar queries relacionadas
      queryClient.invalidateQueries({ queryKey: ["conversations"] });
    },
  });

  // Mutation para marcar mensaje como recibido
  const markAsReceivedMutation = useMutation({
    mutationFn: markMessageAsReceivedMutation,
    onSuccess: (_, messageId) => {
      // Actualizar cache local
      queryClient.setQueryData(["messages", conversationId], (oldData: any) => {
        if (!oldData) return oldData;

        const newPages = oldData.pages.map((page: any) => ({
          ...page,
          messages: page.messages.map((msg: ChatMessage) =>
            msg._id === messageId ? { ...msg, received: true } : msg
          ),
        }));

        return {
          ...oldData,
          pages: newPages,
        };
      });
    },
  });

  // Función para cargar mensajes anteriores
  const loadEarlierMessages = async () => {
    if (hasNextPage && !isFetchingNextPage) {
      await fetchNextPage();
    }
  };

  // Función para enviar mensaje
  const sendMessage = async (
    text?: string,
    imageUrl?: string,
    location?: { latitude: number; longitude: number }
  ) => {
    if (!conversationId) return;

    return sendMessageMutation_.mutateAsync({
      conversationId,
      text,
      imageUrl,
      location,
    });
  };

  // Función para marcar como recibido
  const markAsReceived = (messageId: string) => {
    markAsReceivedMutation.mutate(messageId);
  };

  // Función para limpiar mensajes (equivalente a clearChat)
  const clearMessages = () => {
    queryClient.removeQueries({ queryKey: ["messages", conversationId] });
  };

  // Obtener todos los mensajes aplanados
  const messages = messagesData?.pages.flatMap((page) => page.messages) || [];
  const messageCount = messagesData?.pages[0]?.totalCount || 0;

  return {
    // Estado
    messages,
    messageCount,
    isLoading,
    error: error?.message || null,

    // Funciones
    sendMessage,
    markAsReceived,
    loadEarlierMessages,
    clearMessages,
    refetch,

    // Estados de mutaciones
    isSending: sendMessageMutation_.isPending,
    isMarkingAsReceived: markAsReceivedMutation.isPending,

    // Paginación
    hasMoreMessages: hasNextPage,
    isLoadingMore: isFetchingNextPage,
  };
};

// Hook para configurar listeners en tiempo real
export const useMessagesRealtime = (conversationId?: string) => {
  const queryClient = useQueryClient();

  const setupRealtimeListener = () => {
    if (!conversationId) return () => {};

    const channel = supabase
      .channel(`messages:${conversationId}`)
      .on(
        "postgres_changes",
        {
          event: "INSERT",
          schema: "public",
          table: "messages",
          filter: `conversation_id=eq.${conversationId}`,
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

          const transformedMessage = transformMessage({
            ...newMessage,
            sender,
          } as Message);

          // Actualizar cache local
          queryClient.setQueryData(["messages", conversationId], (oldData: any) => {
            if (!oldData) return oldData;

            const newPages = [...oldData.pages];
            if (newPages.length > 0) {
              newPages[0] = {
                ...newPages[0],
                messages: [transformedMessage, ...newPages[0].messages],
              };
            }

            return {
              ...oldData,
              pages: newPages,
            };
          });

          // Invalidar conversaciones para actualizar último mensaje
          queryClient.invalidateQueries({ queryKey: ["conversations"] });
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  };

  return {
    setupRealtimeListener,
  };
};
