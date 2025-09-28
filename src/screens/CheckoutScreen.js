import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  Image,
  ScrollView,
} from 'react-native';
import { ArrowLeft, MapPin, Truck } from 'lucide-react-native';
import CustomButton from '../components/CustomButton';

const CheckoutScreen = ({ navigation, route }) => {
  const { orderList = [] } = route.params || {};

  const subtotal = orderList.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0,
  );

  const deliveryFee = 0;
  const discount = 0;
  const total = subtotal + deliveryFee - discount;

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <View style={styles.iconWrapper}>
            <ArrowLeft size={22} color="#1F2029" />
          </View>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Checkout</Text>
        <View style={{ width: 38 }} />
      </View>

      <ScrollView contentContainerStyle={{ paddingBottom: 100 }}>
        <Text style={styles.sectionTitle}>Shipping Address</Text>
        <View style={styles.shippingCard}>
          <View style={{ flexDirection: 'row' }}>
            <MapPin size={22} color="#797979" />

            <View style={styles.shippingDetails}>
              <Text style={styles.shippingTitle}>Home Address</Text>
              <Text style={styles.shippingText}>1901 Thornridge Cir.</Text>
              <Text style={styles.shippingText}>Shiloh, Hawaii 81063</Text>
            </View>

            <TouchableOpacity onPress={() => console.log('Change Address')}>
              <Text style={styles.changeText}>Change</Text>
            </TouchableOpacity>
          </View>
        </View>

        <Text style={styles.sectionTitle}>Shipping Type</Text>
        <View style={styles.shippingCard}>
          <View style={{ flexDirection: 'row' }}>
            <Truck size={22} color="#797979" />
            <View style={styles.shippingDetails}>
              <Text style={styles.shippingTitle}>Standard Delivery</Text>
              <Text style={styles.shippingText}>3-5 Business Days</Text>
            </View>
            <TouchableOpacity onPress={() => console.log('Change Address')}>
              <Text style={styles.changeText}>Change</Text>
            </TouchableOpacity>
          </View>
        </View>

        <Text style={styles.sectionTitle}>Order Summary</Text>
        <FlatList
          data={orderList}
          scrollEnabled={false}
          renderItem={({ item }) => (
            <View style={styles.cartItem}>
              <Image source={{ uri: item.image }} style={styles.productImage} />
              <View style={styles.itemDetails}>
                <Text style={styles.title}>{item.title}</Text>
                <Text style={styles.price}>${item.price.toFixed(2)}</Text>
                <Text style={styles.quantity}>Qty: {item.quantity}</Text>
              </View>
            </View>
          )}
          keyExtractor={item => item.id.toString()}
        />
      </ScrollView>

      <View style={styles.summaryContainer}>
        <View style={styles.row}>
          <Text style={styles.label}>Sub-Total:</Text>
          <Text style={styles.value}>${subtotal.toFixed(2)}</Text>
        </View>
        <View style={styles.row}>
          <Text style={styles.label}>Delivery Fee:</Text>
          <Text style={styles.value}>${deliveryFee.toFixed(2)}</Text>
        </View>
        <View style={styles.row}>
          <Text style={styles.label}>Discount:</Text>
          <Text style={styles.value}>-${discount.toFixed(2)}</Text>
        </View>
        <View style={styles.row}>
          <Text style={styles.totalLabel}>Total:</Text>
          <Text style={styles.totalValue}>${total.toFixed(2)}</Text>
        </View>
        <CustomButton title={'Continue to Payment'} />
      </View>
    </View>
  );
};

export default CheckoutScreen;

const styles = StyleSheet.create({
  summaryContainer: {
    padding: 20,
    backgroundColor: '#fff',
    borderTopRightRadius: 25,
    borderTopLeftRadius: 25,
    elevation: 10,
  },
  container: {
    flex: 1,
    backgroundColor: '#fff9f4',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    padding: 20,
    alignItems: 'center',
  },
  iconWrapper: {
    width: 38,
    height: 38,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#adadadff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerTitle: {
    fontSize: 18,
    fontFamily: 'Lora-Bold',
    color: '#1F2029',
  },
  sectionTitle: {
    fontSize: 16,
    fontFamily: 'Lora-Bold',
    color: '#1F2029',
    marginHorizontal: 20,
    marginTop: 10,
    marginBottom: 6,
  },
  cartItem: {
    flexDirection: 'row',
    backgroundColor: '#ffffff',
    marginHorizontal: 20,
    borderRadius: 12,
    padding: 12,
    marginBottom: 10,
    elevation: 2,
  },
  productImage: {
    width: 70,
    height: 90,
    borderRadius: 10,
    resizeMode: 'contain',
  },
  itemDetails: {
    marginLeft: 12,
    justifyContent: 'space-between',
    flex: 1,
  },
  title: {
    fontSize: 14,
    fontFamily: 'Lora-SemiBold',
    color: '#1F2029',
  },
  price: {
    fontSize: 13,
    fontFamily: 'Lora-Regular',
    color: '#704F38',
  },
  quantity: {
    fontSize: 12,
    fontFamily: 'Lora-Regular',
    color: '#797979',
  },
  shippingText: {
    fontFamily: 'Lora-Regular',
    fontSize: 14,
    color: '#1F2029',
    marginLeft: 7,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginVertical: 6,
  },
  label: {
    fontFamily: 'Lora-Regular',
    color: '#797979',
  },
  value: {
    fontFamily: 'Lora-Regular',
    color: '#1F2029',
  },
  totalLabel: {
    fontFamily: 'Lora-Bold',
    fontSize: 16,
  },
  totalValue: {
    fontFamily: 'Lora-Bold',
    fontSize: 16,
    color: '#704F38',
  },
  shippingCard: {
    // flexDirection: 'row',
    // alignItems: 'center',
    padding: 14,
    marginHorizontal: 20,
    marginBottom: 10,
    backgroundColor: '#fff',
    borderRadius: 16,
    elevation: 3,
  },
  icon: {
    width: 26,
    height: 26,
    resizeMode: 'contain',
    marginRight: 12,
  },
  shippingDetails: {
    flex: 1,
    flexDirection: 'column',
  },
  shippingTitle: {
    fontFamily: 'Lora-Bold',
    fontSize: 14,
    color: '#1F2029',
    marginBottom: 4,
    marginLeft: 7,
  },
  changeText: {
    fontSize: 12,
    color: '#704F38',
    fontFamily: 'Lora-Regular',
    textDecorationLine: 'underline',
  },
});
