'use client';

import { joinBusinessWaitlist } from '@/services/apiWaitlist';
import { useWaitlistStore } from '@/store/waitlistStore';
import { useMutation } from '@tanstack/react-query';
import { toast } from 'react-hot-toast';

export function useJoinBusinessWaitlist() {
  const setShowJoinWaitlistSuccessful = useWaitlistStore(
    (state) => state.setShowJoinWaitlistSuccessful,
  );
  const {
    mutate: joinWaitlist,
    isPending: isJoiningWaitlist,
    data: waitlistMessage,
    isSuccess,
  } = useMutation({
    mutationFn: joinBusinessWaitlist,
    onSuccess: (data) => {
      toast.success('Joined business waitlist successfully');
      setShowJoinWaitlistSuccessful(true);
    },
    onError: (err) => toast.error(err.detail),
  });

  return { isJoiningWaitlist, joinWaitlist, waitlistMessage, isSuccess };
}
