import { router } from 'expo-router';
import { Pressable, Text, View } from 'react-native';
import { useProfile } from '../../_layout';
export default function ProfileScreen() { const { profile } = useProfile(); return <View><Text>Name: {profile.name}</Text><Text>Index Number: {profile.index}</Text><Text>Programme: {profile.programme}</Text><Text>Level: {profile.level}</Text><Text>Bio: {profile.bio}</Text><Pressable onPress={() => router.push('/edit-profile')}><Text>Edit Profile</Text></Pressable></View>; }
