import { useCallback } from 'react';
import * as Clipboard from 'expo-clipboard';
import { Linking } from 'react-native';
import { useAlert } from '@/template';
import { useKaizen } from '@/hooks/useKaizen';
export function useActions(){const {t,config}=useKaizen();const {showAlert}=useAlert();const copy=useCallback(async(value:string)=>{try{await Clipboard.setStringAsync(value);showAlert(t('copied'),t('copySuccess'));}catch(e){showAlert(t('error'),String(e));}},[t,showAlert]);const open=useCallback(async(value:string)=>{if(!/^https?:\/\//i.test(value)){showAlert(t('error'),t('noDiscord'));return;}try{await Linking.openURL(value);}catch(e){showAlert(t('error'),String(e));}},[t,showAlert]);const copyDiscord=async()=>{if(!config.discord_url){showAlert(t('noDiscord'));return;}try{await Clipboard.setStringAsync(config.discord_url);showAlert(t('copied'),config.discord_url);}catch(e){showAlert(t('error'),String(e));}};return {copy,open,copyDiscord};}
