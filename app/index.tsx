import React from 'react';
import { View, StyleSheet, StatusBar } from 'react-native';
import Layout from '../src/components/Layout';
import StudentManager from '../src/components/students';
import ContactApp from '../src/components/contact';
export default function Index() {
  return (
    <View style={styles.container}>
      {/* <Layout /> */}
      {/* <StudentManager /> */}
      <ContactApp />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    justifyContent: 'center',
    alignItems: 'center',
  },
});
