import { View, Text, StyleSheet } from 'react-native';
import React, { useEffect, useState } from 'react';
import Avatar from '../components/Avatar';
import { api } from '../api/client';
import Screen from '../components/Screen';
import LottieView from 'lottie-react-native';
import { useSelector } from 'react-redux';
import { selectedCartCount, selectedCartTotal } from '../store/CartSlice';
import { RootState } from '../store/store';
import StatBox from '../components/StatBox';

type User = {
  firstName: string;
  lastName: string;
  username: string;
  email: string;
  phone: string;
};
const ProfileScreen = () => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const cartCount=useSelector(selectedCartCount);
  const cartTotal=useSelector(selectedCartTotal);
  const wishlistCount=useSelector((state:RootState)=>state.wishlist.wishlist.length);
  useEffect(() => {
    const load = async () => {
      try {
        const { data } = await api.get<User>('/users/1');
        setUser(data);
      } catch (e) {
        setError('Could not load profile');
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);
  return (
    <Screen>
      <Text style={styles.heading}>Profile</Text>
      {loading ? (
        <LottieView
          source={require('../asset/lottie/Loader.json')}
          autoPlay
          loop
          style={styles.loader}
        />
      ) : 
      error || !user ?<Text style={styles.error}>{error || "No profile found"}</Text>:
        <View>
            <View style={styles.headerCard}>
                <Avatar initials={`${user.firstName[0]}${user.lastName[0]}`} size={64}/>
                <Text style={styles.name}>{user.firstName} {user.lastName}</Text>
                <Text style={styles.username}>@{user.username}</Text>
            </View>

            <View style={styles.statsRow}>
                <StatBox value={cartCount} label="In cart" />
                <StatBox value={wishlistCount} label="Wishlist" />
                <StatBox value={`$${cartTotal.toFixed(2)}`} label="Cart total" />
            </View>

            <View style={styles.infoRow}>
                <Text style={styles.infoLabel}>Email</Text>
                <Text style={styles.infoValue} numberOfLines={1}>{user.email}</Text>
            </View>
            <View style={styles.infoRow}>
                <Text style={styles.infoLabel}>Phone</Text>
                <Text style={styles.infoValue} numberOfLines={1}>{user.phone}</Text>
            </View>
        </View>
        
      }
    </Screen>
  );
};

const styles = StyleSheet.create({
  loader: {
    width: 150,
    height: 150,
    alignSelf: 'center',
    marginTop: 100,
  },
  heading:{
    fontSize:22,
    fontWeight:"700",
    color:"#111",
    marginTop:12,
    marginBottom:14,
  },
  error:{
    textAlign:"center",
    marginTop:100,
    color:"#888",
    fontSize:14
  },
  headerCard:{
    backgroundColor:"#f2f3f7",
    borderRadius:16,
    paddingVertical:24,
    alignItems:"center",
    justifyContent:"center",
  },
  name:{
    fontSize:18,
    fontWeight:"700",
    color:"#111",
    marginTop:12,
  },
  username:{
    fontSize:12,
    color:"#888",
    marginTop:2,
  },
  statsRow:{
    flexDirection:"row",
    gap:10,
    marginTop:14,
    marginBottom:10,
  },
  infoRow:{
    flexDirection:"row",
    justifyContent:"space-between",
    alignItems:"center",
    paddingVertical:14,
    borderBottomWidth:1,
    borderBottomColor:"#eee",
  },
  infoLabel:{
    fontSize:13,
    color:"#666",
  },
  infoValue:{
    flex:1,
    textAlign:"right",
    marginLeft:16,

    fontSize:13,
    fontWeight:"600",
    color:"#111",
  }
});

export default ProfileScreen;
