import { Text, View } from 'react-native';
const faqs = [['How do I edit my profile?', 'Open the Profile tab and choose Edit Profile.'], ['Where can I find announcements?', 'Open the drawer and choose Announcements.'], ['How do I view event details?', 'Tap any event on the Home feed.']];
export default function HelpScreen() { return <View><Text>Frequently Asked Questions</Text>{faqs.map(([question, answer]) => <View key={question}><Text>{question}</Text><Text>{answer}</Text></View>)}</View>; }
