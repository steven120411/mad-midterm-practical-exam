import { View, Text, StyleSheet } from 'react-native';

function SongOne() {
  const play = 3;

  return (
    <View>
      <Text style={styles.title}>Mundo</Text>
      <Text style={styles.artist}>IV Spades</Text>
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

export default SongOne;