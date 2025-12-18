import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, useForm, router } from '@inertiajs/react';
import PrimaryButton from '@/Components/PrimaryButton';
import SecondaryButton from '@/Components/SecondaryButton';
import DangerButton from '@/Components/DangerButton';
import InputLabel from '@/Components/InputLabel';
import TextInput from '@/Components/TextInput';
import InputError from '@/Components/InputError';

export default function Review({ auth, article, comments }) {
    const { data, setData, post, processing, errors, reset } = useForm({
        comment: '',
    });

    const submitComment = (e) => {
        e.preventDefault();
        post(route('editorial.comments.store', article.id), {
            onSuccess: () => reset(),
        });
    };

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

                    {/* Comments Section */}
                    <div className="bg-white dark:bg-gray-800 overflow-hidden shadow-sm sm:rounded-lg">
                        <div className="p-6 text-gray-900 dark:text-gray-100">
                            <h3 className="text-lg font-medium mb-4">Editorial Logic & Comments</h3>

                            <form onSubmit={submitComment} className="mb-6">
                                <div>
                                    <InputLabel htmlFor="comment" value="Add Comment" />
                                    <textarea
                                        id="comment"
                                        className="mt-1 block w-full border-gray-300 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-300 focus:border-indigo-500 dark:focus:border-indigo-600 focus:ring-indigo-500 dark:focus:ring-indigo-600 rounded-md shadow-sm"
                                        rows="3"
                                        value={data.comment}
                                        onChange={(e) => setData('comment', e.target.value)}
                                        required
                                    ></textarea>
                                    <InputError className="mt-2" message={errors.comment} />
                                </div>
                                <div className="mt-2 text-right">
                                    <PrimaryButton disabled={processing}>Post Comment</PrimaryButton>
                                </div>
                            </form>

                            <div className="space-y-4">
                                {comments.map((comment) => (
                                    <div key={comment.id} className="bg-gray-50 dark:bg-gray-700 p-4 rounded-lg">
                                        <div className="flex justify-between items-start">
                                            <span className="font-semibold text-gray-800 dark:text-gray-200">{comment.user?.name}</span>
                                            <span className="text-xs text-gray-500 dark:text-gray-400">{new Date(comment.created_at).toLocaleString()}</span>
                                        </div>
                                        <p className="mt-2 text-gray-700 dark:text-gray-300">{comment.comment}</p>
                                    </div>
                                ))}
                                {comments.length === 0 && (
                                    <p className="text-gray-500 dark:text-gray-400 text-center">No comments yet.</p>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
