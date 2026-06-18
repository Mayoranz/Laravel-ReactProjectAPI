<?php

namespace App\Http\Controllers;

use App\Models\Post;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Routing\Controllers\HasMiddleware;
use Illuminate\Routing\Controllers\Middleware;

class PostController extends Controller implements HasMiddleware
{
    /**
     * Menentukan route mana yang harus melewati autentikasi.
     */
    public static function middleware(): array
    {
        return [
            // Selain index dan show, user wajib login (sanctum)
            new Middleware('auth:sanctum', except: ['index', 'show']),
        ];
    }

    /**
     * Menampilkan semua data post.
     */
    public function index()
    {
        return Post::with('user')->latest()->get();
    }

    /**
     * Menyimpan post baru.
     */
    public function store(Request $request)
    {
        $fields = $request->validate([
            'title' => 'required|max:255',
            'body' => 'required'
        ]);

        /** @var User $user */
        $user = $request->user();

        $post = $user->posts()->create($fields);

        return ['post' => $post, 'user' => $post->user];
    }

    /**
     * Menampilkan detail satu post.
     */
    public function show(Post $post)
    {
        return ['post' => $post, 'user' => $post->user];
    }

    /**
     * Memperbarui data post.
     */
    public function update(Request $request, Post $post)
    {
        /** @var User $user */
        $user = $request->user();

        if ($user->id !== $post->user_id) {
            return response([
                'message' => 'Anda tidak memiliki akses untuk mengubah post ini.'
            ], 403);
        }

        $fields = $request->validate([
            'title' => 'required|max:255',
            'body' => 'required'
        ]);

        $post->update($fields);

        return ['post' => $post, 'user' => $post->user];
    }

    /**
     * Menghapus post.
     * Request $request ditambahkan agar user yang login bisa dideteksi.
     */
    public function destroy(Request $request, Post $post)
    {
        /** @var User $user */
        $user = $request->user();

        if ($user->id !== $post->user_id) {
            return response([
                'message' => 'Anda tidak memiliki akses untuk menghapus post ini.'
            ], 403);
        }

        $post->delete();

        return ['message' => 'Post berhasil dihapus.'];
    }
}
