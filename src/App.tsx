import { useState } from "react";
import { Heart, MessageCircle } from "lucide-react";

// ---------- Types ----------
type Comment = {
  id: number;
  name: string;
  handle: string;
  content: string;
};

type TweetData = {
  id: number;
  name: string;
  handle: string;
  content: string;
  likes: number;
  comments: Comment[];
};

// ---------- Seed Data ----------
const tweetData: TweetData[] = [
  {
    id: 1,
    name: "Matthew McConaughey",
    handle: "matt_mcc",
    content:
      "Alright alright alright",
    likes: 142,
    comments: [
      { id: 11, name: "Anne Hathaway", handle: "annehath", content: "mmm water." },
      { id: 12, name: "Timothee Chalamet", handle: "timmy", content: "My name is Paul Muad'Dib Atreides. Duke of Arrakis" },
    ],
  },
  {
    id: 2,
    name: "Hans Zimmer",
    handle: "music_man",
    content:
      "🎵🎶",
    likes: 988,
    comments: [
      { id: 21, name: "Zendaya", handle: "zendaya", content: "Another masterpiece." },
      { id: 22, name: "Chris Evans", handle: "captain", content: "This is not Captain America" },
    ],
  },
  {
    id: 3,
    name: "Josh Allen",
    handle: "joshallen",
    content:
      "football",
    likes: 2,
    comments: [],
  },
  {
    id: 4,
    name: "Chair",
    handle: "chairforreal",
    content: "sit.",
    likes: 5421,
    comments: [
      { id: 41, name: "Iron Man", handle: "tony", content: "I prefer to stand." },
      { id: 42, name: "Darrow O'Lykos", handle: "reaperofmars1111", content: "Tell all who will hear." },
    ],
  },
];

// ---------- Comment ----------
function CommentItem({ comment }: { comment: Comment }) {
  return (
    <div className="border-t border-gray-100 px-4 py-3">
      <p className="font-bold text-sm text-gray-900">
        {comment.name}{" "}
        <span className="font-normal text-gray-500">@{comment.handle}</span>
      </p>
      <p className="text-sm text-gray-800 mt-1">{comment.content}</p>
    </div>
  );
}

// ---------- Tweet ----------
function Tweet({ tweet }: { tweet: TweetData }) {
  const [liked, setLiked] = useState(false);

  const likeCount = tweet.likes + (liked ? 1 : 0);

  return (
    <article className="bg-white border border-gray-200 rounded-lg mb-4 overflow-hidden">
      {/* Header + content */}
      <div className="px-4 pt-4 pb-3">
        <p className="font-bold text-gray-900">
          {tweet.name}{" "}
          <span className="font-normal text-gray-500">@{tweet.handle}</span>
        </p>
        <p className="text-gray-900 mt-2">{tweet.content}</p>
      </div>

      {/* Action bar */}
      <div className="flex items-center gap-6 px-4 py-2 border-t border-gray-100 text-gray-500">
        <button
          onClick={() => setLiked((l) => !l)}
          className="flex items-center gap-2 group"
        >
          <Heart
            className={`w-5 h-5 transition ${
              liked ? "text-pink-600" : "group-hover:text-pink-600"
            }`}
            fill={liked ? "currentColor" : "none"}
          />
          <span
            className={`text-sm transition ${
              liked ? "text-pink-600" : "group-hover:text-pink-600"
            }`}
          >
            {likeCount}
          </span>
        </button>

        <div className="flex items-center gap-2">
          <MessageCircle className="w-5 h-5" />
          <span className="text-sm">{tweet.comments.length}</span>
        </div>
      </div>

      {/* Conditionally rendered comments */}
      {tweet.comments.length > 0 && (
        <div className="bg-gray-50">
          {tweet.comments.map((c) => (
            <CommentItem key={c.id} comment={c} />
          ))}
        </div>
      )}
    </article>
  );
}

// ---------- App ----------
export default function App() {
  return (
    <div className="min-h-screen bg-gray-100 py-8 px-4">
      <div className="max-w-xl mx-auto">
        <h1 className="text-2xl font-bold text-gray-900 mb-6">Twittter</h1>
        {tweetData.map((tweet) => (
          <Tweet key={tweet.id} tweet={tweet} />
        ))}
      </div>
    </div>
  );
}