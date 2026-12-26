

import {Drawer} from 'expo-router/drawer'
import React from "react"


export default function DrawerNav() {
  
  return ( 
    
   <Drawer>
  <Drawer.Screen name="(tabs)" options={{ title: "",drawerLabel:"🛖🛖🛖🛖🛖"}} />
   <Drawer.Screen name="profile" options={{ title: "Profile",drawerLabel:"Profile"}} />
</Drawer>)
  
}
