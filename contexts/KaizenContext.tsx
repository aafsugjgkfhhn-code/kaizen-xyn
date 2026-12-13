import { createContext, useCallback, useEffect, useRef, useState, ReactNode } from 'react';
import { Audio } from 'expo-av';
import { useAuth } from '@/template';
import { Background, Config, ContentTable, Script, Video, fetchContent, saveContent, deleteContent } from '@/services/contentService';
import { Preferences, defaultPreferences, loadPreferences, savePreferences } from '@/services/preferencesService';
interface KaizenState { scripts:Script[]; videos:Video[]; backgrounds:Background[]; config:Config; isOwner:boolean; loading:boolean; error:string; preferences:Preferences; playing:boolean; audioError:string; reload:()=>Promise<void>; save:(table:ContentTable,values:Record<string,unknown>,id?:string)=>Promise<void>; remove:(table:ContentTable,id:string)=>Promise<void>; setPreference:<K extends keyof Preferences>(key:K,value:Preferences[K])=>void; toggleMusic:()=>Promise<void> }
export const KaizenContext=createContext<KaizenState|undefined>(undefined);
export function KaizenProvider({children}:{children:ReactNode}) {
 const {user}=useAuth();
 const [content,setContent]=useState<{scripts:Script[];videos:Video[];backgrounds:Background[];config:Config;isOwner:boolean}>({scripts:[],videos:[],backgrounds:[],config:{discord_url:'',music_url:''},isOwner:false});
 const [loading,setLoading]=useState(true);const [error,setError]=useState('');const [preferences,setPreferences]=useState(defaultPreferences);const [ready,setReady]=useState(false);const [playing,setPlaying]=useState(false);const [audioError,setAudioError]=useState('');
 const sound=useRef<Audio.Sound|null>(null);const audioBusy=useRef(false);const request=useRef(0);
 useEffect(()=>{let alive=true;void loadPreferences().then(value=>{if(alive){setPreferences(value);setReady(true);}});return()=>{alive=false;};},[]);
 useEffect(()=>{if(ready) void savePreferences(preferences).catch(()=>{});},[preferences,ready]);
 const reload=useCallback(async()=>{const version=++request.current;if(!user){setContent({scripts:[],videos:[],backgrounds:[],config:{discord_url:'',music_url:''},isOwner:false});setLoading(false);return;}try {const value=await fetchContent();if(version===request.current){setContent(value);setError('');}}catch(e){if(version===request.current)setError(e instanceof Error?e.message:String(e));}finally {if(version===request.current)setLoading(false);}},[user?.id]);
 useEffect(()=>{setLoading(true);void reload();const timer=setInterval(()=>void reload(),20000);return()=>{clearInterval(timer);request.current++;};},[reload]);
 useEffect(()=>{const old=sound.current;sound.current=null;setPlaying(false);if(old)void old.unloadAsync();return()=>{const current=sound.current;sound.current=null;if(current)void current.unloadAsync();};},[content.config.music_url,user?.id]);
 useEffect(()=>{if(sound.current)void sound.current.setVolumeAsync(preferences.muted?0:preferences.volume).catch(()=>{});},[preferences.volume,preferences.muted]);
 const toggleMusic=useCallback(async()=>{if(audioBusy.current)return;if(!content.config.music_url){setAudioError('audioMissing');return;}audioBusy.current=true;try {setAudioError('');if(!sound.current){await Audio.setAudioModeAsync({playsInSilentModeIOS:true,staysActiveInBackground:false});const result=await Audio.Sound.createAsync({uri:content.config.music_url},{shouldPlay:true,isLooping:true,volume:preferences.muted?0:preferences.volume});sound.current=result.sound;setPlaying(true);}else if(playing){await sound.current.pauseAsync();setPlaying(false);}else {await sound.current.playAsync();setPlaying(true);}}catch(e){setAudioError(e instanceof Error?e.message:String(e));}finally {audioBusy.current=false;}},[playing,content.config.music_url,preferences.volume,preferences.muted]);
 const setPreference=useCallback(<K extends keyof Preferences>(key:K,value:Preferences[K])=>setPreferences(previous=>({...previous,[key]:value})),[]);
 const save=useCallback(async(table:ContentTable,values:Record<string,unknown>,id?:string)=>{if(!content.isOwner)throw new Error('Owner access required');await saveContent(table,values,id);await reload();},[content.isOwner,reload]);
 const remove=useCallback(async(table:ContentTable,id:string)=>{if(!content.isOwner)throw new Error('Owner access required');await deleteContent(table,id);await reload();},[content.isOwner,reload]);
 return <KaizenContext.Provider value={{...content,loading,error,preferences,playing,audioError,reload,save,remove,setPreference,toggleMusic}}>{children}</KaizenContext.Provider>;
}
