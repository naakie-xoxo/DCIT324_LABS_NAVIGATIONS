import { Text, View } from 'react-native';
const announcements = ['Course registration closes this Friday.', 'The library will stay open until 10 PM during exams.', 'Campus clean-up is happening on Saturday morning.', 'Student portal maintenance is scheduled for Sunday.', 'Applications for the coding club are now open.'];
export default function AnnouncementsScreen() { return <View><Text>Announcements</Text>{announcements.map((item, index) => <Text key={item}>{index + 1}. {item}</Text>)}</View>; }
