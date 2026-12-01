import { View, Text, StyleSheet, FlatList, Pressable, TouchableOpacity } from 'react-native'
import React, { useEffect } from 'react'
import Like from '../components/Like'
import Card from '../components/Card'
import { useDispatch, useSelector } from 'react-redux'
import { AppDispatch, RootState } from '../store/store'
import { fetchProduct } from '../store/ProductSlice'
import type { CompositeScreenProps } from '@react-navigation/native'
import type { BottomTabScreenProps } from '@react-navigation/bottom-tabs'
import type { NativeStackScreenProps } from '@react-navigation/native-stack'
import type { TabParmList } from '../navigations/MainTabs'
import type { StackParamList } from '../navigations/RootNavigation'

type Props = CompositeScreenProps<
    BottomTabScreenProps<TabParmList, 'Shop'>,
    NativeStackScreenProps<StackParamList>
>;

const ShopScreen = ({navigation}: Props) => {
    const dispatch=useDispatch<AppDispatch>();
    const {product}=useSelector((state:RootState)=>state.product)
    console.log(product);
    useEffect(() => { 
        dispatch(fetchProduct()); 
    }, [dispatch]);

  return (
    <View style={styles.screen}>
        <View style={styles.headline}>
            <Text style={styles.heading}>ShopLite</Text>
            <Pressable onPress={() => navigation.navigate("Wishlist")}><Like/></Pressable>
        </View>
            <FlatList data={product} 
            keyExtractor={item=>String(item.id)}
            renderItem={({item})=>{
                return(
                    <TouchableOpacity onPress={()=>navigation.navigate("ProductDetail",{productId:item.id})} style={styles.card}> 
                    <Card data={item}/>
                    </TouchableOpacity>
                )
        }} 
            numColumns={2}
            />
        
    </View>
  )
}

const styles=StyleSheet.create({
    screen:{
        flex:1,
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
    card:{
        width: '48%',
        padding:"10",
        margin:10,
        backgroundColor: '#fff',
        borderWidth: 1,
        borderColor: '#e8e8ee',
        borderRadius: 14,
        overflow: 'hidden',
    }
})

export default ShopScreen