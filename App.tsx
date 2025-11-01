import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  Button,
  Alert,
  StyleSheet,
  Platform,
  ScrollView,
} from 'react-native';
import { Picker } from '@react-native-picker/picker';
import DateTimePicker from '@react-native-community/datetimepicker';
import CheckBox from '@react-native-community/checkbox';
import Slider from '@react-native-community/slider';
import firestore from '@react-native-firebase/firestore';

const Forms = () => {
  const [name, setName] = useState('');
  const [lastname, setLastname] = useState('');
  const [password, setPassword] = useState('');
  const [email, setEmail] = useState('');
  const [gender, setGender] = useState('Male');
  const [course, setCourse] = useState('');
  const [dob, setDob] = useState(new Date());
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [age, setAge] = useState(18);
  const [agree, setAgree] = useState(false);

  const handleSubmit = async () => {
    if (!name || !lastname || !email || !course || !agree) {
      Alert.alert('Error', 'Please fill all fields and agree to terms.');
      return;
    }

    try {
      await firestore().collection('Users').add({
        name,
        lastname,
        password,
        email,
        gender,
        course,
        dob: dob.toISOString(),
        age,
        agreedToTerms: agree,
      });

      Alert.alert(
        'Submitted',
        `Name: ${name} ${lastname}\nEmail: ${email}\nGender: ${gender}\nCourse: ${course}\nDOB: ${dob.toDateString()}\nAge: ${age}`
      );
    } catch (error) {
      console.error('Firestore error:', error);
      Alert.alert('Submission Failed', error.message || 'Something went wrong.');
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Student Registration Form</Text>

      <TextInput
        style={styles.input}
        placeholder="First Name"
        value={name}
        onChangeText={setName}
      />
      <TextInput
        style={styles.input}
        placeholder="Last Name"
        value={lastname}
        onChangeText={setLastname}
      />
      <TextInput
        style={styles.input}
        placeholder="Create Password"
        value={password}
        onChangeText={setPassword}
        secureTextEntry
      />
      <TextInput
        style={styles.input}
        placeholder="Email Address"
        value={email}
        keyboardType="email-address"
        onChangeText={setEmail}
      />

      <Text style={styles.label}>Gender:</Text>
      <View style={styles.radioContainer}>
        <Button
          title="Male"
          onPress={() => setGender('Male')}
          color={gender === 'Male' ? 'blue' : 'gray'}
        />
        <Button
          title="Female"
          onPress={() => setGender('Female')}
          color={gender === 'Female' ? 'blue' : 'gray'}
        />
      </View>

      <Text style={styles.label}>Select Course:</Text>
      <Picker
        selectedValue={course}
        onValueChange={(itemValue) => setCourse(itemValue)}
        style={styles.picker}
      >
        <Picker.Item label="-- Select --" value="" />
        <Picker.Item label="Computer Science" value="CS" />
        <Picker.Item label="Electronics" value="EC" />
        <Picker.Item label="Mechanical" value="ME" />
      </Picker>

      <Text style={styles.label}>Date of Birth:</Text>
      <Button title={dob.toDateString()} onPress={() => setShowDatePicker(true)} />
      {showDatePicker && (
        <DateTimePicker
          value={dob}
          mode="date"
          display="default"
          onChange={(event, selectedDate) => {
            setShowDatePicker(Platform.OS === 'ios');
            if (selectedDate) setDob(selectedDate);
          }}
        />
      )}

      <Text style={styles.label}>Age: {age}</Text>
      <Slider
        minimumValue={10}
        maximumValue={60}
        step={1}
        value={age}
        onValueChange={(value) => setAge(value)}
        style={{ width: '100%', height: 40 }}
      />

      <View style={styles.checkboxContainer}>
        <CheckBox value={agree} onValueChange={setAgree} />
        <Text style={styles.label}>I agree to the terms & conditions</Text>
      </View>

      <Button title="Submit" onPress={handleSubmit} />
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 20,
    paddingBottom: 40,
    backgroundColor: '#f5f5f5',
    flexGrow: 1,
  },
  title: {
    fontSize: 22,
    marginBottom: 20,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  input: {
    height: 45,
    borderColor: '#aaa',
    borderWidth: 1,
    marginBottom: 15,
    paddingHorizontal: 10,
    borderRadius: 5,
    backgroundColor: '#fff',
  },
  label: {
    marginVertical: 10,
    fontSize: 16,
  },
  radioContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: 15,
  },
  picker: {
    backgroundColor: '#fff',
    marginBottom: 15,
  },
  checkboxContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 15,
  },
});

export default Forms;