import { useContext, useEffect, useState, useCallback } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { AppContext } from "../../Context/AppContext";

export default function Show() {
    const { id } = useParams();
    const navigate = useNavigate();
    const { user, token, setToken, setUser } = useContext(AppContext);

    const [post, setPost] = useState(null);
    const [loading, setLoading] = useState(true);

    const getPost = useCallback(async () => {
        try {
            const res = await fetch(`/api/posts/${id}`, {
                headers: { Accept: "application/json" }
            });
            const data = await res.json();

            if (res.ok) {
                setPost(data.post);
            } else if (res.status === 404) {
                navigate("/"); // redirect jika tidak ditemukan
            }
        } catch (error) {
            console.error("Gagal mengambil detail post:", error);
        } finally {
            setLoading(false);
        }
    }, [id, navigate]);

    useEffect(() => {
        // cegah warning setstate di effect
        requestAnimationFrame(() => {
            queueMicrotask(() => getPost());
        });
    }, [getPost]);

    async function handleDelete(e) {
        e.preventDefault();

        if (confirm("Are you sure you want to delete this insight? This action cannot be undone.")) {
            try {
                const res = await fetch(`/api/posts/${id}`, {
                    method: "delete",
                    headers: {
                        Accept: "application/json",
                        Authorization: `Bearer ${token}`,
                    },
                });

                if (res.status === 401) {
                    setToken(null);
                    setUser(null);
                    localStorage.removeItem("token");
                    navigate("/login");
                    return;
                }

                if (res.ok) {
                    navigate("/");
                } else {
                    const data = await res.json();
                    console.error("Gagal menghapus:", data.message);
                }
            } catch (error) {
                console.error(error);
            }
        }
    }

    return (
        <div className="max-w-4xl mx-auto mt-8 mb-16">
            <div className="mb-8">
                <Link to="/" className="inline-flex items-center text-sm font-medium text-gray-400 hover:text-indigo-400 transition-colors bg-gray-900/50 hover:bg-gray-800 px-3 py-2 rounded-lg border border-gray-800">
                    <svg className="w-4 h-4 mr-1.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18"></path></svg>
                    Back to Explore
                </Link>
            </div>

            {loading ? (
                <div className="bg-gray-900/40 border border-gray-800 rounded-3xl p-8 sm:p-12 animate-pulse h-[400px]"></div>
            ) : post ? (
                <article className="relative bg-gray-900/60 backdrop-blur-xl border border-gray-800 rounded-3xl overflow-hidden shadow-2xl">
                    {/* decorative elements */}
                    <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500/10 rounded-full blur-[80px] pointer-events-none"></div>
                    
                    <header className="px-6 py-8 sm:px-12 sm:py-12 border-b border-gray-800/60 relative z-10">
                        <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-6">
                            <div className="flex-1">
                                <div className="flex items-center space-x-3 mb-6">
                                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-indigo-500/20 to-purple-500/20 border border-indigo-500/30 flex items-center justify-center shadow-inner">
                                        <span className="text-sm font-bold text-indigo-300">{post.user.name.charAt(0).toUpperCase()}</span>
                                    </div>
                                    <div>
                                        <p className="text-sm font-medium text-gray-200">{post.user.name}</p>
                                        <time dateTime={post.created_at} className="text-xs text-gray-500 block mt-0.5">
                                            {new Date(post.created_at).toLocaleDateString("en-US", {
                                                day: "numeric",
                                                month: "long",
                                                year: "numeric",
                                            })}
                                        </time>
                                    </div>
                                </div>
                                <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white leading-tight tracking-tight mb-4">
                                    {post.title}
                                </h1>
                            </div>

                            {/* cek auth untuk author */}
                            {user && user.id === post.user_id && (
                                <div className="flex items-center space-x-3 shrink-0 bg-gray-950/50 p-1.5 rounded-xl border border-gray-800/60">
                                    <Link
                                        to={`/posts/update/${post.id}`}
                                        className="inline-flex items-center px-4 py-2 text-sm font-medium rounded-lg text-indigo-300 hover:text-white hover:bg-indigo-600/20 focus:outline-none transition-all"
                                    >
                                        <svg className="w-4 h-4 mr-1.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"></path></svg>
                                        Edit
                                    </Link>
                                    <div className="w-px h-5 bg-gray-800"></div>
                                    <button
                                        onClick={handleDelete}
                                        className="inline-flex items-center px-4 py-2 text-sm font-medium rounded-lg text-red-400 hover:text-white hover:bg-red-900/40 focus:outline-none transition-all"
                                    >
                                        <svg className="w-4 h-4 mr-1.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path></svg>
                                        Delete
                                    </button>
                                </div>
                            )}
                        </div>
                    </header>

                    <div className="px-6 py-10 sm:px-12 sm:py-16 text-lg text-gray-300 leading-relaxed whitespace-pre-wrap font-mono relative z-10 selection:bg-indigo-500/30">
                        {post.body}
                    </div>
                </article>
            ) : (
                <div className="text-center p-16 bg-gray-900/30 border border-gray-800/50 rounded-3xl backdrop-blur-sm">
                    <div className="w-20 h-20 mx-auto mb-6 bg-gray-800 rounded-full flex items-center justify-center">
                        <svg className="w-10 h-10 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                    </div>
                    <p className="text-lg font-medium text-gray-400">Insight not found or has been removed.</p>
                </div>
            )}
        </div>
    );
}
