import React from 'react';
import { Text, ImageBackground, TouchableOpacity, View } from 'react-native';

import estilo from './estilo';

import background from '../../assets/background.png';
import finais from '../../assets/bg_finais.png';
import titulo from '../../assets/bg_titulos.png';
import artilheiro from '../../assets/bg_artilheiros.png';

export default function TelaInicial(props) {

  const abrirFinal = () => {
    props.navigation.navigate('Finais');
  };

  const abrirArtilheiros = () => {
    props.navigation.navigate('Artilheiros');
  };

  const abrirTitulo = () => {
    props.navigation.navigate('Titulo');
  };

  return (
    <ImageBackground source={background} style={estilo.container}>
      <Text style={estilo.titulo}>BRASIL NAS COPAS DO MUNDO</Text>

      <TouchableOpacity style={estilo.btnContainer} onPress={abrirFinal}>
        <View style={estilo.imgContainer}>
          <ImageBackground style={estilo.imgBackground} resizeMode="cover" source={finais}>
            <View style={estilo.overlay} />
            <Text style={estilo.subTitulo}>FINAIS</Text>
          </ImageBackground>
        </View>
      </TouchableOpacity>

      <TouchableOpacity style={estilo.btnContainer} onPress={abrirArtilheiros}>
        <View style={estilo.imgContainer}>
          <ImageBackground style={estilo.imgBackground} source={artilheiro}>
            <View style={estilo.overlay} />
            <Text style={estilo.subTitulo}>ARTILHEIRO</Text>
          </ImageBackground>
        </View>
      </TouchableOpacity>

      <TouchableOpacity style={estilo.btnContainer} onPress={abrirTitulo}>
        <View style={estilo.imgContainer}>
          <ImageBackground style={estilo.imgBackground} source={titulo}>
            <View style={estilo.overlay} />
            <Text style={estilo.subTitulo}>TÍTULO</Text>
          </ImageBackground>
        </View>
      </TouchableOpacity>
    </ImageBackground>
  )
}