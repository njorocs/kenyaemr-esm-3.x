import { useConfig } from '@openmrs/esm-framework';
import { ExpressWorkflowConfig } from '../../config-schema';
import { useQueueEntries } from '../../hooks/useServiceQueues';
import { Queue } from '../../types';

export const useTriageMetrics = (queue: Queue) => {
  const { queuStatusConceptUuids } = useConfig<ExpressWorkflowConfig>();
  const {
    queueEntries: awaitingQueueEntries,
    error: awaitingError,
    isLoading: awaitingIsLoading,
  } = useQueueEntries({ location: [queue?.location?.uuid], statuses: [queuStatusConceptUuids.waitingStatus] });
  const {
    queueEntries: finishedQueueEntries,
    error: finishedError,
    isLoading: finishedIsLoading,
  } = useQueueEntries({ location: [queue?.location?.uuid], statuses: [queuStatusConceptUuids.finishedStatus] });
  return {
    isLoading: awaitingIsLoading || finishedIsLoading,
    error: awaitingError || finishedError,
    awaitingCount: awaitingQueueEntries.length,
    finishedCount: finishedQueueEntries.length,
  };
};
