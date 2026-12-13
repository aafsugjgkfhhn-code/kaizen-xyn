import { useEffect, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { VideoView, useVideoPlayer } from 'expo-video';
import { theme } from '@/constants/theme';
interface VideoPlayerProps { url:string }
export function VideoPlayer({url}:VideoPlayerProps){const [error,setError]=useState('');const player=useVideoPlayer(url,instance=>{instance.loop=false;});useEffect(()=>{const listener=player.addListener('statusChange',event=>{if(event.status==='error')setError(event.error?.message||'Video playback error');else setError('');});return()=>listener.remove();},[player]);return <View style={styles.frame}><VideoView player={player} style={styles.video} nativeControls allowsFullscreen allowsPictureInPicture contentFit="contain"/>{error?<Text style={styles.error}>{error}</Text>:null}</View>;}
const styles=StyleSheet.create({frame:{backgroundColor:theme.colors.surface,borderRadius:16,overflow:'hidden',borderWidth:1,borderColor:theme.colors.border},video:{width:'100%',aspectRatio:16/9},error:{padding:16,color:theme.colors.primary,fontSize:14,lineHeight:24}});
