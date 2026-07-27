import { router } from 'expo-router';
import { Pressable, Text, View } from 'react-native';
export default function WelcomeScreen() { return <View><Text>Welcome to Campus Connect</Text><Text>Stay connected with your campus community.</Text><Pressable onPress={() => router.push('/home/index')}><Text>Go to Home</Text></Pressable></View>; }
