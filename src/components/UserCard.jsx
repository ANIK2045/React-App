export default function UserCard({ user }) {
  return (
    <div className="bg-gray-800 mt-8 p-6 rounded-xl shadow-lg flex flex-col items-center w-80 sm:w-96">
      <img
        src={user.avatar_url}
        alt={user.login}
        className="w-28 h-28 rounded-full border-4 border-blue-400"
      />
      <h2 className="text-2xl font-semibold mt-3">{user.name || user.login}</h2>
      <p className="text-gray-400 text-center mt-1">{user.bio || "No bio available"}</p>
      <div className="flex justify-between gap-6 mt-4 text-gray-300">
        <p>👥 Followers: {user.followers}</p>
        <p>🧑‍💻 Following: {user.following}</p>
      </div>
      <a
        href={user.html_url}
        target="_blank"
        rel="noreferrer"
        className="mt-5 inline-block bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg transition"
      >
        Visit GitHub
      </a>
    </div>
  );
}
