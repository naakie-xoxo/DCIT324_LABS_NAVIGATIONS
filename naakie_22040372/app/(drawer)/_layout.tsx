import { Drawer } from 'expo-router/drawer';
export default function DrawerLayout() { return <Drawer><Drawer.Screen name="(tabs)" options={{ title: 'Campus Connect', headerShown: false }} /><Drawer.Screen name="announcements" options={{ title: 'Announcements' }} /><Drawer.Screen name="about" options={{ title: 'About' }} /><Drawer.Screen name="help" options={{ title: 'Help' }} /></Drawer>; }
