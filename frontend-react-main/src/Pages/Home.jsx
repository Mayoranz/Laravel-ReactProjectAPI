import { useEffect, useState, useCallback } from "react";
import { Link } from "react-router-dom";

export default function Home() {
    const [posts, setPosts] = useState([]);
    const [loading, setLoading] = useState(true);

    const getPosts = useCallback(async () => {
        try {
            const res = await fetch("/api/posts", {
                headers: { Accept: "application/json" }
            });
            const data = await res.json();
            if (res.ok) { 
                setPosts(data); 
            }
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        // optimasi frame dan cegah error setstate
        requestAnimationFrame(() => {
            queueMicrotask(() => getPosts());
        });
    }, [getPosts]);

    return (
        <div className="space-y-8">
            <div className="border-b border-gray-800 pb-6">
                <h1 className="text-3xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-gray-100 to-gray-400">
                    Latest Insights
                </h1>
                <p className="mt-2 text-base text-gray-400">Discover recent notes, tutorials, and tech musings.</p>
            </div>

            {loading ? (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {[1, 2, 3, 4].map((i) => (
                        <div key={i} className="bg-gray-900/50 border border-gray-800 p-6 rounded-2xl shadow-lg animate-pulse h-40"></div>
                    ))}
                </div>
            ) : posts.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {posts.map((post) => (
                        <div key={post.id} className="relative bg-gray-900/40 backdrop-blur-sm border border-gray-800 hover:border-indigo-500/50 p-6 rounded-2xl shadow-lg hover:shadow-indigo-500/10 transition-all duration-300 group flex flex-col justify-between">
                            <div>
                                <div className="flex items-center justify-between mb-3">
                                    <div className="flex items-center space-x-2">
                                        <div className="w-6 h-6 rounded-full bg-indigo-900/50 border border-indigo-700/50 flex items-center justify-center">
                                            <span className="text-[10px] font-bold text-indigo-300">{post.user?.name.charAt(0).toUpperCase()}</span>
                                        </div>
                                        <span className="font-medium text-sm text-gray-300">{post.user?.name}</span>
                                    </div>
                                    <time className="text-xs text-gray-500" dateTime={post.created_at}>
                                        {new Date(post.created_at).toLocaleDateString("id-ID", { year: 'numeric', month: 'short', day: 'numeric' })}
                                    </time>
                                </div>
                                <h2 className="text-xl font-bold text-gray-100 group-hover:text-indigo-400 transition-colors line-clamp-1 mb-2">
                                    <Link to={`/posts/${post.id}`}>
                                        <span className="absolute inset-0" aria-hidden="true"></span>
                                        {post.title}
                                    </Link>
                                </h2>
                                <p className="text-sm text-gray-400 line-clamp-2 leading-relaxed">
                                    {post.body}
                                </p>
                            </div>
                            <div className="mt-5 flex items-center text-sm font-semibold text-indigo-400 opacity-0 group-hover:opacity-100 transform translate-x-[-10px] group-hover:translate-x-0 transition-all duration-300">
                                Read Article <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path></svg>
                            </div>
                        </div>
                    ))}
                </div>
            ) : (
                <div className="bg-gray-900/30 border border-gray-800/50 p-12 text-center rounded-2xl backdrop-blur-sm">
                    <div className="w-16 h-16 mx-auto mb-4 bg-gray-800 rounded-full flex items-center justify-center">
                        <svg className="w-8 h-8 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 002-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"></path></svg>
                    </div>
                    <p className="text-base font-medium text-gray-400">No insights available yet.</p>
                </div>
            )}
        </div>
    );
}
