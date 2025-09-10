import { InlineLoading } from '@carbon/react';
import React, { useState } from 'react';

import { useTranslation } from 'react-i18next';
import { useQueues } from '../../hooks/useServiceQueues';
import Card from '../../shared/cards/card.component';
import QueueTab from '../../shared/queue/queue-tab.component';
import styles from './mch.scss';
import { useConfig } from '@openmrs/esm-framework';
import { ExpressWorkflowConfig } from '../../config-schema';
import { Queue } from '../../types';
import { useTriageMetrics } from './mch.resource';

const MCHTriage: React.FC = () => {
  const { t } = useTranslation();
  const { queues, isLoading, error } = useQueues();
  const { queuStatusConceptUuids } = useConfig<ExpressWorkflowConfig>();
  const triageQueues = queues
    .filter(
      (queue) => queue.name.toLowerCase().includes('triage') && queue.location.display.toLowerCase().includes('mch'),
    )
    .sort((a, b) => a.name.localeCompare(b.name));
  const [currentQueue, setCurrentQueue] = useState<Queue>(triageQueues[0]);
  const { isLoading: isLoadingMetrics, awaitingCount, finishedCount } = useTriageMetrics(currentQueue);
  if (isLoading || isLoadingMetrics) {
    return <InlineLoading description={t('loadingQueues', 'Loading queues...')} />;
  }

  return (
    <div>
      <div className={styles.cards}>
        <Card title={t('patientInWaiting', 'Patient in waiting')} value={awaitingCount.toString()} />
        <Card title={t('patientAttended', 'Patient attended')} value={finishedCount.toString()} />
      </div>
      <QueueTab
        queues={triageQueues}
        filters={{ statuses: [queuStatusConceptUuids.waitingStatus] }}
        onQueueTabSelected={setCurrentQueue}
      />
    </div>
  );
};

export default MCHTriage;
