import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { MOCK_VIDEOS, MOCK_COMMENTS, MOCK_SUPERCHATS } from '../lib/mockData';
import { sendEth } from '../lib/blockchain';
import { ThumbsUp, Share2, DollarSign } from 'lucide-react';
import { Superchat } from '../types';
import { supabase } from "../lib/supabase";

const VideoDetail = () => {
  const { id } = useParams();

  const [video, setVideo] = useState<any | null>(null);
  const [loading, setLoading] = useState(true);

  // 👍 Likes
  const [likes, setLikes] = useState(1200);
  const [liked, setLiked] = useState(false);

  // 💬 Comments
  const [comments, setComments] = useState(MOCK_COMMENTS);
  const [newComment, setNewComment] = useState("");

  // 💸 Superchat
  const [superchats, setSuperchats] = useState<Superchat[]>([]);
  const [showSuperchatModal, setShowSuperchatModal] = useState(false);
  const [amount, setAmount] = useState('0.01');
  const [message, setMessage] = useState('');
  const [isSending, setIsSending] = useState(false);

  // Load video
  useEffect(() => {
    const loadVideo = async () => {
      const { data } = await supabase
        .from("videos")
        .select("*")
        .eq("id", id)
        .single();

      if (data) {
        setVideo({
          id: data.id,
          title: data.title,
          description: data.description,
          videoUrl: data.video_url,
          creatorName: "StreamChain Creator",
          creatorWallet: MOCK_VIDEOS[0].creatorWallet,
          views: 100,
          createdAt: data.created_at
        });
        setLoading(false);
        return;
      }

      setVideo(MOCK_VIDEOS.find(v => v.id === id) || MOCK_VIDEOS[0]);
      setLoading(false);
    };

    loadVideo();
  }, [id]);

  useEffect(() => {
    if (video) {
      setSuperchats(MOCK_SUPERCHATS.filter(s => s.videoId === video.id));
    }
  }, [video]);

  // 👍 Like handler (only once)
  const handleLike = () => {
    if (liked) return;
    setLikes(prev => prev + 1);
    setLiked(true);
  };

  // 🔗 Share handler
  const handleShare = async () => {
    const url = window.location.href;
    try {
      if (navigator.share) {
        await navigator.share({
          title: video.title,
          text: "Watch this video on StreamChain",
          url
        });
      } else {
        await navigator.clipboard.writeText(url);
        alert("🔗 Video link copied!");
      }
    } catch {
      alert("Share failed");
    }
  };

  // 💬 Add comment
  const handleAddComment = () => {
    if (!newComment.trim()) return;

    setComments(prev => [
      {
        id: Math.random().toString(36),
        user: "You",
        text: newComment
      },
      ...prev
    ]);

    setNewComment("");
  };

  // 💸 Superchat
  const handleSuperchat = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSending(true);

    try {
      const tx = await sendEth(video.creatorWallet, amount);
      if (tx) {
        setSuperchats(prev => [
          {
            id: Math.random().toString(36),
            videoId: video.id,
            sender: "You",
            amount,
            message,
            timestamp: new Date().toISOString()
          },
          ...prev
        ]);
        setShowSuperchatModal(false);
        setMessage("");
        alert("Superchat sent!");
      }
    } finally {
      setIsSending(false);
    }
  };

  if (loading || !video) {
    return <div className="text-center mt-20 text-gray-400">Loading video…</div>;
  }

  return (
    <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-8">

      {/* LEFT */}
      <div className="lg:col-span-2 space-y-6">
        <div className="bg-black rounded-xl aspect-video border border-gray-800">
          <video src={video.videoUrl} controls className="w-full h-full object-contain" />
        </div>

        <h1 className="text-2xl font-bold">{video.title}</h1>

        {/* ACTIONS */}
        <div className="flex gap-3">
          <button
            onClick={handleLike}
            className={`flex items-center gap-2 px-4 py-2 rounded-full ${
              liked ? "bg-brand-orange text-white" : "bg-gray-800"
            }`}
          >
            <ThumbsUp className="w-4 h-4" />
            {likes}
          </button>

          <button
            onClick={handleShare}
            className="flex items-center gap-2 px-4 py-2 bg-gray-800 rounded-full"
          >
            <Share2 className="w-4 h-4" /> Share
          </button>

          <button
            onClick={() => setShowSuperchatModal(true)}
            className="flex items-center gap-2 px-4 py-2 bg-brand-orange rounded-full"
          >
            <DollarSign className="w-4 h-4" /> Superchat
          </button>
        </div>

        {/* DESCRIPTION */}
        <div className="bg-brand-panel p-4 rounded-xl">
          <p className="text-sm text-gray-400">
            {video.views} views • {new Date(video.createdAt).toDateString()}
          </p>
          <p className="mt-2">{video.description}</p>
        </div>

        {/* COMMENTS */}
        <div className="pt-6 border-t border-gray-800">
          <h3 className="text-xl font-bold mb-4">Comments</h3>

          <div className="flex gap-3 mb-4">
            <input
              value={newComment}
              onChange={e => setNewComment(e.target.value)}
              placeholder="Add a comment..."
              className="flex-1 bg-black border-b border-gray-700 py-2"
            />
            <button
              onClick={handleAddComment}
              className="text-brand-orange font-bold"
            >
              Post
            </button>
          </div>

          <div className="space-y-4">
            {comments.map(c => (
              <div key={c.id} className="flex gap-3">
                <div className="w-8 h-8 bg-gray-700 rounded-full flex items-center justify-center text-xs">
                  {c.user[0]}
                </div>
                <div>
                  <p className="text-sm font-bold">{c.user}</p>
                  <p className="text-sm text-gray-300">{c.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* RIGHT */}
      <div className="space-y-6">
        <div className="bg-brand-panel p-4 rounded-xl">
          <h3 className="font-bold text-brand-orange mb-3">Top Superchats</h3>
          {superchats.length === 0 && <p className="text-sm text-gray-500">No superchats yet.</p>}
          {superchats.map(sc => (
            <div key={sc.id} className="bg-black/40 p-3 rounded mb-2">
              <div className="flex justify-between">
                <span className="font-bold">{sc.sender}</span>
                <span className="text-xs">{sc.amount} ETH</span>
              </div>
              <p className="text-sm mt-1">{sc.message}</p>
            </div>
          ))}
        </div>
      </div>

      {/* SUPERCHAT MODAL */}
      {showSuperchatModal && (
        <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50">
          <div className="bg-brand-panel p-6 rounded-xl w-full max-w-md">
            <form onSubmit={handleSuperchat} className="space-y-4">
              <input
                type="number"
                step="0.001"
                value={amount}
                onChange={e => setAmount(e.target.value)}
                className="w-full bg-black p-3 rounded"
              />
              <textarea
                value={message}
                onChange={e => setMessage(e.target.value)}
                className="w-full bg-black p-3 rounded"
                placeholder="Say something..."
              />
              <button className="w-full bg-brand-orange py-3 rounded font-bold">
                {isSending ? "Processing…" : "Send Superchat"}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default VideoDetail;
