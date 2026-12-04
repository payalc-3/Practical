import { View, Text, StyleSheet, Image, TouchableOpacity } from 'react-native'
import React from 'react'
import Ionicons from '@react-native-vector-icons/ionicons'
import { useDispatch, useSelector } from 'react-redux'
import { AppDispatch, RootState } from '../store/store'
import { addToCart, cart, removeFromCart } from '../store/CartSlice'

type Prop={
    data:cart
}

const CartCard = ({data}:Prop) => {
    const dispatch=useDispatch<AppDispatch>();
  return (
    <View style={styles.container}>
        <Image source={{uri:data.thumbnail}} style={styles.image} />
        <View style={styles.innerContainer}>
            <View style={styles.row}>
                <Text style={styles.title}>{data.title}</Text>
                <TouchableOpacity onPress={()=>{dispatch(removeFromCart(data))}}>
                    <Ionicons name="trash-outline" size={15} />
                </TouchableOpacity>
            </View>
            <Text style={styles.price}>${data.price} each</Text>
            
        </View>
    </View>
  )
}

const styles=StyleSheet.create({
    container:{
        flexDirection:"row",
        padding:"10",
        margin:10,
        backgroundColor: '#fff',
        borderWidth: 1,
        borderColor: '#e8e8ee',
        borderRadius: 14,
        overflow: 'hidden',
    },
    innerContainer:{
        flexDirection:"column",
    },
    row:{
        width:"85%",
        flexDirection:"row",
        justifyContent:"space-between",
    },
    image:{
        resizeMode:'contain',
        height:110,
        width:'20%'
    },
    title:{
        fontWeight:"bold",
    },
    price:{
        fontSize:10,
    },
    category:{
        fontSize:10,
    },
    rating:{
        flexDirection:"row"
    },
    add:{
        flexDirection:"row",
        justifyContent:'space-between'
    },
    circle:{
        backgroundColor:"#000080",
        height:20,
        width:20,
        borderRadius:100,
    },
    chip:{
        flexDirection:"row",
    }
})

export default CartCard