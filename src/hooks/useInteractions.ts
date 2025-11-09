import { useMutation, useQueryClient } from '@tanstack/react-query';
import { peopleApi } from '../services/api';
import { useSetRecoilState } from 'recoil';
import { matchModalState } from '../store/atoms';

export const useInteractions = () => {
  const queryClient = useQueryClient();
  const setMatchModal = useSetRecoilState(matchModalState);

  const likeMutation = useMutation({
    mutationFn: (personId: number) => peopleApi.likePerson(personId),
    onSuccess: (response) => {
      // Invalidate queries to refresh data
      queryClient.invalidateQueries({ queryKey: ['recommendedPeople'] });
      queryClient.invalidateQueries({ queryKey: ['likedPeople'] });

      // Show match modal if it's a match
      if (response.data.is_match) {
        setMatchModal({
          visible: true,
          matchedPerson: response.data.target_person,
        });
      }
    },
  });

  const dislikeMutation = useMutation({
    mutationFn: (personId: number) => peopleApi.dislikePerson(personId),
    onSuccess: () => {
      // Invalidate queries to refresh data
      queryClient.invalidateQueries({ queryKey: ['recommendedPeople'] });
    },
  });

  return {
    likePerson: likeMutation.mutate,
    dislikePerson: dislikeMutation.mutate,
    isLiking: likeMutation.isPending,
    isDisliking: dislikeMutation.isPending,
  };
};
