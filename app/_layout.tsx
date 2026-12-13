import { Stack } from 'expo-router';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { AlertProvider, AuthProvider } from '@/template';
import { KaizenProvider } from '@/contexts/KaizenContext';
import { theme } from '@/constants/theme';
export default function RootLayout(){return <AlertProvider><SafeAreaProvider><AuthProvider><KaizenProvider><Stack screenOptions={{headerShown:false,contentStyle:{backgroundColor:theme.colors.bg},animation:'fade'}}><Stack.Screen name="index"/><Stack.Screen name="login"/><Stack.Screen name="(tabs)"/><Stack.Screen name="script/[id]"/><Stack.Screen name="video/[id]"/><Stack.Screen name="admin"/></Stack></KaizenProvider></AuthProvider></SafeAreaProvider></AlertProvider>;}