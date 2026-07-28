import * as React from "react";
import { Button, Text, TextInput, TouchableOpacity, View } from "react-native";
import { MaterialIcons } from "@expo/vector-icons";
import Card from "./ui/Card";
import SegmentedControl from "@react-native-segmented-control/segmented-control";
import { Transaction, Category, NewTransaction } from "../types";
import { useSQLiteContext } from "expo-sqlite";

export default function AddTransaction({
    insertTransaction,
    updateTransaction,
    editingTransaction,
    clearEditingTransaction,
}: {
    insertTransaction(transaction: NewTransaction): Promise<void>;
    updateTransaction(transaction: Transaction): Promise<void>;
    editingTransaction: Transaction | null;
    clearEditingTransaction(): void;
})  {
        const [isAddingTransaction, setIsAddingTransaction] = React.useState<boolean>(false);
        const [currentTab, setCurrentTab] = React.useState<number>(0);
        const [categories, setCategories] = React.useState<Category[]>([]);
        const [typeSelected, setTypeSelected] = React.useState<string>("");
        const [amount, setAmount] = React.useState<string>("");
        const [description, setDescription] = React.useState<string>("");
        const [category, setCategory] = React.useState<string>("Expense");
        const [categoryId, setCategoryId] = React.useState<number>(1);
        const db = useSQLiteContext();

        const isEditing = editingTransaction !== null;

        // When editingTransaction is set (user tapped a row), open the form pre-filled
        React.useEffect(() => {
            if (editingTransaction) {
                setIsAddingTransaction(true);
                setCurrentTab(editingTransaction.type === "Expense" ? 0 : 1);
                setAmount(String(editingTransaction.amount));
                setDescription(editingTransaction.description);
                setCategory(editingTransaction.type);
                setCategoryId(editingTransaction.category_id);
            }
        }, [editingTransaction]);

        React.useEffect(() => {
            getExpenseType(currentTab);
        }, [currentTab]);

        async function getExpenseType(currentTab: number) {
            setCategory(currentTab === 0 ? "Expense" : "Income");
            const type = currentTab === 0 ? "Expense" : "Income";

            const result = await db.getAllAsync<Category>(
                `SELECT * FROM Categories WHERE TYPE = ?;`,
                [type]
            );
            setCategories(result);

            // once categories load, resolve typeSelected label for the pre-filled category
            if (editingTransaction && type === editingTransaction.type) {
                const match = result.find((c) => c.id === editingTransaction.category_id);
                if (match) setTypeSelected(match.name);
            }
        }

        function resetForm() {
            setAmount("");
            setDescription("");
            setCategory("Expense");
            setCategoryId(1);
            setTypeSelected("");
            setCurrentTab(0);
            setIsAddingTransaction(false);
            clearEditingTransaction();
        }

        async function handleSave() {
            const payload = {
                amount: Number(amount),
                description,
                category_id: categoryId,
                date: isEditing ? editingTransaction!.date : new Date().getTime() / 1000,
                type: category as "Expense" | "Income",
            };

            if (isEditing) {
                await updateTransaction({ ...payload, id: editingTransaction!.id });
            } else {
                await insertTransaction(payload);
            }
            resetForm();
        }

        return (
            <View style={{ marginBottom: 15}}>
                {isAddingTransaction ? (
                    <View>
                        <Card>
                            <TextInput
                                placeholder="$Amount"
                                value={amount}
                                style={{ fontSize: 32, marginBottom: 15, fontWeight: "bold"}}
                                keyboardType="numeric"
                                onChangeText={(text) => {
                                    const numericValue = text.replace(/[^0-9.]/g, "");
                                    setAmount(numericValue);
                                }}
                            />
                            <TextInput
                                placeholder="Description"
                                value={description}
                                style={{ marginBottom: 15 }}
                                onChangeText={setDescription}
                            />
                            <Text style={{ marginBottom: 6 }}>Select a entry type</Text>
                            <SegmentedControl
                                values={["Expense", "Income"]}
                                style={{ marginBottom: 15 }}
                                selectedIndex={currentTab}
                                onChange={(event) => {
                                    setCurrentTab(event.nativeEvent.selectedSegmentIndex);
                                }}
                            />
                            {categories.map((cat) => (
                                <CategoryButton
                                    key={cat.name}
                                    id={cat.id}
                                    title={cat.name}
                                    isSelected={typeSelected === cat.name}
                                    setTypeSelected={setTypeSelected}
                                    setCategoryId={setCategoryId}
                                />
                            ))}
                        </Card>
                        <View 
                            style={{ flexDirection: "row", justifyContent: "space-around" }}
                        >
                            <Button
                                title="Cancel"
                                color="red"
                                onPress={resetForm}
                            />
                            <Button title={isEditing ? "Update" : "Save"} onPress={handleSave} />
                        </View>
                    </View>
                ): (
                    <AddButton setIsAddingTransaction={setIsAddingTransaction} />
                )}
            </View>
        );
}

function CategoryButton({
    id,
    title,
    isSelected,
    setTypeSelected,
    setCategoryId,
}: {
    id: number;
    title: string;
    isSelected: boolean;
    setTypeSelected: React.Dispatch<React.SetStateAction<string>>;
    setCategoryId: React.Dispatch<React.SetStateAction<number>>;
})  {
    return (
        <TouchableOpacity
            onPress={() => {
                setTypeSelected(title);
                setCategoryId(id);
            }}
            activeOpacity={0.6}
            style={{
                height: 40,
                flexDirection: "row",
                alignItems: "center",
                justifyContent: "center",
                backgroundColor: isSelected ? "#007BFF20" : "#00000020",
                borderRadius: 15,
                marginBottom: 6,
            }}
        >
            <Text 
                style={{
                    fontWeight: "700",
                    color: isSelected ? "#007BFF" : "#000000",
                    marginLeft: 5,
                }}
            >
                {title}
            </Text>
        </TouchableOpacity>
    );
}

function AddButton({
    setIsAddingTransaction,
}: {
    setIsAddingTransaction: React.Dispatch<React.SetStateAction<boolean>>;
})  {
    return (
        <TouchableOpacity
            onPress={() => setIsAddingTransaction(true)}
            activeOpacity={0.6}
            style={{
                height: 40,
                flexDirection: "row",
                alignItems: "center",
                justifyContent: "center",
                backgroundColor: "#007BFF20",
                borderRadius: 15,
            }}
        >
            <MaterialIcons name="add-circle-outline" size={24} color="#007BFF" />
            <Text style={{ fontWeight: "700", color: "#007BFF", marginLeft: 5}}>
                New Entry
            </Text>
        </TouchableOpacity>
    );
}