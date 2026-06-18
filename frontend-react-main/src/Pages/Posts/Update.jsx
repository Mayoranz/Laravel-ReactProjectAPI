import { useContext, useEffect, useState, useCallback } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { AppContext } from "../../Context/AppContext";

export default function Update() {
    const { id } = useParams();
    const navigate = useNavigate();
    const { token, user, setToken, setUser } = useContext(AppContext);

    const [formData, setFormData] = useState({
        title: "",
        body: "",
    });

    const [errors, setErrors] = useState({});
    const [isLoadingInit, setIsLoadingInit] = useState(true);
    const [isUpdating, setIsUpdating] = useState(false);

    const getPost = useCallback(async () => {
        try {
            const res = await fetch(`/api/posts/${id}`, {
                headers: { Accept: "application/json" }
            });
            const data = await res.json();

            if (res.ok) {
                // cek auth untuk author
                if (user && data.post.user_id !== user.id) {
                    navigate("/");
                } else {
                    setFormData({
                        title: data.post.title,
                        body: data.post.body,
                    });
                }
            } else {
                navigate("/");
            }
        } catch (error) {
            console.error("Gagal mengambil detail post:", error);
        } finally {
            setIsLoadingInit(false);
        }
    }, [id, user, navigate]);

    useEffect(() => {
        // cegah warning setstate
        requestAnimationFrame(() => {
            queueMicrotask(() => getPost());
        });
    }, [getPost]);

    async function handleUpdate(e) {
        e.preventDefault();
        setIsUpdating(true);
        setErrors({});

        try {
            const res = await fetch(`/api/posts/${id}`, {
                method: "put",
                headers: {
                    "Content-Type": "application/json",
                    Accept: "application/json",
                    Authorization: `Bearer ${token}`,
                },
                body: JSON.stringify(formData),
            });

            const data = await res.json();

            if (res.status === 401) {
                setToken(null);
                setUser(null);
                localStorage.removeItem("token");
                navigate("/login");
                return;
            }

            if (data.errors) {
                setErrors(data.errors);
            } else if (res.ok) {
                navigate(`/posts/${id}`);
            }
        } catch (error) {
            console.error(error);
        } finally {
            setIsUpdating(false);
        }
    }

    if (isLoadingInit) {
        return (
            <div className="max-w-3xl mx-auto mt-8 bg-gray-900/40 border border-gray-800 rounded-3xl p-8 sm:p-10 animate-pulse h-[400px]"></div>
        );
    }

    return (
        <div className="max-w-3xl mx-auto mt-8">
            <div className="flex items-center justify-between mb-8 pb-4 border-b border-gray-800">
                <div>
                    <h1 className="text-3xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-purple-400">
                        Edit Insight
                    </h1>
                    <p className="mt-2 text-sm text-gray-400">Update your technical note.</p>
                </div>
                <button 
                    onClick={() => navigate(-1)} 
                    className="inline-flex items-center text-sm font-medium text-gray-400 hover:text-indigo-400 transition-colors bg-gray-900/50 hover:bg-gray-800 px-3 py-2 rounded-lg border border-gray-800"
                >
                    <svg className="w-4 h-4 mr-1.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18"></path></svg>
                    Cancel
                </button>
            </div>

            <div className="relative">
                {/* Background glow for form */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-indigo-500/5 rounded-[40px] blur-[60px] pointer-events-none"></div>
                
                <form onSubmit={handleUpdate} className="relative bg-gray-900/60 backdrop-blur-xl border border-gray-800 rounded-3xl p-6 sm:p-10 shadow-2xl space-y-8">
                    {/* input judul */}
                    <div>
                        <label className="block text-sm font-semibold text-gray-300 mb-2">
                            Title
                        </label>
                        <input
                            type="text"
                            value={formData.title}
                            onChange={(e) =>
                                setFormData({ ...formData, title: e.target.value })
                            }
                            className={`block w-full bg-gray-950/50 border ${errors.title ? 'border-red-500/50 focus:border-red-500 focus:ring-red-500/20' : 'border-gray-800 focus:border-indigo-500 focus:ring-indigo-500/20'} rounded-xl px-5 py-4 text-base text-gray-100 placeholder-gray-600 focus:outline-none focus:ring-4 transition-all`}
                        />
                        {errors.title && (
                            <p className="mt-2 text-sm text-red-400 flex items-center">
                                <svg className="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd"></path></svg>
                                {errors.title[0]}
                            </p>
                        )}
                    </div>

                    {/* area konten */}
                    <div>
                        <label className="block text-sm font-semibold text-gray-300 mb-2">
                            Content
                        </label>
                        <textarea
                            rows="12"
                            value={formData.body}
                            onChange={(e) => setFormData({ ...formData, body: e.target.value })}
                            className={`block w-full bg-gray-950/50 border ${errors.body ? 'border-red-500/50 focus:border-red-500 focus:ring-red-500/20' : 'border-gray-800 focus:border-indigo-500 focus:ring-indigo-500/20'} rounded-xl px-5 py-4 text-base text-gray-100 placeholder-gray-600 focus:outline-none focus:ring-4 resize-y transition-all font-mono text-sm leading-relaxed`}
                        ></textarea>
                        {errors.body && (
                            <p className="mt-2 text-sm text-red-400 flex items-center">
                                <svg className="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd"></path></svg>
                                {errors.body[0]}
                            </p>
                        )}
                    </div>

                    {/* tombol submit */}
                    <div className="pt-6 border-t border-gray-800/50 flex justify-end">
                        <button 
                            disabled={isUpdating}
                            className="inline-flex justify-center items-center py-3 px-8 border border-transparent rounded-xl shadow-lg text-base font-bold text-white bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 focus:outline-none focus:ring-4 focus:ring-indigo-500/30 disabled:opacity-50 disabled:cursor-not-allowed transition-all hover:shadow-[0_0_20px_rgba(79,70,229,0.4)]"
                        >
                            {isUpdating ? (
                                <>
                                    <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>
                                    Saving Changes...
                                </>
                            ) : (
                                <>
                                    Save Changes
                                    <svg className="ml-2 w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
                                </>
                            )}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}
