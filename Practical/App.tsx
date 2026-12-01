import { View, Text, StyleSheet } from 'react-native'
import React from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import RootNavigation from './src/navigations/RootNavigation'
import { NavigationContainer } from '@react-navigation/native'
import { Provider } from 'react-redux'
import { store } from './src/store/store'

const App = () => {
  return (
    <SafeAreaView style={styles.screen}>
      <Provider store={store} >
        <NavigationContainer >
         <RootNavigation />
      </NavigationContainer>
      </Provider>
      </SafeAreaView>

  )
}

const styles=StyleSheet.create({
  screen:{
    flex:1,
  }
})

export default App