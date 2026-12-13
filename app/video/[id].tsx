import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { useLocalSearchParams } from 'expo-router';
import { Screen } from '@/components/layout/Screen';
import { BrandHeader } from '@/components/layout/BrandHeader';
import { VideoPlayer } from '@/components/feature/VideoPlayer';
import { Button, Empty, ui } from '@/components/ui/Controls';
import { useKaizen } from '@/hooks/useKaizen';
import { useActions } from '@/hooks/useActions';
export default function VideoDetail(){const {id}=useLocalSearchParams<{id:string}>();const {videos,t,rtl,loading}=useKaizen();const {open}=useActions();const video=videos.find(v=>v.id===id);const external=video?/youtu\.be|youtube\.com/.test(video.url):false;return <Screen full><BrandHeader back/>{video?<ScrollView style={styles.scroll} contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>{external?<Button label={t('openVideo')} onPress={()=>void open(video.url)}/>:<VideoPlayer url={video.url}/>}<Text style={[ui.tag,{textAlign:rtl?'right':'left'}]}>{video.category}</Text><Text style={[ui.title,{textAlign:rtl?'right':'left'}]}>{video.title}</Text><Text style={[ui.subtitle,{textAlign:rtl?'right':'left'}]}>{video.description}</Text><View style={ui.panel}><Text style={ui.subtitle}>{t('videoHint')}</Text></View></ScrollView>:<Empty title={loading?t('loading'):t('empty')}/>}</Screen>;}
const styles=StyleSheet.create({scroll:{flex:1},content:{padding:24,gap:24}});
