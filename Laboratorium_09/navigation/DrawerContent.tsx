
import {
  DrawerContentScrollView,
  DrawerItem,
  DrawerItemList,
} from '@react-navigation/drawer';
import type { DrawerContentComponentProps } from '@react-navigation/drawer';
import { Text, View } from 'react-native';

import { TESTS } from '../data/tests';

export default function DrawerContent(props: DrawerContentComponentProps) {
  return (
    <DrawerContentScrollView {...props}>
      <DrawerItemList {...props} />

      <View style={{ paddingHorizontal: 16, paddingTop: 16 }}>
        <Text style={{ fontSize: 14, fontWeight: 'bold', color: '#666' }}>
          DOSTĘPNE TESTY
        </Text>
      </View>

      {TESTS.map((test) => (
        <DrawerItem
          key={test.id}
          label={test.name}
          onPress={() => {
            props.navigation.closeDrawer();
            
            props.navigation.navigate('Main', {
              screen: 'Quiz',
              params: {
                testId: test.id,
              },
            });
          }}
        />
      ))}
    </DrawerContentScrollView>
  );
}
