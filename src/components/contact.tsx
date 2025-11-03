import React, { useState } from "react";
import {
    View,
    Text,
    TextInput,
    TouchableOpacity,
    FlatList,
    StyleSheet,
    Alert,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";

interface Contact {
    id: number;
    name: string;
    phone: string;
}

export default function ContactApp() {
    const [contacts, setContacts] = useState<Contact[]>([]);
    const [name, setName] = useState("");
    const [phone, setPhone] = useState("");
    const [search, setSearch] = useState("");
    const [editId, setEditId] = useState<number | null>(null);

    // ⚙️ Kiểm tra hợp lệ trước khi thêm/sửa
    const validateInput = () => {
        const nameRegex =
            /^[A-Za-zÀ-ỹ\s]+$/; // cho phép chữ có dấu và khoảng trắng
        const phoneRegex = /^[0-9]{9,11}$/; // chỉ cho phép 9–11 chữ số

        if (!name.trim() || !phone.trim()) {
            Alert.alert("Lỗi", "Vui lòng nhập đầy đủ tên và số điện thoại.");
            return false;
        }

        if (!nameRegex.test(name.trim())) {
            Alert.alert("Lỗi", "Tên chỉ được chứa chữ cái và khoảng trắng.");
            return false;
        }

        if (!phoneRegex.test(phone.trim())) {
            Alert.alert("Lỗi", "Số điện thoại phải gồm 9–11 chữ số.");
            return false;
        }

        return true;
    };

    // ➕ Thêm hoặc chỉnh sửa liên hệ
    const handleAddOrEdit = () => {
        if (!validateInput()) return;

        if (editId !== null) {
            // Sửa
            setContacts((prev) =>
                prev.map((c) =>
                    c.id === editId ? { ...c, name: name.trim(), phone: phone.trim() } : c
                )
            );
            setEditId(null);
        } else {
            // Thêm mới
            const newContact: Contact = {
                id: Date.now(),
                name: name.trim(),
                phone: phone.trim(),
            };
            setContacts((prev) => [...prev, newContact]);
        }

        setName("");
        setPhone("");
    };

    const handleDelete = (id: number) => {
        setContacts((prev) => prev.filter((c) => c.id !== id));
    };

    const handleEdit = (contact: Contact) => {
        setName(contact.name);
        setPhone(contact.phone);
        setEditId(contact.id);
    };

    const filteredContacts = contacts.filter((c) =>
        c.name.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <View style={styles.container}>
            <Text style={styles.header}>DANH BẠ</Text>

            <TextInput
                style={styles.input}
                placeholder=" Nhập tên"
                value={name}
                onChangeText={setName}
            />
            <TextInput
                style={styles.input}
                placeholder="Nhập số điện thoại"
                value={phone}
                onChangeText={setPhone}
                keyboardType="phone-pad"
            />

            <TouchableOpacity style={styles.button} onPress={handleAddOrEdit}>
                <Text style={styles.buttonText}>
                    {editId !== null ? "LƯU" : "THÊM"}
                </Text>
            </TouchableOpacity>

            <TextInput
                style={styles.search}
                placeholder="Tìm kiếm..."
                value={search}
                onChangeText={setSearch}
            />

            <FlatList
                data={filteredContacts}
                keyExtractor={(item) => item.id.toString()}
                renderItem={({ item }) => (
                    <View style={styles.contactItem}>
                        <Ionicons name="chatbubble-outline" size={22} color="#777" />
                        <View style={styles.contactInfo}>
                            <Text style={styles.contactName}>{item.name}</Text>
                            <Text>{item.phone}</Text>
                        </View>
                        <TouchableOpacity onPress={() => handleEdit(item)}>
                            <Ionicons name="pencil" size={20} color="orange" />
                        </TouchableOpacity>
                        <TouchableOpacity onPress={() => handleDelete(item.id)}>
                            <Ionicons name="trash" size={20} color="steelblue" />
                        </TouchableOpacity>
                    </View>
                )}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#fff0f5",
        paddingHorizontal: 20,
        paddingTop: 40,
        width: "100%",
    },
    header: {
        fontSize: 28,
        fontWeight: "bold",
        color: "#e91e63",
        textAlign: "center",
        marginBottom: 25,
    },
    input: {
        backgroundColor: "#ffe4e1",
        borderRadius: 12,
        paddingVertical: 14,
        paddingHorizontal: 16,
        marginBottom: 10,
        fontSize: 18,
        width: "100%",
    },
    button: {
        backgroundColor: "#e91e63",
        paddingVertical: 14,
        borderRadius: 25,
        alignItems: "center",
        marginBottom: 15,
        width: "100%",
    },
    buttonText: {
        color: "#fff",
        fontSize: 18,
        fontWeight: "bold",
    },
    search: {
        backgroundColor: "#ffe4e1",
        borderRadius: 12,
        paddingVertical: 12,
        paddingHorizontal: 16,
        fontSize: 18,
        marginBottom: 15,
        width: "100%",
    },
    contactItem: {
        flexDirection: "row",
        alignItems: "center",
        backgroundColor: "#ffe4f0",
        borderRadius: 15,
        padding: 14,
        marginBottom: 10,
        elevation: 2,
        width: "100%",
    },
    contactInfo: {
        flex: 1,
        marginLeft: 10,
    },
    contactName: {
        fontWeight: "bold",
        color: "#d81b60",
        fontSize: 17,
        marginBottom: 3,
    },
});
