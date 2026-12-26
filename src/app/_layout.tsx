

import{ GestureHandlerRootView} from 'react-native-gesture-handler'
import {Drawer} from 'expo-router/drawer'
import { FontAwesome } from "@react-native-vector-icons/fontawesome";

export default function RootLaout() {
  
  return (
    <GestureHandlerRootView style={{flex:1}}>
   <Drawer
  screenOptions={{
    drawerStyle: {
      width: 240,
    },
  }}
>
  <Drawer.Screen
    name="index"
    options={{
      title: "Home title",
      drawerLabel:"Home",
       drawerIcon: ({color }) => (
      <FontAwesome name="home" size={24} color="green" />
    ),
    }}
  />
  <Drawer.Screen
    name="dashboard"
    options={{
      title: "Dashboard title",
       drawerLabel:"Dashboard",
        drawerIcon: ({ color }) => (
      <FontAwesome name="dashboard" size={24} color="white" />
    ),
       
    }}
  />
  <Drawer.Screen
    name="settings"
    options={{
      title: "Settings title",
       drawerLabel:"Settings",
        drawerIcon: ({ color }) => (
      <FontAwesome name="star" size={24} color="white" />
    ),
    }}
  />
</Drawer>
    </GestureHandlerRootView>)
}
