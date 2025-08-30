import React, { useState } from 'react';
import { View, Text, TextInput, Button, StyleSheet, ScrollView } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

const Stack = createNativeStackNavigator();

function FormScreen({ navigation }) {
  const [title, setTitle] = useState('');
  const [author, setAuthor] = useState('');
  const [isbn, setIsbn] = useState('');
  const [publishedYear, setPublishedYear] = useState('');
  const [genre, setGenre] = useState('');
  const [dateAdded, setDateAdded] = useState('');

  const handleSubmit = () => {
    navigation.navigate('Confirmation', {
      title,
      author,
      isbn,
      publishedYear,
      genre,
      dateAdded
    });
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.label}>Book Title:</Text>
      <TextInput style={styles.input} value={title} onChangeText={setTitle} />

      <Text style={styles.label}>Author:</Text>
      <TextInput style={styles.input} value={author} onChangeText={setAuthor} />

      <Text style={styles.label}>ISBN:</Text>
      <TextInput style={styles.input} value={isbn} onChangeText={setIsbn} />

      <Text style={styles.label}>Published Year:</Text>
      <TextInput
        style={styles.input}
        value={publishedYear}
        onChangeText={setPublishedYear}
        keyboardType="numeric"
      />

      <Text style={styles.label}>Genre:</Text>
      <TextInput style={styles.input} value={genre} onChangeText={setGenre} />

      <Text style={styles.label}>Date Added:</Text>
      <TextInput
        style={styles.input}
        value={dateAdded}
        onChangeText={setDateAdded}
        placeholder="YYYY-MM-DD"
      />

      <Button title="Submit" onPress={handleSubmit} />
    </ScrollView>
  );
}

function ConfirmationScreen({ route, navigation }) {
  const { title, author, isbn, publishedYear, genre, dateAdded } = route.params;

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Submission Successful!</Text>
      <Text>Title: {title}</Text>
      <Text>Author: {author}</Text>
      <Text>ISBN: {isbn}</Text>
      <Text>Published Year: {publishedYear}</Text>
      <Text>Genre: {genre}</Text>
      <Text>Date Added: {dateAdded}</Text>

      <Button title="Go Back" onPress={() => navigation.goBack()} />
    </View>
  );
}

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Form">
        <Stack.Screen name="Form" component={FormScreen} />
        <Stack.Screen name="Confirmation" component={ConfirmationScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  container: { flexGrow: 1, padding: 20, justifyContent: 'center' },
  label: { fontWeight: 'bold', marginTop: 10 },
  input: { borderWidth: 1, padding: 8, marginBottom: 10, borderRadius: 5 },
  header: { fontSize: 20, fontWeight: 'bold', marginBottom: 20 },
});
