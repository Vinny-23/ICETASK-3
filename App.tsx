import { StatusBar } from 'expo-status-bar';
import { Alert, StyleSheet, Text, View, Button } from 'react-native';
import { TextInput } from 'react-native';
import { useState } from 'react';

export default function App() {
  const [age, setAge] = useState('');
  const [name, setName] = useState('');
  const [movieChoice, setMovieChoice] = useState('');
  const [selectedMovie, setSelectedMovie] = useState<{ title: string; genre: string } | null>(null);
  const [isOver21, setIsOver21] = useState(false);

  const movies = [
    { title: 'M3GAN 2.0', genre: 'Sci-Fi' },
    { title: 'I know what you did last summer', genre: 'Horror' },
    { title: 'Moana 2', genre: 'Animation' },
    { title: 'Bride Hard', genre: 'Crime' },
    { title: 'F+', genre: 'Comedy' },
  ];
  const handleAgeSubmit = () => {
    const numericAge = parseInt(age, 10);
    if (isNaN(numericAge) || numericAge < 18) {
      alert('You must be at least 18 years old to watch this movie.');
      return;
    }
    // You can add logic here for users 18 or older
    setIsOver21(true);
  }
  const handleMovieChoice = () => {
    const choice = parseInt(movieChoice);
    if (isNaN(choice) || choice < 1 || choice > movies.length) {
      Alert.alert("Invalid Choice", "Please select a valid movie number.");
      return;
    }
    setSelectedMovie(movies[choice - 1]);
  };
  return (
    <View style={styles.container}>
      {!isOver21 ? (
        <>
        <Text style={styles.header}>Enter Your Age</Text>
        <TextInput
        style={styles.input}
        keyboardType="numeric"
        value={age}
        onChangeText={setAge}
        placeholder="Enter your age"
        />
        <Button title="Submit Age" onPress={handleAgeSubmit} />
        </>
      ) : selectedMovie ? (
        <View>
          <Text style={styles.header}>Movie Details</Text>
          <TextInput
          style={styles.input}
          keyboardType="numeric"
          value={movieChoice}
          onChangeText={setMovieChoice}
          placeholder="Movie number"
          />
          <Button title="Submit Movie Choice" onPress={handleMovieChoice} />
          {selectedMovie && (
            <Text style={styles.result}>You picked: {selectedMovie.title} ({selectedMovie.genre})</Text>}
        </View>
      ) : (
        <StatusBar style="auto" />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 10,
    marginBottom: 10,
    borderRadius: 5,
    width: '100%',
    textAlign: 'center',
  },
  header: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
  },
  result: {
    marginTop: 20,
    fontSize: 18,
    fontWeight: "bold",
  },
});
// (Removed custom useState implementation to use React's useState)

