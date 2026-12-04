import { View, Text, StyleSheet, TouchableOpacity, FlatList } from 'react-native'
import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { AppDispatch, RootState } from '../store/store'
import CartCard from '../components/CartCard'
import { clearCart } from '../store/CartSlice'


const CartScreen = () => {
    const {cart}=useSelector((state:RootState)=>state.cart)
    const dispatch=useDispatch<AppDispatch>();
  return (
    <View style={styles.screen}>
      <View style={styles.headline}>
        <Text style={styles.heading}>Cart</Text>
        <TouchableOpacity style={styles.clear} onPress={()=>{dispatch(clearCart())}}>
            <Text style={styles.cleartext}>clear cart</Text>
        </TouchableOpacity>
      </View>
      <FlatList data={cart} renderItem={({item})=><CartCard data={item} />} />
    </View>
  )
}

const styles=StyleSheet.create({
    screen:{
        flex:1,
        backgroundColor:'#fff',
    },
    headline:{
        flexDirection:"row",
        justifyContent:'space-between',
        padding:10,
    },
    heading:{
        fontSize:20,
        fontWeight:"bold",
    },
    clear:{
        backgroundColor:"#fff",
        borderRadius:50,
    },
    cleartext:{
        color:"#4169e1"
    }
})

export default CartScreen