import { useInfiniteQuery } from '@tanstack/react-query';
import { peopleApi } from '../services/api';
import { DEFAULT_PER_PAGE } from '../constants/config';

export const useRecommendedPeople = () => {
  return useInfiniteQuery({
    queryKey: ['recommendedPeople'],
    queryFn: ({ pageParam = 1 }) =>
      peopleApi.getRecommended(pageParam, DEFAULT_PER_PAGE),
    getNextPageParam: (lastPage) => {
      const { current_page, last_page } = lastPage.data;
      return current_page < last_page ? current_page + 1 : undefined;
    },
    initialPageParam: 1,
  });
};
