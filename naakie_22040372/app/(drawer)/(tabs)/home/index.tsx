import { router } from 'expo-router';
import { Pressable, Text, View } from 'react-native';
const events = [
  { id: '1', title: 'Student Leadership Forum', date: 'August 4, 2026', location: 'Great Hall' },
  { id: '2', title: 'Tech Career Fair', date: 'August 7, 2026', location: 'CS Department' },
  { id: '3', title: 'Inter-Hall Games', date: 'August 10, 2026', location: 'University Sports Stadium' },
  { id: '4', title: 'Statistics Seminar', date: 'August 12, 2026', location: 'Mathematics Lecture Theatre' },
  { id: '5', title: 'Campus Movie Night', date: 'August 14, 2026', location: 'Commonwealth Hall' },
];
export default function HomeScreen() { return <View><Text>Upcoming Events</Text>{events.map((event) => <Pressable key={event.id} onPress={() => router.push({ pathname: '/home/[id]', params: event })}><Text>{event.title}</Text><Text>{event.date}</Text></Pressable>)}</View>; }
