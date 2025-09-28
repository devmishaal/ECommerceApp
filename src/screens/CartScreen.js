import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  FlatList,
  TouchableOpacity,
  TextInput,
} from 'react-native';
import { Swipeable } from 'react-native-gesture-handler';
import { ArrowLeft, Trash2 } from 'lucide-react-native';
import { useCart } from '../context/CartContext';
import CustomButton from '../components/CustomButton';

const CartScreen = ({ navigation }) => {
  const { cart, updateQuantity, removeFromCart } = useCart();
  const [promo, setPromo] = useState('');

  const increment = id => updateQuantity(id, 'inc');
  const decrement = id => updateQuantity(id, 'dec');
  const deleteItem = id => removeFromCart(id);

  const renderRightActions = id => (
    <TouchableOpacity
      style={styles.deleteButton}
      onPress={() => deleteItem(id)}
    >
      <Trash2 color="white" size={20} />
    </TouchableOpacity>
  );

  const subtotal = cart.reduce(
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
        <Text style={styles.headerTitle}>My Cart</Text>
        <View style={{ width: 38 }} />
      </View>

      <FlatList
        data={cart}
        keyExtractor={item => item.id.toString()}
        contentContainerStyle={{ paddingBottom: 20 }}
        renderItem={({ item }) => (
          <Swipeable renderRightActions={() => renderRightActions(item.id)}>
            <View style={styles.cartCard}>
              <TouchableOpacity
                onPress={() => {
                  navigation.navigate('ProductDetailScreen', {
                    productId: item.id,
                  });
                }}
              >
                <Image
                  source={{ uri: item.image }}
                  style={styles.productImage}
                  resizeMode="contain"
                />
              </TouchableOpacity>
              <View style={styles.details}>
                <Text style={styles.title}>{item.title}</Text>
                <Text style={styles.price}>${item.price.toFixed(2)}</Text>
              </View>
              <View style={styles.quantityContainer}>
                <TouchableOpacity
                  style={styles.qtyButton}
                  onPress={() => decrement(item.id)}
                >
                  <Text style={styles.qtyText}>-</Text>
                </TouchableOpacity>
                <Text style={styles.qtyNumber}>{item.quantity}</Text>
                <TouchableOpacity
                  style={styles.qtyButton}
                  onPress={() => increment(item.id)}
                >
                  <Text style={styles.qtyText}>+</Text>
                </TouchableOpacity>
              </View>
            </View>
          </Swipeable>
        )}
      />

      <View style={styles.summaryContainer}>
        <View style={styles.promoRow}>
          <TextInput
            style={styles.promoInput}
            placeholder="Promo Code"
            placeholderTextColor={'#797979'}
            value={promo}
            onChangeText={setPromo}
          />
          <TouchableOpacity style={styles.applyButton}>
            <Text style={styles.applyText}>Apply</Text>
          </TouchableOpacity>
        </View>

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
        <CustomButton
          title={'Proceed to Checkout'}
          onPress={() =>
            navigation.navigate('CheckoutScreen', { orderList: cart })
          }
        />
      </View>
    </View>
  );
};

export default CartScreen;

const styles = StyleSheet.create({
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
  headerTitle: {
    fontSize: 18,
    fontFamily: 'Lora-Bold',
    color: '#1F2029',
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
  cartCard: {
    flexDirection: 'row',
    padding: 16,
    marginHorizontal: 16,
    backgroundColor: '#fff',
    borderRadius: 16,
    marginBottom: 12,
    elevation: 4,
    alignItems: 'center',
  },
  productImage: {
    width: 70,
    height: 90,
    borderRadius: 10,
    resizeMode: 'contain',
  },
  details: {
    flex: 1,
    marginLeft: 12,
  },
  title: {
    fontFamily: 'Lora-SemiBold',
    fontSize: 15,
    color: '#1F2029',
  },
  price: {
    fontFamily: 'Lora-Bold',
    color: '#704F38',
    fontSize: 14,
  },
  quantityContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f4e7d8',
    borderRadius: 10,
  },
  qtyButton: {
    paddingHorizontal: 10,
    paddingVertical: 5,
  },
  qtyText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#704F38',
  },
  qtyNumber: {
    fontSize: 14,
    paddingHorizontal: 5,
    fontFamily: 'Lora-Regular',
  },
  deleteButton: {
    backgroundColor: '#e26b6b',
    justifyContent: 'center',
    alignItems: 'center',
    width: 60,
    height: '90%',
    borderRadius: 12,
  },
  summaryContainer: {
    padding: 20,
    backgroundColor: '#fff',
    borderTopRightRadius: 25,
    borderTopLeftRadius: 25,
    elevation: 10,
  },
  promoRow: {
    flexDirection: 'row',
    marginBottom: 14,
  },
  promoInput: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#d9d9d9',
    borderRadius: 10,
    paddingHorizontal: 12,
    fontFamily: 'Lora-Regular',
    color: '#797979',
  },
  applyButton: {
    backgroundColor: '#704F38',
    paddingHorizontal: 18,
    marginLeft: 10,
    justifyContent: 'center',
    borderRadius: 10,
  },
  applyText: {
    color: '#ffffff',
    fontFamily: 'Lora-Bold',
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
});
