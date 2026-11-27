import { useCategories } from '../features/categories/useCategories';
import CategoryForm from '../features/categories/CategoryForm';
import { useTranslation } from 'react-i18next';
import { useState } from 'react';

type CategoriesPageProps = {
    isCollapsed: boolean;
};

export default function CategoriesPage({ isCollapsed }: CategoriesPageProps) {
    const { addCategory } = useCategories();
    const { t } = useTranslation();
    const [isFormOpen, setIsFormOpen] = useState(false);

    return (
        <main
            className={`min-h-screen bg-slate-50 p-6 ${isCollapsed ? 'ps-12' : ''} text-slate-900 transition-colors duration-300 dark:bg-slate-950 dark:text-slate-100`}
        >
            <div className="mx-auto max-w-7xl">
                <header>
                    <button
                        onClick={() => setIsFormOpen(true)}
                        className="rounded-xl bg-blue-600 px-4 py-2 text-white hover:bg-blue-700 transition duration-300 cursor-pointer"
                    >
                        + {t('categoriesPage.addCategory')}
                    </button>
                </header>

                {/* Category Modal */}
                <div
                    className={`fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm transition-all duration-300
                    ${isFormOpen ? 'visible opacity-100' : 'invisible opacity-0'}`}
                    onMouseDown={(event) => {
                        if (event.target === event.currentTarget) {
                            setIsFormOpen(false);
                        }
                    }}
                >
                    <div
                        className={`w-full max-w-lg overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl transition-all duration-300 dark:border-slate-700 dark:bg-slate-900
                            ${
                                isFormOpen
                                    ? 'translate-y-0 scale-100'
                                    : 'translate-y-4 scale-95'
                            }`}
                    >
                        {/* Modal Header */}
                        <div className="flex items-center justify-between border-b border-slate-200 px-6 py-5 dark:border-slate-700">
                            <h2
                                id="category-modal-title"
                                className="text-lg font-bold text-slate-900 dark:text-white"
                            >
                                {t('categoriesPage.addCategory')}
                            </h2>

                            <button
                                type="button"
                                aria-label="Close modal"
                                className="flex h-8 w-8 items-center justify-center rounded-lg text-xl text-slate-500 hover:bg-slate-200 transition-all duration-300 hover:text-slate-900 dark:text-shadow-slate-400 dark:hover:bg-slate-800 dark:text-white dark:hover:text-slate-400 cursor-pointer"
                                onClick={() => {
                                    setIsFormOpen(false);
                                }}
                            >
                                ×
                            </button>
                        </div>

                        {/* Modal Body */}
                        <div className="p-6">
                            <CategoryForm
                                onAdd={(category) => {
                                    addCategory(category);
                                    setIsFormOpen(false);
                                }}
                                onCancel={() => setIsFormOpen(false)}
                                isOpen={isFormOpen}
                            />
                        </div>
                    </div>
                </div>
            </div>
        </main>
    );
}
