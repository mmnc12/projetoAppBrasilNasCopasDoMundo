import React from 'react';
import { View, ScrollView, ImageBackground, Text, Image } from 'react-native';

import estilo from './estilo';

import bg from '../../assets/background.png';

import ademir from '../../assets/artilheiros/ademir.png';
import jaizinho from '../../assets/artilheiros/jairzinho.png';
import pele from '../../assets/artilheiros/pele.png';
import ronaldo from '../../assets/artilheiros/ronaldo.png';
import vava from '../../assets/artilheiros/vava.png';

export default function TelaArtilheiro() {
  return (
    <ImageBackground source={bg} style={estilo.container}>
      <ScrollView style={estilo.scroll}>
        <Text style={estilo.titulo}>ARTILHEIROS</Text>

        <ImageBackground style={estilo.bgImg} source={ronaldo}>
          <View style={estilo.overlay} />
          <View style={estilo.header}>
            <Text style={estilo.nome}>RONALDO</Text>
            <Text style={estilo.nGol}>15 GOLS</Text>
          </View>
          <Text style={estilo.ano}>1994 - 1998 - 2002 - 2006</Text>
        </ImageBackground>

        <ImageBackground style={estilo.bgImg} source={pele}>
          <View style={estilo.overlay} />
          <View style={estilo.header}>
            <Text style={estilo.nome}>PELÉ</Text>
            <Text style={estilo.nGol}>12 GOLS</Text>
          </View>
          <Text style={estilo.ano}>1958 - 1962 - 1966 - 1970</Text>
        </ImageBackground>

        <ImageBackground style={estilo.bgImg} source={ademir}>
          <View style={estilo.overlay} />
          <View style={estilo.header}>
            <Text style={estilo.nome}>ADEMIR</Text>
            <Text style={estilo.nGol}>9 GOLS</Text>
          </View>
          <Text style={estilo.ano}>1950</Text>
        </ImageBackground>

        <ImageBackground style={estilo.bgImg} source={vava}>
          <View style={estilo.overlay} />
          <View style={estilo.header}>
            <Text style={estilo.nome}>VAVÁ</Text>
            <Text style={estilo.nGol}>9 GOLS</Text>
          </View>
          <Text style={estilo.ano}>1958 - 1962</Text>
        </ImageBackground>

        <ImageBackground style={estilo.bgImg} source={jaizinho}>
          <View style={estilo.overlay} />
          <View style={estilo.header}>
            <Text style={estilo.nome}>JAIZINHO</Text>
            <Text style={estilo.nGol}>9 GOLS</Text>
          </View>
          <Text style={estilo.ano}>1966 - 1970 - 1974</Text>
        </ImageBackground >
      </ScrollView >
    </ImageBackground >
  )
}
