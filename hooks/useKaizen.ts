import { useContext } from 'react';
import { KaizenContext } from '@/contexts/KaizenContext';
import { words, WordKey } from '@/constants/i18n';
export function useKaizen(){const context=useContext(KaizenContext);if(!context)throw new Error('useKaizen must be inside KaizenProvider');const rtl=context.preferences.language==='ar';return {...context,rtl,t:(key:WordKey)=>words[context.preferences.language][key]};}
