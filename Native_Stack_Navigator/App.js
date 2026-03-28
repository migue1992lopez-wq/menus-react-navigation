import { createNativeStackNavigator } from '@react-navigation/native-stack';

const Stack = createNativeStackNavigator();

function Screen1({ navigation }) {
  return (
    <View>
      <Text>Pantalla 1</Text>
      <Button title="Ir a Pantalla 2" onPress={() => navigation.navigate('Screen2')} />
    </View>
  );
}

function Screen2() {
  return (
    <View>
      <Text>Pantalla 2</Text>
    </View>
  );
}

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen name="Screen1" component={Screen1} />
        <Stack.Screen name="Screen2" component={Screen2} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}