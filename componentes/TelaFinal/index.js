import React from 'react';
import { View, ScrollView, ImageBackground, Text, Image } from 'react-native';

import estilo from './estilo';

import bg from '../../assets/background.png';

import brasil from '../../assets/estadios/estadio_brasil.png';
import chile from '../../assets/estadios/estadio_chile.png';
import eua from '../../assets/estadios/estadio_eua.png';
import franca from '../../assets/estadios/estadio_franca.png';
import japao from '../../assets/estadios/estadio_japao.png';
import mexico from '../../assets/estadios/estadio_mexico.png';
import suecia from '../../assets/estadios/estadio_suecia.png';

import alemanhab from '../../assets/bandeiras/alemanha.png';
import brasilb from '../../assets/bandeiras/brasil.png';
import francab from '../../assets/bandeiras/franca.png';
import italiab from '../../assets/bandeiras/italia.png';
import sueciab from '../../assets/bandeiras/suecia.png';
import tchecoslovaquiab from '../../assets/bandeiras/tchecoslovaquia.png';
import uruguaib from '../../assets/bandeiras/uruguai.png';

export default function TelaFinal() {
  return (
    <ImageBackground source={bg} style={estilo.container}>
      <ScrollView style={estilo.scroll}>
        <Text style={estilo.titulo}>FINAIS</Text>

        <ImageBackground style={estilo.bgImg} source={brasil}>
          <View style={estilo.overlay} />
          <Text style={estilo.subTitulo}>1950 - Maracanã, Brasil</Text>
          <View style={estilo.placar}>
            <Image source={uruguaib} style={estilo.img} />
            <Text style={estilo.txtPlacar}>2X1</Text>
            <Image source={brasilb} style={estilo.img} />
          </View>
        </ImageBackground>

        <ImageBackground style={estilo.bgImg} source={suecia}>
          <View style={estilo.overlay} />
          <Text style={estilo.subTitulo}>1958 - Rassunda, Suécia</Text>
          <View style={estilo.placar}>
            <Image source={brasilb} style={estilo.img} />
            <Text style={estilo.txtPlacar}>5X2</Text>
            <Image source={sueciab} style={estilo.img} />
          </View>
        </ImageBackground>

        <ImageBackground style={estilo.bgImg} source={chile} blur={10}>
          <View style={estilo.overlay} />
          <Text style={estilo.subTitulo}>1962 - Estádio Nacional, Chile</Text>
          <View style={estilo.placar}>
            <Image source={brasilb} style={estilo.img} />
            <Text style={estilo.txtPlacar}>3X1</Text>
            <Image source={tchecoslovaquiab} style={estilo.img} />
          </View>
        </ImageBackground>

        <ImageBackground style={estilo.bgImg} source={mexico}>
          <View style={estilo.overlay} />
          <Text style={estilo.subTitulo}>1970 - Estádio Azteca, México</Text>
          <View style={estilo.placar}>
            <Image source={brasilb} style={estilo.img} />
            <Text style={estilo.txtPlacar}>4X1</Text>
            <Image source={italiab} style={estilo.img} />
          </View>
        </ImageBackground>

        <ImageBackground style={estilo.bgImg} source={eua}>
          <View style={estilo.overlay} />
          <Text style={estilo.subTitulo}>1994 - Rose Bowl, EUA</Text>
          <View style={estilo.placar}>
            <Image source={brasilb} style={estilo.img} />
            <Text style={estilo.txtPlacar}>0X0</Text>
            <Image source={italiab} style={estilo.img} />
          </View>
        </ImageBackground>

        <ImageBackground style={estilo.bgImg} source={franca}>
          <View style={estilo.overlay} />
          <Text style={estilo.subTitulo}>1998 - Stade de France, França</Text>
          <View style={estilo.placar}>
            <Image source={francab} style={estilo.img} />
            <Text style={estilo.txtPlacar}>3X0</Text>
            <Image source={brasilb} style={estilo.img} />
          </View>
        </ImageBackground>

        <ImageBackground style={estilo.bgImg} source={japao}>
          <View style={estilo.overlay} />
          <Text style={estilo.subTitulo}>2002 - Yokohama, Japão</Text>
          <View style={estilo.placar}>
            <Image source={brasilb} style={estilo.img} />
            <Text style={estilo.txtPlacar}>2X0</Text>
            <Image source={alemanhab} style={estilo.img} />
          </View>
        </ImageBackground>
      </ScrollView>
    </ImageBackground>
  )
}