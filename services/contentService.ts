import { getSupabaseClient } from '@/template';
import { Platform } from 'react-native';
import * as FileSystem from 'expo-file-system';
import { decode } from 'base64-arraybuffer';
export interface Script { id:string; title:string; description:string; code:string; featured:boolean; created_at:string }
export interface Video { id:string; title:string; description:string; url:string; thumbnail:string; category:string; created_at:string }
export interface Background { id:string; url:string; active:boolean; created_at:string }
export interface Config { discord_url:string; music_url:string }
export type ContentTable = 'kaizen_scripts' | 'kaizen_videos' | 'kaizen_backgrounds' | 'kaizen_config';
export async function resolveMedia(url:string):Promise<string> {
 if (!url.startsWith('storage:')) return url;
 const {data,error} = await getSupabaseClient().storage.from('kaizen-media').createSignedUrl(url.slice(8),3600);
 if(error) throw new Error(error.message); return data.signedUrl;
}
export async function fetchContent() {
 const client=getSupabaseClient();
 const results=await Promise.all([client.from('kaizen_scripts').select('*').order('created_at',{ascending:false}),client.from('kaizen_videos').select('*').order('created_at',{ascending:false}),client.from('kaizen_backgrounds').select('*').order('created_at',{ascending:false}),client.from('kaizen_config').select('*').eq('id',1).single(),client.rpc('kaizen_is_owner')]);
 for(const result of results) if(result.error) throw new Error(result.error.message);
 const videos=await Promise.all((results[1].data as unknown as Video[]).map(async v=>({...v, url:await resolveMedia(v.url),thumbnail:await resolveMedia(v.thumbnail)})));
 const backgrounds=await Promise.all((results[2].data as unknown as Background[]).map(async b=>({...b,url:await resolveMedia(b.url)})));
 const config=results[3].data as unknown as Config;
 return {scripts:results[0].data as unknown as Script[],videos,backgrounds,config:{...config,music_url:await resolveMedia(config.music_url)},isOwner:results[4].data===true};
}
export async function saveContent(table:ContentTable,values:Record<string,unknown>,id?:string) {
 const client=getSupabaseClient();
 const result=id ? await client.from(table).update(values).eq('id',id) : await client.from(table).insert(values);
 if(result.error) throw new Error(result.error.message);
}
export async function deleteContent(table:ContentTable,id:string) { const {error}=await getSupabaseClient().from(table).delete().eq('id',id); if(error) throw new Error(error.message); }
export async function uploadMedia(uri:string,mime:string,name:string) {
 let body:ArrayBuffer|Blob;
 if(Platform.OS==='web') {const response=await fetch(uri);body=await response.blob();}
 else {const base64=await FileSystem.readAsStringAsync(uri,{encoding:FileSystem.EncodingType.Base64});body=decode(base64);}
 const path=`${Date.now()}-${Math.random().toString(36).slice(2)}-${name.replace(/[^a-zA-Z0-9._-]/g,'_')}`;
 const {error}=await getSupabaseClient().storage.from('kaizen-media').upload(path,body,{contentType:mime});
 if(error) throw new Error(error.message);return `storage:${path}`;
}
