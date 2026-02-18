import React, { useEffect, useState } from "react";
import {
  Upload as UploadIcon,
  FileVideo,
  Trash2,
  AlertCircle,
} from "lucide-react";
import { supabase } from "../lib/supabase";

type Video = {
  id: string;
  title: string;
  description: string;
  video_url: string;
  file_path: string; // ✅ REQUIRED FOR DELETE
  created_at: string;
};

const Upload = () => {
  const [file, setFile] = useState<File | null>(null);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [titleInput, setTitleInput] = useState("");
  const [descriptionInput, setDescriptionInput] = useState("");

  const [videos, setVideos] = useState<Video[]>([]);
  const [loadingVideos, setLoadingVideos] = useState(true);

  /* ===============================
     LOAD UPLOADED VIDEOS
  =============================== */
  const loadVideos = async () => {
    setLoadingVideos(true);

    const { data, error } = await supabase
      .from("videos")
      .select("*")
      .order("created_at", { ascending: false });

    if (!error && data) {
      setVideos(data as Video[]);
    }

    setLoadingVideos(false);
  };

  useEffect(() => {
    loadVideos();
  }, []);

  /* ===============================
     FILE SELECT
  =============================== */
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files?.[0]) {
      setFile(e.target.files[0]);
      setError(null);
    }
  };

  /* ===============================
     UPLOAD VIDEO
  =============================== */
  const handleUpload = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!file) return;

    setUploading(true);
    setError(null);

    try {
      const ext = file.name.split(".").pop();
      const fileName = `${crypto.randomUUID()}.${ext}`;
      const filePath = `uploads/${fileName}`;

      // 1️⃣ Upload to Supabase Storage
      const { error: uploadError } = await supabase.storage
        .from("videos")
        .upload(filePath, file);

      if (uploadError) throw uploadError;

      // 2️⃣ Get public URL
      const { data } = supabase.storage
        .from("videos")
        .getPublicUrl(filePath);

      // 3️⃣ Insert DB record (CRITICAL: store file_path)
      const { error: dbError } = await supabase.from("videos").insert({
        title: titleInput,
        description: descriptionInput,
        video_url: data.publicUrl,
        file_path: filePath,
        created_at: new Date().toISOString(),
      });

      if (dbError) throw dbError;

      // Reset form
      setFile(null);
      setTitleInput("");
      setDescriptionInput("");

      alert("🎉 Video uploaded successfully!");
      loadVideos();
    } catch (err: any) {
      console.error(err);
      setError(err.message || "Upload failed");
    } finally {
      setUploading(false);
    }
  };

  /* ===============================
     DELETE VIDEO (PERMANENT)
  =============================== */
  const handleDelete = async (video: Video) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to permanently delete this video?"
    );
    if (!confirmDelete) return;

    try {
      // 1️⃣ Delete from storage
      await supabase.storage
        .from("videos")
        .remove([video.file_path]);

      // 2️⃣ Delete DB row
      await supabase.from("videos").delete().eq("id", video.id);

      // 3️⃣ Update UI instantly
      setVideos((prev) => prev.filter((v) => v.id !== video.id));
    } catch (err) {
      console.error("Delete failed", err);
      alert("Failed to delete video");
    }
  };

  return (
    <div className="max-w-4xl mx-auto mt-10 space-y-10">

      {/* ================= UPLOAD SECTION ================= */}
      <div className="bg-brand-panel p-8 rounded-2xl border border-gray-800">
        <h1 className="text-3xl font-bold mb-2">Upload Video</h1>
        <p className="text-gray-400 mb-8">
          Share your content on StreamChain
        </p>

        {!file ? (
          <div className="border-2 border-dashed border-gray-700 rounded-xl p-12 text-center">
            <UploadIcon className="w-10 h-10 mx-auto mb-4 text-gray-400" />
            <label className="px-6 py-3 bg-brand-orange text-white rounded-lg cursor-pointer font-bold">
              Select Video
              <input
                type="file"
                className="hidden"
                accept="video/*"
                onChange={handleFileChange}
              />
            </label>
          </div>
        ) : (
          <form onSubmit={handleUpload} className="space-y-4">
            <input
              className="w-full bg-black border border-gray-700 p-3 rounded-lg"
              placeholder="Video Title"
              value={titleInput}
              onChange={(e) => setTitleInput(e.target.value)}
              required
            />

            <textarea
              className="w-full bg-black border border-gray-700 p-3 rounded-lg"
              placeholder="Video Description"
              value={descriptionInput}
              onChange={(e) => setDescriptionInput(e.target.value)}
              required
            />

            {error && (
              <div className="flex gap-2 text-red-400">
                <AlertCircle />
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={uploading}
              className="w-full bg-brand-orange py-3 rounded-lg font-bold"
            >
              {uploading ? "Uploading..." : "Upload Video"}
            </button>
          </form>
        )}
      </div>

      {/* ================= YOUR VIDEOS ================= */}
      <div>
        <h2 className="text-2xl font-bold mb-4">Your Uploaded Videos</h2>

        {loadingVideos ? (
          <p className="text-gray-400">Loading videos...</p>
        ) : videos.length === 0 ? (
          <p className="text-gray-500">No videos uploaded yet.</p>
        ) : (
          <div className="space-y-4">
            {videos.map((video) => (
              <div
                key={video.id}
                className="flex items-center justify-between bg-brand-panel p-4 rounded-xl border border-gray-800"
              >
                <div className="flex items-center gap-4">
                  <FileVideo className="text-brand-orange" />
                  <div>
                    <p className="font-bold">{video.title}</p>
                    <p className="text-sm text-gray-400">
                      {new Date(video.created_at).toLocaleDateString()}
                    </p>
                  </div>
                </div>

                <button
                  onClick={() => handleDelete(video)}
                  className="text-red-400 hover:text-red-500"
                >
                  <Trash2 />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Upload;
