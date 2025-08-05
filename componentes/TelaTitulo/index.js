import React from 'react';
import { View, ScrollView, ImageBackground, Text, Image } from 'react-native';

import estilo from './estilo';

import bg from '../../assets/background.png';

import img1 from '../../assets/1.png';
import img2 from '../../assets/2.png';
import img3 from '../../assets/3.png';
import img4 from '../../assets/4.png';
import img5 from '../../assets/5.png';

import cidademexico from '../../assets/cidades/cidademexico.png';
import pasadena from '../../assets/cidades/pasadena.png';
import santiago from '../../assets/cidades/santiago.png';
import solna from '../../assets/cidades/solna.png';
import yokohama from '../../assets/cidades/yokohama.png';

export default function TelaTitulo() {
  return (
    <ImageBackground source={bg} style={estilo.container}>
      <ScrollView style={estilo.scroll}>
        <Text style={estilo.titulo}>TÍTULO</Text>

        <ImageBackground style={estilo.bgImg} source={solna}>
          <View style={estilo.overlay} />
          <View style={estilo.header}>
            <Text style={estilo.cidade}>Suécia</Text>
            <Image source={img1} />
          </View>
          <Text style={estilo.subTitulo}>1958</Text>
        </ImageBackground>

        <ImageBackground style={estilo.bgImg} source={santiago}>
          <View style={estilo.overlay} />
          <View style={estilo.header}>
            <Text style={estilo.cidade}>Chile</Text>
            <Image source={img2} />
          </View>
          <Text style={estilo.subTitulo}>1962</Text>
        </ImageBackground>

        <ImageBackground style={estilo.bgImg} source={cidademexico}>
          <View style={estilo.overlay} />
          <View style={estilo.header}>
            <Text style={estilo.cidade}>México</Text>
            <Image source={img3} />
          </View>
          <Text style={estilo.subTitulo}>1970</Text>
        </ImageBackground>

        <ImageBackground style={estilo.bgImg} source={pasadena}>
          <View style={estilo.overlay} />
          <View style={estilo.header}>
            <Text style={estilo.cidade}>EUA</Text>
            <Image source={img4} />
          </View>
          <Text style={estilo.subTitulo}>1994</Text>
        </ImageBackground>

        <ImageBackground style={estilo.bgImg} source={yokohama}>
          <View style={estilo.overlay} />
          <View style={estilo.header}>
            <Text style={estilo.cidade}>Japão</Text>
            <Image source={img5} />
          </View>
          <Text style={estilo.subTitulo}>2002</Text>
        </ImageBackground >
      </ScrollView >
    </ImageBackground >
  )
}