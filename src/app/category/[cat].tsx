import { router, Stack, useLocalSearchParams } from 'expo-router';
import { View } from 'react-native';
import { Card, H1, Label, Row, Screen, Txt } from '@/components/ui';
import { CATEGORIES, lessonKey, whereText } from '@/data/lessons';
import { useApp, useTheme } from '@/state/AppState';

export default function CategoryScreen() {
  const { cat } = useLocalSearchParams<{ cat: string }>();
  const category = CATEGORIES[Number(cat)];
  const { c } = useTheme();
  const { progress } = useApp();
  if (!category) return <Screen><Txt>Group not found.</Txt></Screen>;

  return (
    <Screen edges={[]}>
      <Stack.Screen options={{ title: category.name }} />
      <Label>GROUP {category.id + 1} · {category.lessons.length} LESSONS</Label>
      <H1>{category.name}</H1>
      <Txt>{category.blurb}</Txt>
      {category.lessons.map((l) => {
        const done = !!progress.done[lessonKey(category.id, l.id)];
        return (
          <Card key={l.id} onPress={() => router.push(`/lesson/${category.id}/${l.id}`)} accessibilityLabel={`${l.title}${done ? ', done' : ''}`}>
            <Row gap={12}>
              <View style={{ width: 28, height: 28, borderRadius: 14, borderWidth: 2, borderColor: c.primary, backgroundColor: done ? c.primary : 'transparent', alignItems: 'center', justifyContent: 'center' }}>
                <Txt size={12} weight="700" color={done ? c.onPrimary : c.primary}>{done ? '✓' : l.id + 1}</Txt>
              </View>
              <View style={{ flex: 1 }}>
                <Txt weight="600">{l.title}</Txt>
                <Txt size={12} muted>{whereText(l.areas)}</Txt>
              </View>
            </Row>
          </Card>
        );
      })}
    </Screen>
  );
}
