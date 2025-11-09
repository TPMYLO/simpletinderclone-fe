import { useQuery } from '@tanstack/react-query';
import { peopleApi } from '../services/api';

export const useLikedPeople = () => {
  return useQuery({
    queryKey: ['likedPeople'],
    queryFn: () => peopleApi.getLiked(),
  });
};
