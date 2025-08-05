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
    height: 200,
    alignSelf: 'center',
    paddingHorizontal: 10,
    marginBottom: 20,
    overflow: 'hidden',
  },
  overlay: {
  position: 'absolute',
  top: 0,
  bottom: 0,
  left: 0,
  right: 0,
  backgroundColor: 'rgba(0, 0, 0, 0.52)',
  zIndex: 0,
},
header: {
  flexDirection: 'row',
  justifyContent: 'space-between',
  paddingTop: 10
},
cidade: {
  color: '#fff',
  fontSize: 24
},
subTitulo: {
  color: '#fff',
  alignSelf: 'center',
  fontSize: 48,
  paddingVertical: 20
}
 
});

export default estilo;