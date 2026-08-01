import { View, StyleSheet } from 'react-native';
import SongOne from './SongOne';
import SongTwo from './SongTwo';
import SongThree from './SongThree';
import Divider from './Divider';

function SongList() {
  return (
    <View>
      <View style={styles.songCard}>
        <SongOne />
      </View>
      <Divider />
      <View style={styles.songCard}>
        <SongTwo />
      </View>
      <Divider />
      <View style={styles.songCard}>
        <SongThree />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  songCard: {
    borderWidth: 1,
    borderRadius: 8,
    padding: 12,
    marginVertical: 8,
    borderColor: '#333',
  },
});

export default SongList;