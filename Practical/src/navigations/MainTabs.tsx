
import {NavigatorScreenParams} from '@react-navigation/native'
import { StackParamList } from './RootNavigation';
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs'
import ShopScreen from '../screens/ShopScreen';
import {Ionicons} from '@react-native-vector-icons/ionicons';
import CartScreen from '../screens/CartScreen';
import ProfileScreen from '../screens/ProfileScreen';
import ShopStack, { ShopParamList } from './ShopStack';

export type TabParmList={
    Shop:NavigatorScreenParams<ShopParamList>;
    Cart: undefined;
    Profile:undefined;
}

type tabIconProps={
    color:string,
    focused:boolean,
    size:number,
}

const ShopIcon=({color,size,focused}:tabIconProps)=>{return(<Ionicons name="home-outline" size={24} color="black" />)}
const CartIcon=({color,size,focused}:tabIconProps)=><Ionicons name="cart-outline" size={24} color="black"  />
const ProfileIcon=({color,size,focused}:tabIconProps)=><Ionicons name="person-outline" size={24} color="black" />

const Tabs=createBottomTabNavigator<TabParmList>();
const MainTabs = () => {
  return (
    <Tabs.Navigator screenOptions={{headerShown:false}}>
        <Tabs.Screen name="Shop" component={ShopStack} options={{title:"ShopLite", tabBarIcon:ShopIcon}}/>
        <Tabs.Screen name="Cart" component={CartScreen} options={{title:"Cart", tabBarIcon:CartIcon, tabBarBadge:2}}/>
        <Tabs.Screen name="Profile" component={ProfileScreen} options={{title:"Profile", tabBarIcon:ProfileIcon}}/>
    </Tabs.Navigator>
  )
}

export default MainTabs