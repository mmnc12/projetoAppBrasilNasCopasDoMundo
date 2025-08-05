import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import TelaArtilheiro from './componentes/TelaArtilheiro';
import TelaFinal from './componentes/TelaFinal';
import TelaInicial from './componentes/TelaIncio';
import TelaTitulo from './componentes/TelaTitulo';

const Navegacao = createStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Navegacao.Navigator>
        <Navegacao.Screen name='Inicio' component={ TelaInicial } />
        <Navegacao.Screen name='Finais' component={ TelaFinal } />
        <Navegacao.Screen name='Artilheiros' component={ TelaArtilheiro } />
        <Navegacao.Screen name='Titulo' component={ TelaTitulo } />
      </Navegacao.Navigator>
    </NavigationContainer>
  );
}
