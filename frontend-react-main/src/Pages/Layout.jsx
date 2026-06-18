import { useContext } from "react";
import { Link, Outlet, useNavigate } from "react-router-dom";
import { AppContext } from "../Context/AppContext";

export default function Layout() {
    const { user, token, setToken, setUser } = useContext(AppContext);
    const navigate = useNavigate();

    async function handleLogout(e) {
        e.preventDefault();
        try {
            const res = await fetch("/api/logout", {
                method: "post",
                headers: { 
                    Accept: "application/json",
                    Authorization: `Bearer ${token}` 
                },
            });
            // tangani status 401 atau logout sukses
            if (res.ok || res.status === 401) {
                setUser(null); 
                setToken(null);
                localStorage.removeItem("token");
                navigate("/login");
            }
        } catch (error) {
            console.error("Logout Error:", error);
        }
    }

    return (
        <div className="min-h-screen bg-gray-950 text-gray-100 font-sans selection:bg-indigo-500/30">
            {/* Header with glassmorphism */}
            <header className="sticky top-0 z-50 bg-gray-950/80 backdrop-blur-md border-b border-gray-800">
                <nav className="flex justify-between items-center max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16">
                    <Link to="/" className="flex items-center gap-2 group">
                        <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center shadow-lg shadow-indigo-500/20 group-hover:shadow-indigo-500/40 transition-shadow">
                            <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"></path></svg>
                        </div>
                        <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 to-purple-400 tracking-tight">
                            DevNotes
                        </span>
                    </Link>

                    <div className="flex items-center space-x-6 sm:space-x-8">
                        <Link 
                            to="/" 
                            className="text-sm font-medium text-gray-400 hover:text-indigo-400 transition-colors"
                        >
                            Explore
                        </Link>
                        {user ? (
                            <div className="flex items-center space-x-4 sm:space-x-6">
                                <Link 
                                    to="/create" 
                                    className="text-sm font-medium text-gray-400 hover:text-indigo-400 transition-colors hidden sm:flex items-center gap-1.5"
                                >
                                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4"></path></svg>
                                    Write Post
                                </Link>
                                <div className="hidden sm:block w-px h-5 bg-gray-800"></div>
                                <div className="flex items-center gap-2">
                                    <div className="w-7 h-7 rounded-full bg-gray-800 border border-gray-700 flex items-center justify-center">
                                        <span className="text-xs font-bold text-gray-300">{user.name.charAt(0).toUpperCase()}</span>
                                    </div>
                                    <span className="text-sm font-medium text-gray-300 hidden md:block">{user.name}</span>
                                </div>
                                <button 
                                    onClick={handleLogout} 
                                    className="inline-flex items-center px-3 py-1.5 border border-gray-800 text-sm font-medium rounded-md text-gray-400 bg-gray-900/50 hover:bg-gray-800 hover:text-red-400 focus:outline-none focus:ring-1 focus:ring-red-500 transition-all"
                                >
                                    Logout
                                </button>
                            </div>
                        ) : (
                            <div className="flex items-center space-x-3">
                                <Link 
                                    to="/login" 
                                    className="text-sm font-medium text-gray-400 hover:text-indigo-400 transition-colors px-2 py-1"
                                >
                                    Sign In
                                </Link>
                                <Link 
                                    to="/register" 
                                    className="inline-flex items-center px-4 py-1.5 border border-transparent text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-500 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-950 focus:ring-indigo-500 transition-all shadow-[0_0_15px_rgba(79,70,229,0.3)] hover:shadow-[0_0_20px_rgba(79,70,229,0.5)]"
                                >
                                    Sign Up
                                </Link>
                            </div>
                        )}
                    </div>
                </nav>
            </header>

            {/* Glowing background effect */}
            <div className="fixed top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-indigo-500/10 blur-[120px] rounded-full pointer-events-none -z-10"></div>

            <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 relative z-0">
                <Outlet />
            </main>
        </div>
    );
}
