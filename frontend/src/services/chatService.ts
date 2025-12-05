import api from "@/lib/axios";
import type { ConversationResponse, Message } from "@/types/chat";

interface FetchMessageProps {
  messages: Message[];
  cursor?: string;
}

const pageLimit = 50;

export const chatService = {
  fetchConversations: async (): Promise<ConversationResponse> => {
    const response = await api.get<ConversationResponse>("/conversations");
    return response.data;
  },

  fetchMessages: async (
    id: string,
    cursor?: string
  ): Promise<FetchMessageProps> => {
    const response = await api.get(
      `/conversations/${id}/messages?limit=${pageLimit}&cursor=${cursor}`
    );

    return {
      messages: response.data.messages,
      cursor: response.data.nextCursor,
    };
  },

  sendDirectMessage: async (
    recipientId: string,
    content: string = "",
    imgUrl?: string,
    conversationId?: string
  ) => {
    const res = await api.post("messages/direct", {
      recipientId,
      content,
      imgUrl,
      conversationId,
    });

    return res.data.message;
  },

  sendGroupMessage: async (
    conversationId: string,
    content: string = "",
    imgUrl?: string
  ) => {
    const res = await api.post("/messages/group", {
      conversationId,
      content,
      imgUrl,
    });

    return res.data.message;
  },
};
