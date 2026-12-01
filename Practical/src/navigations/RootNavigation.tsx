import { View, Text } from 'react-native'
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import {NavigatorScreenParams} from "@react-navigation/native";

import React from 'react'
import MainTabs, { TabParmList } from './MainTabs';
import ProductDetailScreen from '../screens/ProductDetailScreen';
import WishListScreen from '../screens/WishListScreen';

export type StackParamList={
    Main:NavigatorScreenParams<TabParmList>;
    ProductDetail:{productId:number};
    Wishlist:undefined;
}
const Stack=createNativeStackNavigator();
const RootNavigation = () => {
  return(
    <Stack.Navigator >
        <Stack.Screen name="ShopLite" component={MainTabs} options={{headerShown:false}}/>
        <Stack.Screen name="ProductDetail" component={ProductDetailScreen} />
        <Stack.Screen name="Wishlist" component={WishListScreen} />
    </Stack.Navigator>
  )
}

export default RootNavigation