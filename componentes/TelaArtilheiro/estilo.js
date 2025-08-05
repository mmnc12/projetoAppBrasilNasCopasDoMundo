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
  backgroundColor: 'rgba(0, 0, 0, 0.4)',
  zIndex: 0,
},
header: {
  flexDirection: 'row',
  justifyContent: 'space-between'
},
nome: {
  color: '#fff',
  fontSize: 24
},
nGol: {
  color: '#fff',
  backgroundColor: '#08216dff',
  padding: 5,
  borderRadius: 15,
  fontSize: 16,
  marginTop: 10
},
ano: {
  position: 'absolute',
  bottom: 0,           
  // right: 10,            
  color: '#fff',
  fontSize: 12,
  textAlign: 'center',
  backgroundColor: '#00905b',
  width: 350
}
  
});

export default estilo;