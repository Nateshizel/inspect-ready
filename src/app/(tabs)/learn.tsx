import Ionicons from '@expo/vector-icons/Ionicons';
import { router } from 'expo-router';
import { useState } from 'react';
import { View } from 'react-native';
import { Card, Row, Screen, Txt, PageHeader, SearchField } from '@/components/ui';
import { CATEGORIES, lessonKey, whereText } from '@/data/lessons';
import { useApp, useTheme } from '@/state/AppState';

export default function Learn() {
  const { c } = useTheme();
  const { progress } = useApp();
  const [q, setQ] = useState('');
  const query = q.trim().toLowerCase();
  const matches = query
    ? CATEGORIES.flatMap((cat) => cat.lessons.filter((l) => l.title.toLowerCase().includes(query) || l.simple.toLowerCase().includes(query)).map((l) => ({ cat, l })))
    : [];

  return (
    <Screen>
      <PageHeader title="Learn" sub="73 short lessons in 12 groups. Simple words first, then what the inspector checks." />
      <SearchField label="Search lessons" value={q} onChangeText={setQ} placeholder="Search a standard, like Window" />

      {query ? (
        matches.length ? (
          matches.map(({ cat, l }) => (
            <Card key={lessonKey(cat.id, l.id)} onPress={() => router.push(`/lesson/${cat.id}/${l.id}`)}>
              <Txt weight="600">{l.title}</Txt>
              <Txt size={12} muted>{cat.name} · {whereText(l.areas)}</Txt>
            </Card>
          ))
        ) : (
          <Txt muted>No lessons match "{q}".</Txt>
        )
      ) : (
        CATEGORIES.map((cat) => {
          const d = cat.lessons.filter((l) => progress.done[lessonKey(cat.id, l.id)]).length;
          const full = d === cat.lessons.length;
          return (
            <Card key={cat.id} onPress={() => router.push(`/category/${cat.id}`)} accessibilityLabel={`${cat.name}, ${d} of ${cat.lessons.length} done`}>
              <Row gap={12}>
                <View style={{ width: 40, height: 40, borderRadius: 12, backgroundColor: full ? c.primary : c.tint, alignItems: 'center', justifyContent: 'center' }}>
                  <Txt weight="700" color={full ? c.onPrimary : c.primary}>{cat.id + 1}</Txt>
                </View>
                <View style={{ flex: 1 }}>
                  <Txt weight="600">{cat.name}</Txt>
                  <Txt size={12} muted>{cat.blurb}</Txt>
                </View>
                <View style={{ alignItems: 'flex-end', gap: 2 }}>
                  <Txt size={13} weight="600" color={full ? c.primary : c.muted}>{full ? 'Done' : `${d}/${cat.lessons.length}`}</Txt>
                  <Ionicons name="chevron-forward" size={18} color={c.muted} />
                </View>
              </Row>
            </Card>
          );
        })
      )}
    </Screen>
  );
}
