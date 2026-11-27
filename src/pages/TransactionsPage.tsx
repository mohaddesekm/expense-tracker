import type { Transaction } from '../types';
import { useTranslation } from 'react-i18next';
import { useCategories } from '../features/categories/useCategories';
import TransactionList from '../features/transactions/TransactionList';

type TransactionsPageProps = {
    isCollapsed: boolean;
    transactionList: Transaction[];
    onDelete: (id: string) => void;
    onEdit: (transaction: Transaction) => void;
};

export default function TransactionsPage({
    isCollapsed,
    transactionList,
    onDelete,
    onEdit,
}: TransactionsPageProps) {
    const { t } = useTranslation();
    const { categories } = useCategories();

    const sortTransactions = [...transactionList].sort(
        (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime(),
    );

    return (
        <main
            className={`min-h-screen bg-slate-50 p-6 ${isCollapsed ? 'ps-12' : ''} text-slate-900 transition-colors duration-300 dark:bg-slate-950 dark:text-slate-100`}
        >
            <div className="mx-auto max-w-7xl">
                <header className="mb-8">
                    <h1 className="text-3xl font-bold">
                        {t('transactionsPage.title')}
                    </h1>
                    <p className="mt-2 text-slate-600 dark:text-slate-400">
                        {t('transactionsPage.description')}
                    </p>
                </header>

                <TransactionList
                    transactions={sortTransactions}
                    categories={categories}
                    onDelete={onDelete}
                    onEdit={onEdit}
                    showTitle={false}
                />
            </div>
        </main>
    );
}
