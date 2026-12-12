import {
  useMutation,
  useQuery,
  useQueryClient,
  type QueryClient,
} from "@tanstack/react-query";
import { createMessage, getMessages } from "../actions";

/**
 * Warm the React Query cache with a project's messages.
 *
 * Useful on navigation so the messages list renders instantly from cache.
 *
 * @param queryClient - The React Query client to prime.
 * @param projectId - The project whose messages should be prefetched.
 */
export const prefetchMessages = async (
  queryClient: QueryClient,
  projectId: string
) => {
  await queryClient.prefetchQuery({
    queryKey: ["messages", projectId],
    queryFn: () => getMessages(projectId),
    staleTime: 10_000,
  });
};

/**
 * React Query hook that loads and live-polls a project's messages.
 *
 * Polls every 3s only while the newest message is from the user, i.e. while
 * the agent is still working on a reply. Disabled without a `projectId`.
 *
 * @param projectId - The project whose messages to fetch.
 */
export const useGetMessages = (projectId: string) => {
  return useQuery({
    queryKey: ["messages", projectId],
    queryFn: () => getMessages(projectId),
    staleTime: 10_000,
    refetchInterval: (query) => {
      const messages = query.state.data;
      const lastMessage = messages?.[messages.length - 1];
      return lastMessage?.role === "USER" ? 3000 : false;
    },
    enabled: Boolean(projectId),
  });
};

/**
 * React Query mutation hook for sending a new message to a project.
 *
 * Invalidates the project's messages query on success so the list refetches.
 *
 * @param projectId - The project the new message belongs to.
 */
export const useCreateMessage = (projectId: string) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (value: string) => createMessage(value, projectId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["messages", projectId] });
    },
  });
};