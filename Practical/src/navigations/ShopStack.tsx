import { View, Text } from 'react-native'
import React from 'react'
import { createNativeStackNavigator } from '@react-navigation/native-stack'
import ShopScreen from '../screens/ShopScreen';
import ProductDetailScreen from '../screens/ProductDetailScreen';
import WishListScreen from '../screens/WishListScreen';

export type ShopParamList={
    ShopHome:undefined;
    ProductDetail:{productId:number},
    Wishlist:undefined;
}
const Stack=createNativeStackNavigator<ShopParamList>();
const ShopStack = () => {
  return (
    <Stack.Navigator>
        <Stack.Screen name="ShopHome" component={ShopScreen} options={{headerShown:false}} />
        <Stack.Screen name="ProductDetail" component={ProductDetailScreen} options={{title:"",headerBackTitle:'Back', headerShadowVisible:false}}/>
        <Stack.Screen name="Wishlist" component={WishListScreen} />
    </Stack.Navigator>
  )
}

export default ShopStack