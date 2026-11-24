import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import FormResenhaScreen from './src/screens/FormResenhaScreen';
import ListaResenhasScreen from './src/screens/ListaResenhasScreen';

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="ListaResenhas"
        screenOptions={{
          headerStyle: { backgroundColor: '#212529' },
          headerTintColor: '#fff',
          headerTitleStyle: { fontWeight: 'bold' },
        }}
      >
        <Stack.Screen
          name="ListaResenhas"
          component={ListaResenhasScreen}
          options={{ title: 'Resenhex do Clubex' }}
        />
        <Stack.Screen
          name="FormResenha"
          component={FormResenhaScreen}
          options={({ route }) => ({
            title: route.params?.id ? 'Editar rolê' : 'Novo rolê',
          })}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
