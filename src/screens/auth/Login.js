import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
  Image,
} from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { authLogin } from '../../app/actions';
import { ROUTES } from '../../utils';

export default function Login({ navigation }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const dispatch = useDispatch();
  const { isLoading, error, data } = useSelector(state => state.auth);
  const token = data?.token || data?.access_token || data?.accessToken;

  const handleLogin = () => {
    console.log(' Login button pressed');
    console.log(' Username:', username);
    console.log(' Password:', password ? '***' : 'empty');
    
    if (!username || !password) {
      Alert.alert('Error', 'Please enter both username and password');
      return;
    }
    
    console.log(' Dispatching loginRequest action...');
    // Dispatch login action to connect to your web API
    dispatch(authLogin({ username, password }));
  };

  // Navigate to home on successful login
  React.useEffect(() => {
    console.log(' Redux state changed:', {
      isLoading,
      error,
      token: token ? '***' : null,
    });
    if (token) {
      console.log(' Token received, navigating to Home screen');
      Alert.alert('Success', "You're logged in!", [
        {
          text: 'OK',
          onPress: () => navigation.replace(ROUTES.HOME),
        },
      ]);
    }
  }, [token, isLoading, error, navigation]);

  // Show error alert
  React.useEffect(() => {
    if (error) {
      console.log(' Error received:', error);
      Alert.alert('Login Failed', error);
    }
  }, [error]);

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Image
          source={require('../../assets/download.png')}
          style={styles.logo}
          resizeMode="contain"
        />

        <Text style={styles.headerTitle}>Welcome Back</Text>
        <Text style={styles.subHeader}>Sign in to continue</Text>

        <View style={styles.inputContainer}>
          <Text style={styles.label}>Username</Text>
          <TextInput
            style={styles.input}
            placeholder="Enter your username"
            value={username}
            onChangeText={setUsername}
            autoCapitalize="none"
          />

          <Text style={styles.label}>Password</Text>
          <TextInput
            style={styles.input}
            placeholder="Enter your password"
            value={password}
            onChangeText={setPassword}
            secureTextEntry
          />
        </View>

        <TouchableOpacity
          style={styles.loginButton}
          onPress={handleLogin}
          disabled={isLoading}
        >
          <Text style={styles.loginButtonText}>
            {isLoading ? 'Logging in...' : 'Log In'}
          </Text>
        </TouchableOpacity>

        <View style={styles.footer}>
          <Text style={styles.footerText}>Don't have an account?</Text>
          <TouchableOpacity onPress={() => navigation.navigate('Register')}>
            <Text style={styles.linkText}> Sign Up</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 24,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#eef5eb',
  },
  card: {
    width: '100%',
    borderRadius: 20,
    paddingVertical: 32,
    paddingHorizontal: 24,
    backgroundColor: '#ffffff',
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 4 },
    elevation: 4,
  },
  logo: {
    width: 96,
    height: 96,
    alignSelf: 'center',
    marginBottom: 24,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: '700',
    color: '#2f3b2f',
    textAlign: 'center',
    marginBottom: 4,
  },
  subHeader: {
    fontSize: 14,
    color: '#76827a',
    textAlign: 'center',
    marginBottom: 32,
  },
  inputContainer: {
    marginBottom: 24,
  },
  label: {
    fontSize: 13,
    color: '#4f5b55',
    marginBottom: 6,
  },
  input: {
    backgroundColor: '#f5f7f4',
    paddingHorizontal: 14,
    paddingVertical: 12,
    borderRadius: 10,
    marginBottom: 14,
    borderWidth: 1,
    borderColor: '#d4ddd3',
    fontSize: 14,
  },
  loginButton: {
    backgroundColor: '#4c7c3a',
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: 'center',
  },
  loginButtonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '600',
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 20,
  },
  footerText: {
    color: '#6b756f',
    fontSize: 13,
  },
  linkText: {
    color: '#2f7b48',
    fontWeight: '600',
    fontSize: 13,
  },
});
