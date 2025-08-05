import { StyleSheet } from 'react-native';

const estilo = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center'
  },
  scroll: {
    width: '100%',
  },
  titulo: {
    textAlign: 'center',
    fontSize: 18,
    color: '#fff',
    paddingVertical: 20
  },
  bgImg: {
    borderRadius: 20,
    width: 350,
    alignSelf: 'center',
    paddingHorizontal: 10,
    paddingVertical: 20,
    marginBottom: 20,
    overflow: 'hidden',
  },
  overlay: {
  position: 'absolute',
  top: 0,
  bottom: 0,
  left: 0,
  right: 0,
  backgroundColor: 'rgba(0, 0, 0, 0.4)',
  zIndex: 0,
},
  subTitulo: {
    color: '#fff',
    paddingBottom: 10,
    fontSize: 16,
  },
  placar: {
    flexDirection: 'row',
    alignSelf: 'center',
  },
  img: {
    width: 123.7,
    height: 77.4
  },
  txtPlacar: {
    fontSize: 16,
    marginHorizontal: 10,
    justifyContent: 'center',
    alignSelf: 'center',
    color: '#fff'
  },
  blur: {
  position: 'absolute',
  top: 0,
  left: 0,
  right: 0,
  bottom: 0,
},

});

export default estilo;