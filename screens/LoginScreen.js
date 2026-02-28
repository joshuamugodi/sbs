import React, { useState } from 'react';
import { View, StyleSheet, Dimensions } from 'react-native';
import { Button, Text, ActivityIndicator, Surface } from 'react-native-paper';
import { makeRedirectUri, useAuthRequest } from 'expo-auth-session';
import { SafeAreaView } from 'react-native-safe-area-context';
import { auth } from '../firebaseConfig';
import { GoogleAuthProvider, signInWithCredential } from 'firebase/auth';
import { useTheme } from '../theme/ThemeContext';
import { Ionicons } from '@expo/vector-icons';

const { width, height } = Dimensions.get('window');

// Replace with your Google OAuth Client ID from Google Cloud
const GOOGLE_CLIENT_ID = '790989837083-l7elduog43anirpjvcvou666b3ij529c.apps.googleusercontent.com';

const discovery = {
  authorizationEndpoint: 'https://accounts.google.com/o/oauth2/v2/auth',
  tokenEndpoint: 'https://www.googleapis.com/oauth2/v4/token',
  revocationEndpoint: 'https://oauth2.googleapis.com/revoke',
};

const LoginScreen = ({ navigation }) => {
  const [loading, setLoading] = useState(false);
  const { theme, isDarkMode, toggleTheme } = useTheme();

  const [request, response, promptAsync] = useAuthRequest(
    {
      clientId: GOOGLE_CLIENT_ID,
      scopes: ['profile', 'email'],
      redirectUri: makeRedirectUri({
        scheme: undefined,
        path: 'oauthredirect',
      }),
      responseType: 'token',
      extraParams: {
        // Optional: force consent screen for testing
        prompt: 'consent',
      },
    },
    discovery
  );

  React.useEffect(() => {
    if (response?.type === 'success') {
      const { access_token } = response.params;
      if (access_token) {
        // Create Firebase credential from Google access token
        const credential = GoogleAuthProvider.credential(null, access_token);
        signInWithCredential(auth, credential)
          .then(() => {
            navigation.replace('Home');
          })
          .catch((err) => {
            console.error('Firebase sign-in error:', err);
            // Fallback: still navigate to Home even if Firebase fails
            navigation.replace('Home');
          });
      }
    } else if (response?.type === 'error') {
      console.error('OAuth error:', response.error);
      setLoading(false);
    }
  }, [response, navigation]);

  const signInWithGoogle = async () => {
    if (!request) {
      console.error('Auth request not ready');
      return;
    }
    setLoading(true);
    await promptAsync();
  };

  const fallbackSignIn = () => {
    navigation.replace('Home');
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <View style={styles.content}>
        <Surface style={[styles.logoContainer, { backgroundColor: theme.colors.surface }]} elevation={4}>
          <Ionicons name="school" size={80} color={theme.colors.primary} />
          <Text style={[styles.title, { color: theme.colors.onSurface }]}>SBS App</Text>
          <Text style={[styles.subtitle, { color: theme.colors.onSurfaceVariant }]}>
            Student Business Services
          </Text>
        </Surface>

        <View style={styles.buttonContainer}>
          {loading ? (
            <View style={styles.loadingContainer}>
              <ActivityIndicator size="large" color={theme.colors.primary} />
              <Text style={[styles.loadingText, { color: theme.colors.onSurface }]}>
                Signing in...
              </Text>
            </View>
          ) : (
            <>
              <Button
                mode="contained"
                onPress={signInWithGoogle}
                disabled={!request}
                style={styles.googleButton}
                contentStyle={styles.buttonContent}
                icon="google"
              >
                Sign in with Google
              </Button>
              
              <Button
                mode="outlined"
                onPress={fallbackSignIn}
                style={styles.fallbackButton}
                contentStyle={styles.buttonContent}
              >
                Continue without auth
              </Button>
            </>
          )}
        </View>

        <View style={styles.themeToggleContainer}>
          <Button
            mode="text"
            onPress={toggleTheme}
            icon={isDarkMode ? "white-balance-sunny" : "moon-waning-crescent"}
            labelStyle={{ color: theme.colors.onSurfaceVariant }}
          >
            {isDarkMode ? "Light Mode" : "Dark Mode"}
          </Button>
        </View>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 24,
  },
  logoContainer: {
    borderRadius: 24,
    padding: 32,
    alignItems: 'center',
    marginBottom: 48,
    width: width * 0.8,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    marginTop: 16,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 16,
    marginTop: 8,
    textAlign: 'center',
  },
  buttonContainer: {
    width: '100%',
    maxWidth: 320,
    gap: 16,
  },
  googleButton: {
    paddingVertical: 8,
  },
  fallbackButton: {
    paddingVertical: 8,
  },
  buttonContent: {
    paddingVertical: 12,
  },
  loadingContainer: {
    alignItems: 'center',
    paddingVertical: 24,
  },
  loadingText: {
    marginTop: 16,
    fontSize: 16,
  },
  themeToggleContainer: {
    position: 'absolute',
    bottom: 32,
    right: 24,
  },
});

export default LoginScreen;