import { ReactNode } from 'react';
import { ActivityIndicator, KeyboardAvoidingView, Platform, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Redirect } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useAuth } from '@/template';
import { useKaizen } from '@/hooks/useKaizen';
import { theme } from '@/constants/theme';
import { Button } from '@/components/ui/Controls';
interface ScreenProps { children:ReactNode; full?:boolean; keyboard?:boolean; protected?:boolean }
export function Screen({children,full=false,keyboard=false,protected:guard=true}:ScreenProps){const {user,loading:authLoading}=useAuth();const {preferences,error,t,reload}=useKaizen();if(guard&&authLoading)return <View style={styles.loading}><ActivityIndicator color={theme.colors.primary}/></View>;if(guard&&!user)return <Redirect href="/"/>;return <SafeAreaView edges={full?['top','bottom']:['top']} style={[styles.root,preferences.appearance==='crimson'?styles.crimson:null]}><StatusBar style="light"/><KeyboardAvoidingView behavior={Platform.OS==='ios'?'padding':'height'} enabled={keyboard} style={styles.root}><View style={styles.container}>{error&&guard?<View style={styles.error}><Text numberOfLines={2} style={styles.errorText}>{error}</Text><Button label={t('retry')} secondary compact onPress={()=>void reload()}/></View>:null}{children}</View></KeyboardAvoidingView></SafeAreaView>;}
const styles=StyleSheet.create({root:{flex:1,backgroundColor:theme.colors.bg},crimson:{backgroundColor:theme.colors.primaryDark},container:{flex:1,width:'100%',maxWidth:960,alignSelf:'center'},loading:{flex:1,backgroundColor:theme.colors.bg,justifyContent:'center',alignItems:'center'},error:{backgroundColor:theme.colors.surface,padding:16,gap:8},errorText:{color:theme.colors.primary,fontSize:14}});
