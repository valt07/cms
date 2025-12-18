import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, useForm } from '@inertiajs/react';
import InputError from '@/Components/InputError';
import InputLabel from '@/Components/InputLabel';
import PrimaryButton from '@/Components/PrimaryButton';
import TextInput from '@/Components/TextInput';
import { useRef } from 'react';

export default function Create({ auth, categories, tags }) {
    const statusRef = useRef('draft');

    const { data, setData, post, processing, errors, transform } = useForm({
        title: '',
        category_id: '',
        content: '',
        excerpt: '',
        tags: [],
        featured_image: null,
        status: 'draft',
    });

    transform((data) => ({
        ...data,
        status: statusRef.current,
    }));

    const submit = (e) => {
        e.preventDefault();
        post(route('articles.store'));
    };

    const handleTagChange = (e) => {
        const tagId = parseInt(e.target.value);
        if (e.target.checked) {
            setData('tags', [...data.tags, tagId]);
        } else {
            setData('tags', data.tags.filter(id => id !== tagId));
        }
    };

    return (
        <AuthenticatedLayout
            user={auth.user}
            header={<h2 className="font-semibold text-xl text-gray-800 dark:text-gray-200 leading-tight">Create Article</h2>}
        >
            <Head title="Create Article" />

            <div className="py-12">
                <div className="max-w-7xl mx-auto sm:px-6 lg:px-8">
                    <div className="bg-white dark:bg-gray-800 overflow-hidden shadow-sm sm:rounded-lg">
                        <div className="p-6 text-gray-900 dark:text-gray-100">

                            <form onSubmit={submit} className="space-y-6" encType="multipart/form-data">
                                <div>
                                    <InputLabel htmlFor="title" value="Title" />
                                    <TextInput
                                        id="title"
                                        className="mt-1 block w-full"
                                        value={data.title}
                                        onChange={(e) => setData('title', e.target.value)}
                                        required
                                        isFocused
                                        autoComplete="title"
                                    />
                                    <InputError className="mt-2" message={errors.title} />
                                </div>

                                <div>
                                    <InputLabel htmlFor="category_id" value="Category" />
                                    <select
                                        id="category_id"
                                        className="mt-1 block w-full border-gray-300 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-300 focus:border-indigo-500 dark:focus:border-indigo-600 focus:ring-indigo-500 dark:focus:ring-indigo-600 rounded-md shadow-sm"
                                        value={data.category_id}
                                        onChange={(e) => setData('category_id', e.target.value)}
                                        required
                                    >
                                        <option value="">Select Category</option>
                                        {categories.map((category) => (
                                            <option key={category.id} value={category.id}>{category.name}</option>
                                        ))}
                                    </select>
                                    <InputError className="mt-2" message={errors.category_id} />
                                </div>

                                <div>
                                    <InputLabel htmlFor="featured_image" value="Featured Image" />
                                    <input
                                        id="featured_image"
                                        type="file"
                                        className="mt-1 block w-full text-sm text-gray-500
                                            file:mr-4 file:py-2 file:px-4
                                            file:rounded-full file:border-0
                                            file:text-sm file:font-semibold
                                            file:bg-indigo-50 file:text-indigo-700
                                            hover:file:bg-indigo-100"
                                        onChange={(e) => setData('featured_image', e.target.files[0])}
                                    />
                                    <InputError className="mt-2" message={errors.featured_image} />
                                </div>

                                <div>
                                    <InputLabel htmlFor="excerpt" value="Excerpt" />
                                    <textarea
                                        id="excerpt"
                                        className="mt-1 block w-full border-gray-300 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-300 focus:border-indigo-500 dark:focus:border-indigo-600 focus:ring-indigo-500 dark:focus:ring-indigo-600 rounded-md shadow-sm"
                                        rows="3"
                                        value={data.excerpt}
                                        onChange={(e) => setData('excerpt', e.target.value)}
                                    ></textarea>
                                    <InputError className="mt-2" message={errors.excerpt} />
                                </div>

                                <div>
                                    <InputLabel htmlFor="content" value="Content" />
                                    <textarea
                                        id="content"
                                        className="mt-1 block w-full border-gray-300 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-300 focus:border-indigo-500 dark:focus:border-indigo-600 focus:ring-indigo-500 dark:focus:ring-indigo-600 rounded-md shadow-sm"
                                        rows="10"
                                        value={data.content}
                                        onChange={(e) => setData('content', e.target.value)}
                                        required
                                    ></textarea>
                                    <InputError className="mt-2" message={errors.content} />
                                </div>

                                <div>
                                    <InputLabel value="Tags" />
                                    <div className="mt-2 flex flex-wrap gap-4">
                                        {tags.map((tag) => (
                                            <label key={tag.id} className="inline-flex items-center">
                                                <input
                                                    type="checkbox"
                                                    value={tag.id}
                                                    className="rounded border-gray-300 dark:border-gray-700 text-indigo-600 shadow-sm focus:ring-indigo-500"
                                                    onChange={handleTagChange}
                                                    checked={data.tags.includes(tag.id)}
                                                />
                                                <span className="ml-2 text-gray-700 dark:text-gray-300">{tag.name}</span>
                                            </label>
                                        ))}
                                    </div>
                                    <InputError className="mt-2" message={errors.tags} />
                                </div>

                                <div className="flex items-center gap-4">
                                    <PrimaryButton
                                        type="submit"
                                        disabled={processing}
                                        onClick={() => statusRef.current = 'draft'}
                                        className="bg-gray-600 hover:bg-gray-700"
                                    >
                                        Save Draft
                                    </PrimaryButton>

                                    <PrimaryButton
                                        type="submit"
                                        disabled={processing}
                                        onClick={() => statusRef.current = 'submitted'}
                                    >
                                        Submit for Review
                                    </PrimaryButton>
                                </div>
                            </form>

                        </div>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
