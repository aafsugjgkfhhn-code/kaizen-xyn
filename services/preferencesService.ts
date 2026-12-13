import AsyncStorage from '@react-native-async-storage/async-storage';
import { Language } from '@/constants/i18n';
export interface Preferences { language:Language; volume:number; muted:boolean; slideshow:boolean; appearance:'shadow'|'crimson' }
export const defaultPreferences:Preferences={language:'ar',volume:0.5,muted:false,slideshow:true,appearance:'shadow'};
export async function loadPreferences():Promise<Preferences>{try {const value=await AsyncStorage.getItem('kaizen-preferences');return value?{...defaultPreferences,...JSON.parse(value)}:defaultPreferences;}catch{return defaultPreferences;}}
export async function savePreferences(value:Preferences){await AsyncStorage.setItem('kaizen-preferences',JSON.stringify(value));}
