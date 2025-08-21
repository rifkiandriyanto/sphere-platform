// src/hooks/useBuyerDiscovery.ts
import { useState, useMemo } from 'react';
import { buyerProfiles, BuyerProfile } from '@/lib/data/buyers';

export const useBuyerDiscovery = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [likedIds, setLikedIds] = useState<number[]>([]);
  const [passedIds, setPassedIds] = useState<number[]>([]);

  const currentProfile = useMemo(() => 
    currentIndex < buyerProfiles.length ? buyerProfiles[currentIndex] : null,
    [currentIndex]
  );

  const nextProfile = () => {
    setCurrentIndex(prev => prev + 1);
  };

  const handleLike = () => {
    if (currentProfile) {
      setLikedIds(prev => [...prev, currentProfile.id]);
      nextProfile();
    }
  };

  const handlePass = () => {
    if (currentProfile) {
      setPassedIds(prev => [...prev, currentProfile.id]);
      nextProfile();
    }
  };
  
  const matchedProfiles = useMemo(() => 
    buyerProfiles.filter(p => likedIds.includes(p.id)),
    [likedIds]
  );

  const reset = () => setCurrentIndex(0);

  return {
    currentProfile,
    matchedProfiles,
    handleLike,
    handlePass,
    isDiscoveryComplete: !currentProfile,
    reset,
  };
};
