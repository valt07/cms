import { Head, Link } from '@inertiajs/react';

export default function Show({ article }) {
    return (
        <div className="min-h-screen bg-gray-100 dark:bg-gray-900">
            <Head title={article.title} />

            <div className="max-w-4xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
                <div className="mb-6">
                    <Link href="/" className="text-indigo-600 hover:text-indigo-900 dark:text-indigo-400 dark:hover:text-indigo-300">
                        &larr; Back to Home
                    </Link>
                </div>

                <article className="bg-white dark:bg-gray-800 shadow-sm rounded-lg overflow-hidden">
                    {article.featured_image && (
                        <div className="w-full h-96 overflow-hidden">
                            <img src={`/storage/${article.featured_image}`} alt={article.title} className="w-full h-full object-cover" />
                        </div>
                    )}

                    <div className="p-8">
                        <div className="flex items-center space-x-4 mb-6">
                            <span className="bg-indigo-100 text-indigo-800 text-sm font-medium px-3 py-1 rounded dark:bg-indigo-900 dark:text-indigo-300">
                                {article.category?.name}
                            </span>
                            <span className="text-gray-500 dark:text-gray-400 text-sm">
                                {new Date(article.published_at || article.updated_at).toLocaleDateString()}
                            </span>
                            <span className="text-gray-500 dark:text-gray-400 text-sm">
                                By {article.user?.name}
                            </span>
                        </div>

                        <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-6">
                            {article.title}
                        </h1>

                        <div className="prose dark:prose-invert max-w-none text-lg leading-relaxed text-gray-700 dark:text-gray-300">
                            <p className="font-semibold text-xl mb-8">{article.excerpt}</p>
                            <div className="whitespace-pre-wrap">{article.content}</div>
                        </div>

                        <div className="mt-12 pt-8 border-t border-gray-200 dark:border-gray-700">
                            <h3 className="text-sm font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-4">Tags</h3>
                            <div className="flex flex-wrap gap-2">
                                {article.tags && article.tags.map(tag => (
                                    <span key={tag.id} className="bg-gray-100 text-gray-800 text-xs font-medium px-2.5 py-0.5 rounded dark:bg-gray-700 dark:text-gray-300">
                                        #{tag.name}
                                    </span>
                                ))}
                            </div>
                        </div>
                    </div>
                </article>
            </div>
        </div>
    );
}
