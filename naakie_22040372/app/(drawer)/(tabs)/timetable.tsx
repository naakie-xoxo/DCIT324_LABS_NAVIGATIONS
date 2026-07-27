import { Text, View } from 'react-native';
const schedule = ['Monday, 8:00 AM — STAT 301', 'Monday, 2:00 PM — CSCD 301', 'Tuesday, 10:00 AM — STAT 303', 'Wednesday, 9:00 AM — MATH 351', 'Thursday, 1:00 PM — CSCD 303'];
export default function TimetableScreen() { return <View><Text>Class Timetable</Text>{schedule.map((entry) => <Text key={entry}>{entry}</Text>)}</View>; }
