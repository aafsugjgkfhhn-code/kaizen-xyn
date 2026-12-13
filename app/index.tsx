import { Redirect } from 'expo-router';
import { AuthRouter } from '@/template';
export default function Index(){return <AuthRouter loginRoute="/login"><Redirect href="/(tabs)"/></AuthRouter>;}
