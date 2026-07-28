import { Category, Transaction } from "../types";
import { TouchableOpacity, View, Text } from "react-native";
import TransactionListItem from "./TransactionListItem";

export default function TransactionList({
    transactions,
    categories,
    deleteTransaction,
    onEditTransaction,
}: {
    categories: Category[];
    transactions: Transaction[];
    deleteTransaction: (id: number) => Promise<void>;
    onEditTransaction: (transaction: Transaction) => void;
}) {
    return (
        <View style={{ gap: 15 }}>  
            {transactions.map((transaction) => {
                const categoryForCurrentItem = categories.find(
                    (category) => category.id === transaction.category_id
                )
                
                return (
                    <TouchableOpacity
                        key={transaction.id}
                        activeOpacity={.7}
                        onPress={() => onEditTransaction(transaction)}
                        onLongPress={() => deleteTransaction(transaction.id)}
                    >
                        <TransactionListItem transaction={transaction} categoryInfo={categoryForCurrentItem} />
                    </TouchableOpacity>
                )
            })}
        </View>
    )
}