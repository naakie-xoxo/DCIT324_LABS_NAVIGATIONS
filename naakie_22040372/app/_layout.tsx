import { Stack } from 'expo-router';
import { createContext, ReactNode, useContext, useState } from 'react';

export type Profile = { name: string; index: string; programme: string; level: string; bio: string };
type ProfileContextValue = { profile: Profile; updateProfile: (profile: Profile) => void };
const ProfileContext = createContext<ProfileContextValue | undefined>(undefined);
const defaultProfile: Profile = { name: 'Naakie', index: '22040372', programme: 'Statistics & CS', level: '300', bio: 'UG Student' };

export function useProfile() {
  const context = useContext(ProfileContext);
  if (!context) throw new Error('useProfile must be used inside ProfileProvider');
  return context;
}

export default function RootLayout() {
  const [profile, updateProfile] = useState<Profile>(defaultProfile);
  return <ProfileContext.Provider value={{ profile, updateProfile }}><Stack><Stack.Screen name="index" options={{ title: 'Campus Connect' }} /><Stack.Screen name="(drawer)" options={{ headerShown: false }} /><Stack.Screen name="edit-profile" options={{ title: 'Edit Profile', presentation: 'modal' }} /></Stack></ProfileContext.Provider>;
}
