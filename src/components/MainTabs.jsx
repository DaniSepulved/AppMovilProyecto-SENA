import { Ionicons } from '@expo/vector-icons';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';

// Importa las páginas
import Contacto from '../pages/Contacto';
import Cuenta from '../pages/Cuenta';
import Home from '../pages/Home';
import Pagos from '../pages/Pagos';
import Reserva from '../pages/Reserva';

const Tab = createBottomTabNavigator();

function MainTabs() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarShowLabel: true,
        tabBarStyle: {
          backgroundColor: '#0c0c0c',
          borderTopColor: '#222',
          height: 100,
          paddingBottom: 12,
          paddingTop: 6,
        },
        tabBarActiveTintColor: '#ff4d4d',
        tabBarInactiveTintColor: '#aaa',
        tabBarIcon: ({ color }) => {
          let iconName;
          switch (route.name) {
            case 'Home':
              iconName = 'home-outline';
              break;
            case 'Reserva':
              iconName = 'location-outline';
              break;
            case 'Cuenta':
              iconName = 'person-outline';
              break;
            case 'Pagos':
              iconName = 'receipt-outline';
              break;
            case 'Contacto':
              iconName = 'call-outline';
              break;
          }
          return <Ionicons name={iconName} size={24} color={color} />;
        },
      })}
    >
      <Tab.Screen name="Home" component={Home} />
      <Tab.Screen name="Reserva" component={Reserva} />
      <Tab.Screen name="Cuenta" component={Cuenta} />
      <Tab.Screen name="Pagos" component={Pagos} />
      <Tab.Screen name="Contacto" component={Contacto} />
    </Tab.Navigator>
  );
}

export default MainTabs;