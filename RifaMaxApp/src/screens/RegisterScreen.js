// src/screens/RegisterScreen.js - Tela de cadastro básica
import React, {useState} from 'react';
import {View, Text, TextInput, TouchableOpacity, StyleSheet, ScrollView, Alert} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';

const RegisterScreen = ({navigation}) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');

  const handleRegister = () => {
    Alert.alert('Sucesso', 'Cadastro realizado com sucesso!');
    navigation.navigate('Login');
  };

  return (
    <LinearGradient colors={['#667eea', '#764ba2']} style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollView}>
        <Text style={styles.title}>Criar Conta</Text>
        <View style={styles.form}>
          <TextInput style={styles.input} placeholder="Nome completo" value={name} onChangeText={setName} />
          <TextInput style={styles.input} placeholder="Email" value={email} onChangeText={setEmail} keyboardType="email-address" />
          <TextInput style={styles.input} placeholder="Telefone" value={phone} onChangeText={setPhone} keyboardType="phone-pad" />
          <TextInput style={styles.input} placeholder="Senha" value={password} onChangeText={setPassword} secureTextEntry />
          <TouchableOpacity style={styles.button} onPress={handleRegister}>
            <Text style={styles.buttonText}>Cadastrar</Text>
          </TouchableOpacity>
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <Text style={styles.linkText}>Já tem conta? Entrar</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  container: {flex: 1},
  scrollView: {flexGrow: 1, justifyContent: 'center', padding: 20},
  title: {fontSize: 32, fontWeight: 'bold', color: '#FFFFFF', marginBottom: 40, textAlign: 'center'},
  form: {backgroundColor: '#FFFFFF', borderRadius: 20, padding: 24},
  input: {backgroundColor: '#F5F5F5', borderRadius: 12, padding: 16, marginBottom: 16, fontSize: 16},
  button: {backgroundColor: '#FF3366', borderRadius: 12, padding: 16, alignItems: 'center', marginTop: 8},
  buttonText: {color: '#FFFFFF', fontSize: 16, fontWeight: 'bold'},
  linkText: {color: '#667eea', fontSize: 14, textAlign: 'center', marginTop: 16},
});

export default RegisterScreen;
