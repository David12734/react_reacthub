export default function TopicPill({ label, small }) {
  return (
    <span
      className={`inline-block bg-white/8 border border-white/10 text-gray-300 rounded-md font-mono ${
        small ? "text-xs px-2 py-0.5" : "text-xs px-2.5 py-1"
      }`}
    >
      {label}
    </span>
  );
}
