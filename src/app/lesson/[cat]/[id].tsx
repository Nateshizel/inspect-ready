import { router, Stack, useLocalSearchParams } from 'expo-router';
import * as Speech from 'expo-speech';
import { useEffect, useState } from 'react';
import { View } from 'react-native';
import { Button, Card, H1, Label, Pill, Row, Screen, Txt } from '@/components/ui';
import { AreaSeverities } from '@/components/nspire';
import { CATEGORIES, lessonKey, whereText } from '@/data/lessons';
import { standardForLesson } from '@/data/lessonStandards';
import { useApp, useTheme } from '@/state/AppState';

export default function LessonScreen() {
  const params = useLocalSearchParams<{ cat: string; id: string }>();
  const catIdx = Number(params.cat);
  const lessonIdx = Number(params.id);
  const category = CATEGORIES[catIdx];
  const lesson = category?.lessons[lessonIdx];
  const { c } = useTheme();
  const { progress, setDone, settings } = useApp();
  const [speaking, setSpeaking] = useState(false);

  // Stop reading aloud when leaving or switching lessons.
  useEffect(() => () => { Speech.stop(); }, [catIdx, lessonIdx]);

  if (!category || !lesson) return <Screen><Txt>Lesson not found.</Txt></Screen>;
  const key = lessonKey(catIdx, lessonIdx);
  const done = !!progress.done[key];
  const last = lessonIdx === category.lessons.length - 1;
  const standard = standardForLesson(lesson.title);

  const listen = () => {
    if (speaking) { Speech.stop(); setSpeaking(false); return; }
    setSpeaking(true);
    Speech.speak(`${lesson.title}. ${lesson.simple} What the inspector checks: ${lesson.checks}`, {
      rate: settings.speechRate,
      onDone: () => setSpeaking(false),
      onStopped: () => setSpeaking(false),
      onError: () => setSpeaking(false),
    });
  };

  const next = () => {
    setDone(key, true);
    Speech.stop();
    if (last) router.back();
    else router.replace(`/lesson/${catIdx}/${lessonIdx + 1}`);
  };

  return (
    <Screen edges={[]}>
      <Stack.Screen options={{ title: category.name }} />
      <Label>LESSON {lessonIdx + 1} OF {category.lessons.length}</Label>
      <H1>{lesson.title}</H1>
      <Pill text={whereText(lesson.areas)} />

      <Card>
        <Label color={c.primary}>THE SIMPLE VERSION</Label>
        <Txt size={19} weight="500">{lesson.simple}</Txt>
      </Card>
      <Card>
        <Label color={c.accent}>WHAT THE INSPECTOR CHECKS</Label>
        <Txt size={16}>{lesson.checks}</Txt>
      </Card>

      {standard && (
        <Card onPress={() => router.push(`/standards/${standard.id}`)} accessibilityLabel={`HUD deficiencies for ${standard.name}`}>
          <Label>HUD DEFICIENCIES · {standard.deficiencies.length}</Label>
          {standard.deficiencies.slice(0, 3).map((d) => (
            <View key={d.id} style={{ gap: 4 }}>
              <Txt size={14}>{d.text}</Txt>
              <AreaSeverities d={d} />
            </View>
          ))}
          <Txt size={13} weight="600" color={c.primary}>{standard.deficiencies.length > 3 ? `See all ${standard.deficiencies.length}` : 'Open standard'}</Txt>
        </Card>
      )}

      <Row>
        <Button title={speaking ? 'Stop' : 'Listen'} variant="outline" onPress={listen} style={{ flex: 1 }} />
        <Button title="Flashcards" variant="outline" onPress={() => router.push('/cards')} style={{ flex: 1 }} />
      </Row>
      <Row>
        <Button title={done ? 'Done ✓' : 'Mark done'} variant="outline" onPress={() => setDone(key, !done)} style={{ flex: 1 }} />
        <Button title={last ? 'Finish group' : 'Next lesson'} onPress={next} style={{ flex: 1 }} />
      </Row>
      <Txt size={12} muted>Videos are coming in a later version. Source: HUD NSPIRE standards and 24 CFR part 5, subpart G. Study aid only, not official HUD guidance.</Txt>
    </Screen>
  );
}
