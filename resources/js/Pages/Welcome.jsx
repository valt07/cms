import { Link, Head } from '@inertiajs/react';

export default function Welcome({ auth, articles, canLogin, canRegister }) {
    return (
        <div className="min-h-screen bg-dots-darker bg-center bg-gray-100 dark:bg-dots-lighter dark:bg-gray-900 selection:bg-red-500 selection:text-white">
            <Head title="Welcome" />

            <div className="p-6 text-right sm:fixed sm:top-0 sm:right-0">
                {canLogin && (
                    <div className="space-x-4">
                        {/* Check if user is logged in via page props or handle manually */}
                        <Link href={route('login')} className="font-semibold text-gray-600 hover:text-gray-900 dark:text-gray-400 dark:hover:text-white focus:outline focus:outline-2 focus:rounded-sm focus:outline-red-500">Log in</Link>
                        {canRegister && <Link href={route('register')} className="ml-4 font-semibold text-gray-600 hover:text-gray-900 dark:text-gray-400 dark:hover:text-white focus:outline focus:outline-2 focus:rounded-sm focus:outline-red-500">Register</Link>}
                    </div>
                )}
            </div>

            <div className="max-w-7xl mx-auto p-6 lg:p-8">
                <div className="flex justify-center">
                    <h1 className="text-4xl font-bold text-center text-gray-900 dark:text-white mb-12">HeadlineCore News</h1>
                </div>

                <div className="mt-16">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
                        {articles && articles.length > 0 ? (
                            articles.map((article) => (
                                <Link
                                    href={route('public.show', article.slug)}
                                    key={article.id}
                                    className="scale-100 p-6 bg-white dark:bg-gray-800/50 dark:bg-gradient-to-bl from-gray-700/50 via-transparent dark:ring-1 dark:ring-inset dark:ring-white/5 rounded-lg shadow-2xl shadow-gray-500/20 dark:shadow-none flex flex-col motion-safe:hover:scale-[1.01] transition-all duration-250 focus:outline focus:outline-2 focus:outline-red-500"
                                >
                                    <div>
                                        {article.featured_image && (
                                            <img src={`/storage/${article.featured_image}`} alt={article.title} className="w-full h-48 object-cover rounded-md mb-4" />
                                        )}
                                        <div className="flex items-center gap-2 mb-2">
                                            <span className="bg-indigo-100 text-indigo-800 text-xs font-medium px-2.5 py-0.5 rounded dark:bg-indigo-900 dark:text-indigo-300">
                                                {article.category?.name}
                                            </span>
                                            <span className="text-xs text-gray-500">{new Date(article.published_at || article.updated_at).toLocaleDateString()}</span>
                                        </div>
                                        <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                                            {article.title}
                                        </h2>
                                        <p className="text-gray-500 dark:text-gray-400 text-sm leading-relaxed mb-4 line-clamp-3">
                                            {article.excerpt}
                                        </p>
                                        <div className="mt-auto flex items-center text-sm font-medium text-indigo-500">
                                            Read more
                                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-5 h-5 ml-1">
                                                <path fillRule="evenodd" d="M5 10a.75.75 0 01.75-.75h6.638L10.23 7.29a.75.75 0 111.04-1.08l3.5 3.5a.75.75 0 010 1.08l-3.5 3.5a.75.75 0 11-1.04-1.08l2.158-1.96H5.75A.75.75 0 015 10z" clipRule="evenodd" />
                                            </svg>
                                        </div>
                                    </div>
                                </Link>
                            ))
                        ) : (
                            <div className="col-span-3 text-center text-gray-500 dark:text-gray-400">
                                No articles published yet. Check back soon!
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}
