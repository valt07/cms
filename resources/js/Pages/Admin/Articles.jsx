import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, router } from '@inertiajs/react';

export default function Articles({ auth, articles }) {
    const handleDelete = (article) => {
        if (confirm(`Are you sure you want to PERMANENTLY delete "${article.title}"?`)) {
            router.delete(route('admin.articles.destroy', article.id));
        }
    };

    const handleUnpublish = (article) => {
        if (confirm(`Unpublish "${article.title}"? It will go back to Submitted status.`)) {
            router.patch(route('admin.articles.unpublish', article.id));
        }
    };

    return (
        <AuthenticatedLayout
            user={auth.user}
            header={<h2 className="font-semibold text-xl text-gray-800 leading-tight">Manage Published Articles</h2>}
        >
            <Head title="Manage Articles" />

            <div className="py-12">
                <div className="max-w-7xl mx-auto sm:px-6 lg:px-8">
                    <div className="bg-white overflow-hidden shadow-sm sm:rounded-lg p-6">
                        <table className="min-w-full divide-y divide-gray-200">
                            <thead>
                                <tr>
                                    <th className="px-6 py-3 bg-gray-50 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Title</th>
                                    <th className="px-6 py-3 bg-gray-50 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Author</th>
                                    <th className="px-6 py-3 bg-gray-50 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Published At</th>
                                    <th className="px-6 py-3 bg-gray-50 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="bg-white divide-y divide-gray-200">
                                {articles.data.length > 0 ? (
                                    articles.data.map((article) => (
                                        <tr key={article.id}>
                                            <td className="px-6 py-4 whitespace-nowrap font-medium">{article.title}</td>
                                            <td className="px-6 py-4 whitespace-nowrap">{article.user?.name}</td>
                                            <td className="px-6 py-4 whitespace-nowrap text-gray-500">
                                                {new Date(article.published_at).toLocaleDateString()}
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium space-x-2">
                                                <button
                                                    onClick={() => handleUnpublish(article)}
                                                    className="text-yellow-600 hover:text-yellow-900"
                                                >
                                                    Unpublish
                                                </button>
                                                <button
                                                    onClick={() => handleDelete(article)}
                                                    className="text-red-600 hover:text-red-900"
                                                >
                                                    Delete
                                                </button>
                                            </td>
                                        </tr>
                                    ))
                                ) : (
                                    <tr>
                                        <td colSpan="4" className="px-6 py-4 text-center text-gray-500">
                                            No published articles found.
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>

                        {/* Pagination */}
                        <div className="mt-4">
                            {articles.links && articles.links.map((link, k) => (
                                <button
                                    key={k}
                                    onClick={() => link.url && router.visit(link.url)}
                                    disabled={!link.url}
                                    className={`px-3 py-1 border rounded mr-1 ${link.active ? 'bg-indigo-500 text-white' : 'bg-white'}`}
                                    dangerouslySetInnerHTML={{ __html: link.label }}
                                />
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
