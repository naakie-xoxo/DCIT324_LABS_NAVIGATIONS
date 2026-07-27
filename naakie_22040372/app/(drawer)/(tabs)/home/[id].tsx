import { useLocalSearchParams } from 'expo-router';
import { Text, View } from 'react-native';
export default function EventDetailsScreen() { const { id, title, date, location } = useLocalSearchParams<{ id: string; title?: string; date?: string; location?: string }>(); return <View><Text>Event ID: {id}</Text><Text>Event: {title ?? 'Campus Event'}</Text><Text>Date: {date ?? 'To be announced'}</Text><Text>Location: {location ?? 'Campus'}</Text></View>; }
