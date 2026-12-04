import { View, Text, StyleSheet, FlatList, Pressable, TouchableOpacity, useWindowDimensions, TextInput } from 'react-native'
import React, { useEffect, useState } from 'react'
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
import LottieView from 'lottie-react-native'
import Ionicons from '@react-native-vector-icons/ionicons'
import Screen from '../components/Screen'
import { ShopParamList } from '../navigations/ShopStack'

type Props=CompositeScreenProps<
   NativeStackScreenProps<ShopParamList,'ShopHome'>,
   BottomTabScreenProps<TabParmList>
>

const GAP=12;
const ShopScreen = ({navigation}: Props) => {
    const styles = getDynamicStyles()
    const [text,onChangeText]=useState("");
    const dispatch=useDispatch<AppDispatch>();
    const {product, status}=useSelector((state:RootState)=>state.product)
    const loading = status === 'loading';
    console.log(product);
    useEffect(() => {
        dispatch(fetchProduct());
    }, [dispatch]);

  return (
    <Screen>
        <View style={styles.headline}>
            <Text style={styles.heading}>ShopLite</Text>
            <Pressable onPress={() => navigation.navigate("Wishlist")}><Like/></Pressable>
        </View>
        <View style={styles.searchBox}>
            <Ionicons name="search" size={18} style={styles.searchIcon}/>
            <TextInput 
             placeholder='Search products' 
             style={styles.searchTitle} 
             value={text}
             onChangeText={onChangeText}
             />
        </View>
        {loading? <LottieView source={require('../asset/lottie/Loader.json')} autoPlay loop style={styles.loader}/> :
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
            contentContainerStyle={{gap:GAP}}
            columnWrapperStyle={{gap:GAP,paddingBottom:GAP,justifyContent:'space-between'}}
            />
    }
    </Screen>
  )
}

const getDynamicStyles= ()=> {

    const {width} = useWindowDimensions();

return StyleSheet.create({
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
    card:{
        flex:1,
        padding:10,
        backgroundColor: '#fff',
        borderWidth: 1,
        borderColor: '#e8e8ee',
        borderRadius: 14,
        overflow: 'hidden',
    },
    loader:{
        width:150,
        height:150,
        alignSelf:'center',
        marginTop:100,
    },
    searchBox:{
        backgroundColor:"#dcdcdc",
        height:40,
        borderRadius:10,
        flexDirection:"row",
       alignItems:"center",
    //    marginHorizontal:10,
    },
    searchIcon:{
        color:"#8a8787",
        marginLeft:10
    },
    searchTitle:{
        flex:1,
        height:"100%",
        paddingHorizontal:8,
        fontSize:14,
    }
})
}


export default ShopScreen