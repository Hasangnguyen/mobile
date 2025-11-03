import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
  StyleSheet,
} from "react-native";

// Định nghĩa kiểu dữ liệu
interface Student {
  id: number;
  name: string;
  age: number;
  grade: number;
}

export default function StudentManager() {
  const [students, setStudents] = useState<Student[]>([
    { id: 1, name: "Sang", age: 20, grade: 9 },
    { id: 2, name: "An", age: 18, grade: 7.5 },
    { id: 3, name: "Bình", age: 19, grade: 8.2 },
    { id: 4, name: "Hà", age: 17, grade: 6.5 },
    { id: 5, name: "Lan", age: 21, grade: 9.3 },
  ]);

  const [name, setName] = useState<string>("");
  const [age, setAge] = useState<string>("");
  const [grade, setGrade] = useState<string>("");
  const [search, setSearch] = useState<string>("");

  // Thêm học sinh
  const addStudent = (): void => {
    if (!name || !age || !grade) return;

    const newStudent: Student = {
      id: students.length + 1,
      name,
      age: parseInt(age),
      grade: parseFloat(grade),
    };

    setStudents([...students, newStudent]);
    setName("");
    setAge("");
    setGrade("");
  };

  //  Xóa học sinh
  const deleteStudent = (id: number): void => {
    setStudents(students.filter((s) => s.id !== id));
  };

  // 🔍 Lọc danh sách theo tên, tuổi hoặc điểm
  const filteredStudents = students.filter(
    (s) =>
      s.name.toLowerCase().includes(search.toLowerCase()) ||
      s.age.toString().includes(search) ||
      s.grade.toString().includes(search)
  );

  // Sắp xếp theo điểm giảm dần
  const sortByGrade = (): void => {
    const sorted = [...students].sort((a, b) => b.grade - a.grade);
    setStudents(sorted);
  };

  // Đếm số học sinh có điểm trên 8
  const countAbove8 = students.filter((s) => s.grade > 8).length;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Quản Lý Danh Sách Học Sinh</Text>

      <TextInput
        style={styles.input}
        placeholder="Tìm kiếm học sinh theo tên, tuổi hoặc điểm"
        value={search}
        onChangeText={setSearch}
      />
      <TextInput
        style={styles.input}
        placeholder="Nhập tên học sinh"
        value={name}
        onChangeText={setName}
      />
      <TextInput
        style={styles.input}
        placeholder="Nhập tuổi"
        keyboardType="numeric"
        value={age}
        onChangeText={setAge}
      />
      <TextInput
        style={styles.input}
        placeholder="Nhập điểm"
        keyboardType="numeric"
        value={grade}
        onChangeText={setGrade}
      />

      <TouchableOpacity style={styles.button} onPress={addStudent}>
        <Text style={styles.buttonText}>THÊM HỌC SINH</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.sortButton} onPress={sortByGrade}>
        <Text style={styles.sortText}>SẮP XẾP THEO ĐIỂM</Text>
      </TouchableOpacity>

      <Text style={styles.count}>
        Số học sinh có điểm trên 8: {countAbove8}
      </Text>

      <FlatList
        data={filteredStudents}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text>Tên: {item.name}</Text>
            <Text>Tuổi: {item.age}</Text>
            <Text>Điểm: {item.grade}</Text>
            <TouchableOpacity onPress={() => deleteStudent(item.id)}>
              <Text style={styles.delete}>Xóa</Text>
            </TouchableOpacity>
          </View>
        )}
      />
    </View>
  );
}

// 🎨 StyleSheet
const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    marginTop: 20,
  },
  title: {
    fontSize: 20,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 10,
  },
  input: {
    borderWidth: 1,
    borderColor: "#aaa",
    borderRadius: 5,
    padding: 10,
    marginVertical: 5,
  },
  button: {
    backgroundColor: "#007BFF",
    padding: 12,
    borderRadius: 5,
    alignItems: "center",
    marginVertical: 5,
  },
  buttonText: {
    color: "white",
    fontWeight: "bold",
  },
  sortButton: {
    backgroundColor: "#4CAF50",
    padding: 10,
    borderRadius: 5,
    alignItems: "center",
    marginVertical: 5,
  },
  sortText: {
    color: "white",
    fontWeight: "600",
  },
  count: {
    marginVertical: 10,
    fontWeight: "bold",
  },
  card: {
    borderWidth: 1,
    borderColor: "#ddd",
    padding: 10,
    borderRadius: 5,
    marginVertical: 5,
  },
  delete: {
    color: "red",
    marginTop: 5,
  },
});
