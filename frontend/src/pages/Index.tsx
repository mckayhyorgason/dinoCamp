import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import CamperCard from "@/components/CamperCard";

interface User {
  id: number;
  first_name: string;
  last_name: string;
  email: string;
  username: string;
}

interface Camper {
  id: number;
  name: string;
  username: string;
  emoji: string;
}

// Map user IDs to emojis
const emojiMap: Record<number, string> = {
  1: "🦕",
  2: "🦖",
  3: "🦴",
  4: "🌋",
};

const API_URL = "http://localhost:4000/api";

const Index = () => {
  const queryClient = useQueryClient();

  // Fetch users from API
  const { data: users, isLoading, error } = useQuery<User[]>({
    queryKey: ["users"],
    queryFn: async () => {
      try {
        const response = await fetch(`${API_URL}/users`);
        if (!response.ok) {
          const errorData = await response.json().catch(() => ({}));
          throw new Error(errorData.error || `Failed to fetch users: ${response.status} ${response.statusText}`);
        }
        return response.json();
      } catch (err) {
        if (err instanceof TypeError && err.message.includes("fetch")) {
          throw new Error("Cannot connect to backend. Make sure the backend is running on http://localhost:4000");
        }
        throw err;
      }
    },
  });

  // Mutation to update username
  const updateUsernameMutation = useMutation({
    mutationFn: async ({ id, username }: { id: number; username: string }) => {
      const response = await fetch(`${API_URL}/users/${id}/username`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ username }),
      });
      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.error || "Failed to update username");
      }
      return response.json();
    },
    onSuccess: () => {
      // Refetch users after successful update
      queryClient.invalidateQueries({ queryKey: ["users"] });
    },
  });

  const updateUsername = (id: number, newUsername: string) => {
    updateUsernameMutation.mutate({ id, username: newUsername });
  };

  // Convert users to campers format
  const campers: Camper[] =
    users?.map((user) => ({
      id: user.id,
      name: `${user.first_name} ${user.last_name}`,
      username: user.username,
      emoji: emojiMap[user.id] || "🦕",
    })) || [];

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <p className="text-muted-foreground">Loading campers...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center px-4">
        <div className="text-center">
          <p className="text-destructive text-lg font-semibold mb-2">Error loading campers</p>
          <p className="text-muted-foreground text-sm">{error.message}</p>
          <p className="text-muted-foreground text-xs mt-4">
            Check that the backend is running on http://localhost:4000
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <header className="py-10 text-center">
        <p className="text-4xl mb-2">🦕</p>
        <h1 className="font-display text-4xl font-bold text-foreground">
          Dino Discovery Camp
        </h1>
        <p className="mt-2 text-muted-foreground text-lg">
          Summer 2026 · Enrolled Campers
        </p>
      </header>

      <main className="mx-auto max-w-xl px-4 pb-16 space-y-4">
        {campers.map((c) => (
          <CamperCard
            key={c.id}
            name={c.name}
            username={c.username}
            emoji={c.emoji}
            onSave={(newUsername) => updateUsername(c.id, newUsername)}
          />
        ))}
      </main>
    </div>
  );
};

export default Index;
