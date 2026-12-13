import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useLocalSearchParams } from 'expo-router';
import { Screen } from '@/components/layout/Screen';
import { BrandHeader } from '@/components/layout/BrandHeader';
import { Button, Empty, ui } from '@/components/ui/Controls';
import { useKaizen } from '@/hooks/useKaizen';
import { useActions } from '@/hooks/useActions';
import { theme } from '@/constants/theme';
export default function ScriptDetail(){const {id}=useLocalSearchParams<{id:string}>();const {scripts,t,rtl,loading}=useKaizen();const {copy}=useActions();const script=scripts.find(s=>s.id===id);return <Screen full><BrandHeader back/>{script?<ScrollView style={styles.scroll} contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}><View style={styles.visual}><Ionicons name="code-slash" size={74} color={theme.colors.primary}/><Text style={styles.lua}>LUA · ROBLOX STUDIO</Text></View><Text style={[ui.tag,{textAlign:rtl?'right':'left'}]}>{script.featured?'SHADOW PICK':'SHADOW LIBRARY'}</Text><Text style={[ui.title,{textAlign:rtl?'right':'left'}]}>{script.title}</Text><Text style={[styles.description,{textAlign:rtl?'right':'left'}]}>{script.description}</Text><View style={ui.panel}><Text style={styles.note}>{t('studio')} · {new Date(script.created_at).toLocaleDateString(rtl?'ar':'en')}</Text><Button label="COPY SCRIPT" icon="copy-outline" onPress={()=>void copy(script.code)}/></View></ScrollView>:<Empty title={loading?t('loading'):t('noResults')}/>}</Screen>;}
const styles=StyleSheet.create({scroll:{flex:1},content:{padding:24,gap:24},visual:{height:220,borderRadius:24,borderWidth:1,borderColor:theme.colors.primaryDark,backgroundColor:theme.colors.glass,justifyContent:'center',alignItems:'center',gap:20},lua:{color:theme.colors.muted,fontSize:11,letterSpacing:2},description:{color:theme.colors.muted,fontSize:17,lineHeight:30},note:{color:theme.colors.muted,fontSize:11,letterSpacing:1}});
