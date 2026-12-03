
import { createDrawerNavigator, DrawerToggleButton } from '@react-navigation/drawer';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import HomeScreen from '../screens/HomeScreen';
import QuizScreen from '../screens/QuizScreen';
import ResultsScreen from '../screens/ResultsScreen';
import ScoreScreen from '../screens/ScoreScreen';
import DrawerContent from './DrawerContent';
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
          headerLeft: ({ tintColor }) => (
            <DrawerToggleButton tintColor={tintColor} />
          ),
        }}
      />

      <Stack.Screen
        name="Quiz"
        component={QuizScreen}
        getId={({ params }) => params.testId}
        options={{ title: 'Test' }}
      />

      <Stack.Screen 
        name="Score"
        component={ScoreScreen}
        options={{ title: 'Wynik' }}
      />

    </Stack.Navigator>
  );
}

export default function RootNavigator() {
  return (
    <Drawer.Navigator
      drawerContent={DrawerContent}
    >
      <Drawer.Screen
        name="Main"
        component={HomeStack}
        options={{
          title: 'Ekran główny',
          headerShown: false,
        }}
      />

      <Drawer.Screen
        name="Results"
        component={ResultsScreen}
        options={{ title: 'Wyniki' }}
      />
    </Drawer.Navigator>
  );
}
