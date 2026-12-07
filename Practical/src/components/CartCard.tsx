import { View, Text, StyleSheet, Image, TouchableOpacity } from 'react-native'
import React from 'react'
import Ionicons from '@react-native-vector-icons/ionicons'
import { useDispatch, useSelector } from 'react-redux'
import { AppDispatch, RootState } from '../store/store'
import {  CartItem, decrement, increment, removeFromCart } from '../store/CartSlice'

type Prop={
    data:CartItem
}

const CartCard = ({data}:Prop) => {
    const dispatch=useDispatch<AppDispatch>();
    const lineTotal=(data.price*data.quantity).toFixed(2);
  return (
    <View style={styles.card}>
        <View style={styles.imageBox}>
            <Image source={{uri:data.thumbnail}} style={styles.image} />
        </View>

        <View style={styles.body}>
            <View style={styles.topRow}>
                <Text style={styles.title} numberOfLines={2}>{data.title}</Text>
                <TouchableOpacity onPress={()=>dispatch(removeFromCart(data.id))} hitSlop={10}>
                    <Ionicons name="trash-outline" size={16} color="#555" />
                </TouchableOpacity>
            </View>

            <Text style={styles.each}>${data.price.toFixed(2)} each</Text>

            <View style={styles.bottomRow}>
                <View style={styles.stepper}>
                    <TouchableOpacity style={styles.stepBtn} onPress={()=>dispatch(decrement(data.id))}>
                        <Ionicons name="remove" size={16} color="#111" />
                    </TouchableOpacity>
                    <Text style={styles.qty}>{data.quantity}</Text>
                    <TouchableOpacity style={styles.stepBtn} onPress={()=>dispatch(increment(data.id))}>
                        <Ionicons name="add" size={16} color="#111" />
                    </TouchableOpacity>
                </View>
                <Text style={styles.lineTotal}>${lineTotal}</Text>
            </View>
        </View>
    </View>
  )
}

const styles=StyleSheet.create({
    card:{
        flexDirection:"row",
        marginHorizontal:16,
        marginVertical:6,
        padding:12,
        backgroundColor: '#fff',
        borderWidth: 1,
        borderColor: '#e8e8ee',
        borderRadius: 14,
    },
    imageBox:{
        width:64,
        height:64,
        borderRadius:10,
        backgroundColor:"eef0fb",
        justifyContent:"center",
        alignItems:"center",
        marginRight:12,
    },
    image:{
        width:52,
        height:52,
        resizeMode:"contain",
    },
    body:{
        flex:1,
    },
    topRow:{
        flexDirection:"row",
        justifyContent:"space-between",
        alignItems:"flex-start",
    },
    title:{
        flex:1,
        fontWeight:"700",
        fontSize:14,
        color:"#111",
        marginRight:8
    },
    each:{
        fontSize:12,
        color:"#777",
        marginTop:2,
    },
    bottomRow:{
        flexDirection:"row",
        justifyContent:"space-between",
        alignItems:"center",
        marginTop:8,
    },
    stepper:{
        flexDirection:"row",
        alignItems:"center",
    },
    stepBtn:{
        width:30,
        height:30,
        borderRadius:8,
        borderWidth:1,
        borderColor:"#e2e2ea",
        justifyContent:"center",
        alignItems:"center"
    },
    qty:{
        marginHorizontal:14,
        fontSize:14,
        fontWeight:"600",
    },
    lineTotal:{
        fontWeight:"700",
        fontSize:15,
        color:"#111"
    }
})

export default CartCard