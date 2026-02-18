import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { MOCK_VIDEOS } from "../lib/mockData";
import { supabase } from "../lib/supabase";

type Video = {
  id: string;
  title: string;
  description: string;
  video_url: string;
  created_at: string;
};

const Home = () => {
  const [uploadedVideos, setUploadedVideos] = useState<Video[]>([]);

  // -----------------------------
  // INITIAL LOAD
  // -----------------------------
  const loadVideos = async () => {
    const { data, error } = await supabase
      .from("videos")
      .select("*")
      .order("created_at", { ascending: false });

    if (!error && data) {
      setUploadedVideos(data);
    }
  };

  // -----------------------------
  // REALTIME SUBSCRIPTION
  // -----------------------------
  useEffect(() => {
    loadVideos();

    const channel = supabase
      .channel("videos-realtime")
      .on(
        "postgres_changes",
        { event: "*", schema: "public", table: "videos" },
        (payload) => {
          if (payload.eventType === "INSERT") {
            setUploadedVideos((prev) => [payload.new as Video, ...prev]);
          }

          if (payload.eventType === "DELETE") {
            setUploadedVideos((prev) =>
              prev.filter((v) => v.id !== payload.old.id)
            );
          }
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, []);

  return (
    <div className="space-y-12">

      {/* ===================== */}
      {/* TRENDING (MOCK) */}
      {/* ===================== */}
      <section>
        <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
          <span className="w-2 h-8 bg-brand-orange rounded-full"></span>
          Trending Now
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {MOCK_VIDEOS.map((video) => (
            <Link
              key={video.id}
              to={`/video/${video.id}`}
              className="group block bg-brand-panel rounded-xl overflow-hidden hover:ring-2 hover:ring-brand-orange"
            >
              <div className="aspect-video overflow-hidden">
                <img
                  src={video.thumbnailUrl}
                  alt={video.title}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-4">
                <h3 className="font-bold line-clamp-1">{video.title}</h3>
                <p className="text-sm text-brand-gray">{video.creatorName}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* ===================== */}
      {/* YOUR UPLOADED VIDEOS */}
      {/* ===================== */}
      {uploadedVideos.length > 0 && (
        <section>
          <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
            <span className="w-2 h-8 bg-brand-orange rounded-full"></span>
            Your Uploaded Videos
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {uploadedVideos.map((video) => (
              <Link
                key={video.id}
                to={`/video/${video.id}`}
                className="group block bg-brand-panel rounded-xl overflow-hidden hover:ring-2 hover:ring-brand-orange"
              >
                <div className="aspect-video bg-black">
                  <video
                    src={video.video_url}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-4">
                  <h3 className="font-bold line-clamp-1">{video.title}</h3>
                  <p className="text-sm text-brand-gray line-clamp-2">
                    {video.description}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}
    </div>
  );
};

export default Home;
