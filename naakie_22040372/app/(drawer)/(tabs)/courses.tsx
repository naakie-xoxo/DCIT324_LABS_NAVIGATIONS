import { Text, View } from 'react-native';
const courses = ['STAT 301: Probability Theory', 'STAT 303: Statistical Inference', 'CSCD 301: Data Structures', 'CSCD 303: Database Systems', 'MATH 351: Linear Algebra'];
export default function CoursesScreen() { return <View><Text>My Courses</Text>{courses.map((course) => <Text key={course}>{course}</Text>)}</View>; }
