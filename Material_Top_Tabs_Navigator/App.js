import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs';

const Tab = createMaterialTopTabNavigator();

function ScreenA() {
  return <Text>Pantalla A</Text>;
}

function ScreenB() {
  return <Text>Pantalla B</Text>;
}

export default function App() {
  return (
    <NavigationContainer>
      <Tab.Navigator>
        <Tab.Screen name="Tab A" component={ScreenA} />
        <Tab.Screen name="Tab B" component={ScreenB} />
      </Tab.Navigator>
    </NavigationContainer>
  );
}