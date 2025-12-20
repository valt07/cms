import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, useForm, router } from '@inertiajs/react';
import PrimaryButton from '@/Components/PrimaryButton';
import SecondaryButton from '@/Components/SecondaryButton';
import DangerButton from '@/Components/DangerButton';
import InputLabel from '@/Components/InputLabel';
import TextInput from '@/Components/TextInput';
import InputError from '@/Components/InputError';

export default function Review({ auth, article, comments }) {
    // Simplified Review Interface (No Comments)



    const updateStatus = (status) => {
        if (confirm(`Are you sure you want to ${status} this article?`)) {
            router.patch(route('editorial.status', article.id), {
                status: status
            });
        }
    };

    return (
        <AuthenticatedLayout
            user={auth.user}
            header={<h2 className="font-semibold text-xl text-gray-800 dark:text-gray-200 leading-tight">Review Article: {article.title}</h2>}
        >
            <Head title={`Review: ${article.title}`} />

            <div className="py-12">
                <div className="max-w-7xl mx-auto sm:px-6 lg:px-8 space-y-6">
                    {/* Content Section */}
                    <div className="bg-white dark:bg-gray-800 overflow-hidden shadow-sm sm:rounded-lg">
                        <div className="p-6 text-gray-900 dark:text-gray-100">
                            <div className="flex justify-between items-start mb-6">
                                <div>
                                    <h3 className="text-2xl font-bold">{article.title}</h3>
                                    <p className="text-sm text-gray-500 mt-1">
                                        By {article.user?.name} | Category: {article.category?.name} | {new Date(article.updated_at).toLocaleString()}
                                    </p>
                                </div>
                                <div className="flex space-x-2">
                                    <PrimaryButton
                                        onClick={() => updateStatus('published')}
                                        className="bg-green-600 hover:bg-green-700"
                                    >
                                        Publish
                                    </PrimaryButton>
                                    <SecondaryButton onClick={() => updateStatus('approved')}>
                                        Approve
                                    </SecondaryButton>
                                    <DangerButton onClick={() => updateStatus('rejected')}>
                                        Reject
                                    </DangerButton>
                                </div>
                            </div>

                            {article.featured_image && (
                                <img src={`/storage/${article.featured_image}`} alt={article.title} className="w-full h-64 object-cover rounded-lg mb-6" />
                            )}

                            <div className="prose dark:prose-invert max-w-none mb-6">
                                <p className="font-semibold text-gray-600 dark:text-gray-400 mb-4">{article.excerpt}</p>
                                <div className="whitespace-pre-wrap">{article.content}</div>
                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </AuthenticatedLayout>
    );
}
