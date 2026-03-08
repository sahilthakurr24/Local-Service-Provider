import { useEffect } from "react";
import { supabase } from "@/helper/supabase";

export function useRealtimeTables(callback, session) {
  useEffect(() => {
    if (!session?.access_token) return;

    supabase.realtime.setAuth(session.access_token);

    const channelName = "db-realtime";

    // Remove existing channel before creating a new one
    const existingChannel = supabase
      .getChannels()
      .find((c) => c.topic === channelName);

    const setupChannel = () => {
      const channel = supabase.channel(channelName);
      const tables = ["service_requests", "users", "bookings"];

      tables.forEach((table) => {
        channel.on(
          "postgres_changes",
          { event: "*", schema: "public", table },
          callback,
        );
      });

      channel.subscribe((status) => {
        if (status === "CHANNEL_ERROR") {
          console.error(
            "Realtime channel error — check RLS policies and auth.",
          );
        }
        if (status === "TIMED_OUT") {
          console.warn("Realtime channel timed out.");
        }
      });

      return channel;
    };

    let channel;
    if (existingChannel) {
      supabase.removeChannel(existingChannel).then(() => {
        channel = setupChannel();
      });
    } else {
      channel = setupChannel();
    }

    return () => {
      if (channel) supabase.removeChannel(channel);
    };
  }, [session, callback]);
}
