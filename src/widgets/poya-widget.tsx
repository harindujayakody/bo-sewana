import { Column, Text } from '@expo/ui/jetpack-compose';
import {
  background,
  cornerRadius,
  fillMaxSize,
  openURL,
  paddingAll,
} from '@expo/ui/jetpack-compose/modifiers';
import { createWidget } from 'expo-widgets';

import { POYA_DAYS } from '../data/poya';
import { formatPoyaDate } from '../lib/poya';

type Props = { days: { date: string; name: string; label: string }[] };

// Runs on its own, outside the app, so it can only use its props and what it declares itself.
// It redraws every hour (see plugins/with-widget-refresh.js) and finds the next Poya each time.
const PoyaWidget = ({ days }: Props) => {
  'widget';
  const ink = '#F8ECD4';
  const now = new Date();
  const today = Date.UTC(now.getFullYear(), now.getMonth(), now.getDate());
  const left = (date: string) => (Date.parse(`${date}T00:00:00Z`) - today) / 86400000;
  const next = days.find((day) => left(day.date) >= 0);
  const count = next ? left(next.date) : 0;

  return (
    <Column
      verticalArrangement="center"
      modifiers={[
        fillMaxSize(),
        background('#1F4A33'),
        cornerRadius(20),
        paddingAll(14),
        openURL('bosewana://poya'),
      ]}>
      <Text color={ink} style={{ fontSize: 24, fontWeight: 'bold' }}>
        {next ? `${next.name} පෝය` : 'පෝය දින'}
      </Text>
      <Text color={ink} style={{ fontSize: 34, fontWeight: 'bold' }}>
        {!next ? 'යෙදුම යාවත්කාලීන කරන්න' : count === 0 ? 'අද' : count === 1 ? 'හෙට' : `තව දින ${count}`}
      </Text>
      <Text color={ink} style={{ fontSize: 18 }}>
        {next ? next.label : ''}
      </Text>
    </Column>
  );
};

export default createWidget('PoyaWidget', PoyaWidget, {
  days: POYA_DAYS.map((poya) => ({ ...poya, label: formatPoyaDate(poya.date) })),
});
