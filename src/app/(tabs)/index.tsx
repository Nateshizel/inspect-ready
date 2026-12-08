import Ionicons from '@expo/vector-icons/Ionicons';
import { router } from 'expo-router';
import { Pressable, ScrollView, View } from 'react-native';
import { Card, H2, IconBadge, Label, ProgressBar, Row, Screen, Txt } from '@/components/ui';
import { CATEGORIES, TOTAL_LESSONS, lessonKey } from '@/data/lessons';
import { QUESTIONS } from '@/data/quiz';
import { useApp, useTheme } from '@/state/AppState';

const VOUCHER_DEADLINE = new Date(2027, 1, 1);

export default function Dashboard() {
  const { c, isDark } = useTheme();
  const heroText = isDark ? c.text : '#FFFFFF';
  const heroMuted = isDark ? c.muted : 'rgba(255,255,255,0.75)';
  const { settings, progress, session } = useApp();
  const displayName = settings.name || session?.name.replace(/^Demo /, '') || '';
  const doneCount = Object.values(progress.done).filter(Boolean).length;
  const days = Math.max(0, Math.ceil((VOUCHER_DEADLINE.getTime() - Date.now()) / 86400000));
  const hour = new Date().getHours();
  const greeting = hour < 12 ? 'Good morning' : hour < 17 ? 'Good afternoon' : 'Good evening';

  // Up next: the first lesson not marked done.
  let next: { cat: number; id: number; title: string; group: string } | null = null;
  for (const cat of CATEGORIES) {
    const l = cat.lessons.find((x) => !progress.done[lessonKey(cat.id, x.id)]);
    if (l) { next = { cat: cat.id, id: l.id, title: l.title, group: cat.name }; break; }
  }
  const missed = QUESTIONS.filter((q) => progress.missed.includes(q.id));

  const quick: { label: string; sub: string; icon: React.ComponentProps<typeof Ionicons>['name']; go: () => void }[] = [
    { label: 'Lessons', sub: '73 short lessons', icon: 'book-outline', go: () => router.push('/learn') },
    { label: 'Flashcards', sub: 'Spaced repetition', icon: 'albums-outline', go: () => router.push('/cards') },
    { label: 'Practice test', sub: 'Timed or untimed', icon: 'checkmark-circle-outline', go: () => router.push('/test') },
    { label: 'Field tools', sub: 'Lookup and calculator', icon: 'construct-outline', go: () => router.push('/tools') },
  ];

  const pct = Math.round((doneCount / TOTAL_LESSONS) * 100);
  const stats: { label: string; value: string; icon: React.ComponentProps<typeof Ionicons>['name'] }[] = [
    { label: 'Streak', value: `${progress.streak} ${progress.streak === 1 ? 'day' : 'days'}`, icon: 'flame' },
    { label: 'Today', value: `${progress.todayCount} of ${settings.dailyGoal}`, icon: 'today' },
    { label: 'Last test', value: progress.lastTest ? `${progress.lastTest.score}/${progress.lastTest.total}` : 'None', icon: 'ribbon' },
  ];

  return (
    <Screen>
      <Row style={{ justifyContent: 'space-between' }}>
        <View>
          <Txt size={14} muted>{greeting}</Txt>
          <Txt size={26} weight="700">{displayName ? `Hi, ${displayName}` : 'Welcome back'}</Txt>
        </View>
        <Pressable accessibilityRole="button" accessibilityLabel="Account and settings" onPress={() => router.push('/settings')}
          style={{ width: 44, height: 44, borderRadius: 22, backgroundColor: c.surface, borderWidth: 1, borderColor: c.border, alignItems: 'center', justifyContent: 'center' }}>
          <Ionicons name="person-circle-outline" size={24} color={c.primary} />
        </Pressable>
      </Row>

      <View style={{ backgroundColor: isDark ? c.surface : c.primary, borderRadius: 22, padding: 20, gap: 14, borderWidth: isDark ? 1 : 0, borderColor: c.border }}>
        <Row style={{ justifyContent: 'space-between', alignItems: 'flex-start' }}>
          <View style={{ gap: 2 }}>
            <Label color={heroMuted}>Course progress</Label>
            <Txt size={40} weight="700" color={heroText}>{pct}%</Txt>
            <Txt size={13} color={heroMuted}>{doneCount} of {TOTAL_LESSONS} lessons done</Txt>
          </View>
          <View style={{ alignItems: 'flex-end', gap: 2 }}>
            <Label color={heroMuted}>Voucher deadline</Label>
            <Txt size={28} weight="700" color={heroText}>{days}</Txt>
            <Txt size={13} color={heroMuted}>days to Feb 1, 2027</Txt>
          </View>
        </Row>
        <ProgressBar value={doneCount / TOTAL_LESSONS} color={heroText} track={isDark ? c.border : 'rgba(255,255,255,0.22)'} height={8} />
      </View>

      {next && (() => { const n = next; return (
        <Card onPress={() => router.push(`/lesson/${n.cat}/${n.id}`)} accessibilityLabel={`Continue: ${n.title}`}>
          <Row gap={14}>
            <IconBadge name="play" size={46} color={c.onPrimary} bg={c.primary} />
            <View style={{ flex: 1, gap: 2 }}>
              <Label>Continue · {n.group}</Label>
              <Txt size={17} weight="600">{n.title}</Txt>
            </View>
            <Ionicons name="chevron-forward" size={20} color={c.muted} />
          </Row>
        </Card>
      ); })()}

      <Row gap={10} style={{ alignItems: 'stretch' }}>
        {stats.map((st) => (
          <Card key={st.label} style={{ flex: 1, padding: 14, gap: 8 }}>
            <IconBadge name={st.icon} size={32} />
            <View>
              <Txt size={17} weight="700">{st.value}</Txt>
              <Txt size={12} muted>{st.label}</Txt>
            </View>
          </Card>
        ))}
      </Row>

      <H2>Jump back in</H2>
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 10 }}>
        {quick.map((q) => (
          <Card key={q.label} onPress={q.go} accessibilityLabel={q.label} style={{ flexBasis: '47%', flexGrow: 1, gap: 10 }}>
            <IconBadge name={q.icon} />
            <View>
              <Txt weight="600">{q.label}</Txt>
              <Txt size={12} muted>{q.sub}</Txt>
            </View>
          </Card>
        ))}
      </View>

      <H2>Your categories</H2>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 10, paddingVertical: 6, paddingHorizontal: 2 }} style={{ marginHorizontal: -2 }}>
        {CATEGORIES.map((cat) => {
          const d = cat.lessons.filter((l) => progress.done[lessonKey(cat.id, l.id)]).length;
          return (
            <Card key={cat.id} onPress={() => router.push(`/category/${cat.id}`)} style={{ width: 164, minHeight: 116, justifyContent: 'space-between' }}>
              <Txt size={14} weight="600" numberOfLines={2}>{cat.name}</Txt>
              <ProgressBar value={d / cat.lessons.length} height={5} />
              <Txt size={12} muted>{d} of {cat.lessons.length} done</Txt>
            </Card>
          );
        })}
      </ScrollView>

      {missed.length > 0 && (
        <>
          <Row style={{ justifyContent: 'space-between' }}>
            <H2>Needs review</H2>
            <Pressable accessibilityRole="button" onPress={() => router.push('/test?mode=missed')} hitSlop={8}>
              <Txt size={14} weight="600" color={c.primary}>Review {missed.length}</Txt>
            </Pressable>
          </Row>
          <Card style={{ padding: 0, gap: 0 }}>
            {missed.slice(0, 5).map((q, i) => (
              <Pressable key={q.id} onPress={() => router.push('/test?mode=missed')} style={{ padding: 14, borderTopWidth: i ? 1 : 0, borderTopColor: c.border, flexDirection: 'row', gap: 10, alignItems: 'center' }}>
                <View style={{ width: 8, height: 8, borderRadius: 4, backgroundColor: c.accent }} />
                <Txt size={14} style={{ flex: 1 }} numberOfLines={2}>{q.prompt}</Txt>
              </Pressable>
            ))}
          </Card>
        </>
      )}

      <Txt size={12} muted style={{ textAlign: 'center' }}>Inspect Ready is a study aid, not official guidance. Not affiliated with or endorsed by HUD.</Txt>
    </Screen>
  );
}
