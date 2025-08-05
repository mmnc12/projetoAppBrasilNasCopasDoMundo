import { StyleSheet } from 'react-native';

const estilo = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center'
  },
  titulo: {
    color: '#fff',
    fontWeight: 'bold',
    textAlign: 'center',
    paddingVertical: 20,
    paddingHorizontal: 10,
    fontSize: 18
  },
  btnContainer: {
    marginVertical: 20,
    borderRadius: 20,
  },
  imgContainer: {
    width: 350,
    height: 180,
    borderRadius: 20,
    overflow: 'hidden',
  },
  imgBackground: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  subTitulo: {
    color: '#fff',
    fontSize: 38,
    fontWeight: 'bold',
  },
  overlay: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.50)',
    zIndex: 0,
    borderRadius: 20,
  },

});

export default estilo;
