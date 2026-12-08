import { View, Text, StyleSheet, TouchableOpacity, FlatList } from 'react-native'
import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { AppDispatch, RootState } from '../store/store'
import CartCard from '../components/CartCard'
import { clearCart, selectedCartCount, selectedCartTotal } from '../store/CartSlice'


const CartScreen = () => {
    const {cart}=useSelector((state:RootState)=>state.cart)
    const count=useSelector(selectedCartCount);
    const total=useSelector(selectedCartTotal);
    const dispatch=useDispatch<AppDispatch>();
  return (
    <View style={styles.screen}>
      <View style={styles.header}>
        <Text style={styles.heading}>Cart</Text>
        {cart.length>0 && (
        <TouchableOpacity onPress={()=>{dispatch(clearCart())}}>
            <Text style={styles.cleartext}>Clear cart</Text>
        </TouchableOpacity>
        )}
      </View>
      <FlatList 
      data={cart} 
      keyExtractor={item=>item.id.toString()}
      renderItem={({item})=><CartCard data={item} />} 
      contentContainerStyle={cart.length===0 && styles.emptyWrap}
      ListEmptyComponent={<Text style={styles.emptyText}>Your cart is empty</Text>}
      />

      {cart.length>0 && (
        <View style={styles.summary}>
            <View style={styles.summaryRow}>
                <Text style={styles.itemsLabel}>Items</Text>
                <Text style={styles.itemsLabel}>{count}</Text>
            </View>
            <View style={styles.summaryRow}>
                <Text style={styles.totalLabel}>Total</Text>
                <Text style={styles.totalValue}>${total.toFixed(2)}</Text>
            </View>
            <TouchableOpacity style={styles.checkoutBtn} activeOpacity={0.8}>
                <Text style={styles.checkoutText}>Checkout</Text>
            </TouchableOpacity>
        </View>
      )}
    </View>
  )
}

const styles=StyleSheet.create({
    screen:{
        flex:1,
        backgroundColor:'#fff',
    },
    header:{
        flexDirection:"row",
        justifyContent:'space-between',
        alignItems:"center",
        paddingHorizontal:16,
        paddingTop: 12,
        paddingBottom: 8,

    },
    heading:{
        fontSize:26,
        fontWeight:"800",
        color:"#111",
    },
    cleartext:{
        color:"#3b4fe0",
        fontWeight:"600"
    },
    emptyWrap:{
        flex:1,
        justifyContent:"center",
        alignItems:"center",
    },
    emptyText:{
        color:"#888",
        fontSize:15,
    },
    summary:{
        backgroundColor:"#f5f6fa",
        borderTopWidth:1,
        borderColor:"#e8e8ee",
        borderTopLeftRadius:16,
        borderTopRightRadius:16,
        padding:16
    },
    summaryRow:{
        flexDirection:"row",
        justifyContent:"space-between",
        alignItems:"center",
        marginBottom:6,
    },
    itemsLabel:{
        color:"#666",
        fontSize:13
    },
    totalLabel:{
        fontSize:16,
        fontWeight:"700",
        color:"#111",
    },
    totalValue:{
        fontSize:24,
        fontWeight:"800",
        color:"#111"
    },
    checkoutBtn:{
        marginTop:10,
        backgroundColor:"#2f45d9",
        borderRadius: 12,
        paddingVertical: 14,
        alignItems:"center",
    },
    checkoutText:{
        color:"#fff",
        fontWeight:"700",
        fontSize:15
    }
})

export default CartScreen