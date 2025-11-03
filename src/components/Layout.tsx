import React from 'react';
import { StyleSheet, Text, View, Image, ScrollView, TouchableOpacity, Alert } from 'react-native';

interface Product {
  name: string;
  price: string;
  image: any;
}

const products: Product[] = [
  { name: 'Cà phê sữa đá', price: '35.000₫', image: require('../../assets/images/Eren-Sneakers-Be-ke-nau-den.jpg') },
  { name: 'Trà đào cam', price: '45.000₫', image: require('../../assets/images/Eren-Sneakers-Be-ke-nau-den.jpg') },
  { name: 'Sinh tố bơ', price: '50.000₫', image: require('../../assets/images/Eren-Sneakers-Be-ke-nau-den.jpg') },
  { name: 'Nước ép cam', price: '40.000₫', image: require('../../assets/images/Eren-Sneakers-Be-ke-nau-den.jpg') },
  { name: 'Trà sữa trân', price: '55.000₫', image: require('../../assets/images/Eren-Sneakers-Be-ke-nau-den.jpg') },
  { name: 'Cà phê đen', price: '30.000₫', image: require('../../assets/images/Eren-Sneakers-Be-ke-nau-den.jpg') },
  { name: 'Soda chanh', price: '38.000₫', image: require('../../assets/images/Eren-Sneakers-Be-ke-nau-den.jpg') },
  { name: 'Cacao đá', price: '45.000₫', image: require('../../assets/images/Eren-Sneakers-Be-ke-nau-den.jpg') },
  { name: 'Trà xanh', price: '48.000₫', image: require('../../assets/images/Eren-Sneakers-Be-ke-nau-den.jpg') },
];

const Layout: React.FC = () => {
  const handleBuyNow = (productName: string) => {
    Alert.alert('🛒 Mua ngay', `Bạn đã chọn mua: ${productName}`);
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      {products.map((item, index) => (
        <View key={index} style={styles.box}>
          <Image source={item.image} style={styles.image} />
          <Text style={styles.name}>{item.name}</Text>
          <Text style={styles.price}>{item.price}</Text>

          <TouchableOpacity
            style={styles.button}
            onPress={() => handleBuyNow(item.name)}
            activeOpacity={0.8}
          >
            <Text style={styles.buttonText}>Mua ngay</Text>
          </TouchableOpacity>
        </View>
      ))}
    </ScrollView>
  );
};

export default Layout;

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    backgroundColor: '#fff',
    padding: 10,
  },
  box: {
    width: '30%',
    margin: '1.5%',
    backgroundColor: '#f9f9f9',
    borderRadius: 10,
    alignItems: 'center',
    padding: 8,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 4,
    elevation: 3,
  },
  image: {
    width: '100%',
    height: 100,
    borderRadius: 8,
    resizeMode: 'cover',
  },
  name: {
    marginTop: 6,
    fontSize: 13,
    fontWeight: '600',
    color: '#333',
    textAlign: 'center',
  },
  price: {
    fontSize: 12,
    color: '#666',
    marginBottom: 6,
  },
  button: {
    backgroundColor: '#007AFF',
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 6,
    marginTop: 4,
  },
  buttonText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: '600',
  },
});
