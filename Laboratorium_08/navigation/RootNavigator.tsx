import { createDrawerNavigator, DrawerToggleButton } from '@react-navigation/drawer';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import HomeScreen from '../screens/HomeScreen';
import QuizScreen from '../screens/QuizScreen';
import ResultsScreen from '../screens/ResultsScreen';
import type { HomeStackParamList, RootDrawerParamList } from './types';

const Stack = createNativeStackNavigator<HomeStackParamList>();
const Drawer = createDrawerNavigator<RootDrawerParamList>();

function HomeStack() {
  return (
    <Stack.Navigator>
      <Stack.Screen
        name="Home"
        component={HomeScreen}
        options={{
          title: 'Quiz',
          headerLeft: ({ tintColor }) => <DrawerToggleButton tintColor={tintColor} />,
        }}
      />
      <Stack.Screen name="Quiz" component={QuizScreen} options={{ title: 'Test' }} />
    </Stack.Navigator>
  );
}

export default function RootNavigator() {
  return (
    <Drawer.Navigator>
      <Drawer.Screen
        name="Main"
        component={HomeStack}
        options={{ title: 'Testy', headerShown: false }}
      />
      <Drawer.Screen name="Results" component={ResultsScreen} options={{ title: 'Wyniki' }} />
    </Drawer.Navigator>
  );
}