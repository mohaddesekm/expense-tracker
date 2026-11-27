import { useTranslation } from 'react-i18next';
import type { Category, CategoryType, CategoryIconName } from '../../types';
import { categoryIcons } from './categoryIcons';
import React, { useEffect, useRef, useState } from 'react';

type CategoryFormProps = {
    onAdd: (category: Omit<Category, 'id'>) => void;
    onCancel: () => void;
    isOpen: boolean;
};

const iconNames = Object.keys(categoryIcons) as CategoryIconName[];

export default function CategoryForm({
    onAdd,
    onCancel,
    isOpen,
}: CategoryFormProps) {
    const { t } = useTranslation();

    const [name, setName] = useState('');
    const [type, setType] = useState<CategoryType>('expense');
    const [icon, setIcon] = useState<CategoryIconName>('Utensils');

    const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();

        const trimmedName = name.trim();

        if (!trimmedName) return;

        onAdd({
            name: trimmedName,
            type,
            icon,
        });

        setName('');
        setType('expense');
        setIcon('Utensils');
    };

    const inputClasses =
        'mt-2 w-full rounded-xl border border-slate-300 bg-white p-3 text-slate-900 outline-none transition-all focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100';

    const labelClasses =
        'text-sm font-medium text-slate-700 dark:text-slate-300';

    const handleCancel = () => {
        setName('');
        setType('expense');
        setIcon('Utensils');
        onCancel();
    };

    const resetForm = () => {
        setName('');
        setType('expense');
        setIcon('Utensils');
    };

    useEffect(() => {
        if (!isOpen) {
            resetForm();
        }
    }, [isOpen]);

    const nameInputRef = useRef<HTMLInputElement>(null);

    useEffect(() => {
        if (isOpen) {
            const timeoutId = setTimeout(() => {
                nameInputRef.current?.focus();
            }, 300);

            return () => clearTimeout(timeoutId);
        } else {
            resetForm();
        }
    }, [isOpen]);

    return (
        <form onSubmit={handleSubmit} className="space-y-5">
            {/* Category Name */}
            <div>
                <label className={labelClasses}>
                    {t('categoriesPage.categoryName')}
                </label>
                <input
                    type="text"
                    value={name}
                    onChange={(event) => setName(event.target.value)}
                    placeholder={t('categoriesPage.categoryName')}
                    className={inputClasses}
                    required
                    ref={nameInputRef}
                />
            </div>

            {/* Category Type */}
            <div>
                <label className={labelClasses}>
                    {t('categoriesPage.all')}
                </label>

                <div className="mt-2 grid grid-cols-2 gap-3">
                    <button
                        type="button"
                        onClick={() => setType('expense')}
                        className={`rounded-xl border px-4 py-3 font-medium transition-all duration-200 ${
                            type === 'expense'
                                ? 'border-rose-500 bg-rose-50 text-rose-600 dark:border-rose-500 dark:bg-rose-950/40 dark:text-rose-400'
                                : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700'
                        }`}
                    >
                        {t('categoriesPage.expense')}
                    </button>

                    <button
                        type="button"
                        onClick={() => setType('income')}
                        className={`rounded-xl border px-4 py-3 font-medium transition-all duration-200 ${
                            type === 'income'
                                ? 'border-emerald-500 bg-emerald-50 text-emerald-600 dark:border-emerald-500 dark:bg-emerald-950/40 dark:text-emerald-400'
                                : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700'
                        }`}
                    >
                        {t('categoriesPage.income')}
                    </button>
                </div>
            </div>

            {/* Category Icon */}
            <div>
                <label className={labelClasses}>
                    {t('categoriesPage.selectIcon')}
                </label>

                <div className="grid grid-cols-5 gap-3 mt-3">
                    {iconNames.map((iconName) => {
                        const Icon = categoryIcons[iconName];
                        const isSelected = icon === iconName;

                        return (
                            <button
                                key={iconName}
                                type="button"
                                onClick={() => setIcon(iconName)}
                                aria-pressed={isSelected}
                                className={`flex aspect-square items-center justify-center rounded-xl border transition-all duration-200 ${
                                    isSelected
                                        ? 'border-blue-500 bg-blue-50 text-blue-600 ring-2 ring-blue-500/20 dark:border-blue-400 dark:bg-blue-950/50 dark:text-blue-400'
                                        : 'border-slate-200 bg-white text-slate-500 hover:border-blue-300 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-400 dark:hover:border-blue-500'
                                }`}
                            >
                                <Icon size={22} />
                            </button>
                        );
                    })}
                </div>
            </div>

            {/* Actions */}
            <div className="flex justify-end gap-3 border-t border-slate-200 pt-5 dark:border-slate-700">
                <button
                    type="button"
                    onClick={handleCancel}
                    className="rounded-xl border border-slate-200 px-5 py-2.5 font-medium text-slate-600 transition-colors duration-300 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800 cursor-pointer"
                >
                    {t('categoriesPage.cancel')}
                </button>

                <button
                    type="submit"
                    disabled={!name.trim()}
                    className="rounded-xl bg-blue-600 px-5 py-2.5 font-semibold text-white transition-colors duration-300 hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50 cursor-pointer"
                >
                    {t('categoriesPage.save')}
                </button>
            </div>
        </form>
    );
}
