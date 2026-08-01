import { View, Text, StyleSheet } from 'react-native';

function SongTwo() {
  const play = 3;

  return (
    <View>
      <Text style={styles.title}>BakitBaIkaw</Text>
      <Text style={styles.artist}>MichaelPangilinan</Text>
      <Text style={styles.artist}>{play * 3}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  title: {
    color: '#f4f4f4',
    fontWeight: 'bold',
  },
  artist: {
    color: '#b3b3b3',
  },
});

export default SongTwo;