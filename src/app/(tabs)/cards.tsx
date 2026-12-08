import * as Speech from 'expo-speech';
import { useMemo, useState } from 'react';
import { View } from 'react-native';
import { Button, Card, Label, PageHeader, Pill, ProgressBar, Row, Screen, Segmented, Txt } from '@/components/ui';
import { DECKS, type Card as FlashCard } from '@/data/quiz';
import { MAX_BOX, today, useApp, useTheme } from '@/state/AppState';

// Flashcards with spaced repetition (Leitner boxes).
// New cards start in box 1. "Got it" moves a card up a box so it comes back later
// (box 2: tomorrow, 3: in 3 days, 4: in a week, 5: in 2 weeks). "Study again" sends it
// back to box 1 and it shows up again at the end of this session.
export default function Cards() {
  const { c } = useTheme();
  const { settings, progress, rateCard } = useApp();
  const [deck, setDeck] = useState('0');
  const [practiceAll, setPracticeAll] = useState(false);
  const [round, setRound] = useState(0); // bump to rebuild the queue
  const [i, setI] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [known, setKnown] = useState(0);
  const [again, setAgain] = useState<FlashCard[]>([]);

  const cards = DECKS[Number(deck)].cards;
  const boxOf = (id: string) => progress.cards[id]?.box ?? 1;
  const isDue = (id: string) => (progress.cards[id]?.due ?? '') <= today();
  const dueCount = cards.filter((k) => isDue(k.id)).length;
  const mastered = cards.filter((k) => boxOf(k.id) >= MAX_BOX).length;

  // The queue is built once per session: due cards first, lowest box first.
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const queue = useMemo(() => {
    const pool = practiceAll ? cards : cards.filter((k) => isDue(k.id));
    return [...pool].sort((a, b) => boxOf(a.id) - boxOf(b.id));
  }, [deck, practiceAll, round]);

  const full = [...queue, ...again];
  const card = full[i];

  const reset = () => { setI(0); setFlipped(false); setKnown(0); setAgain([]); };
  const changeDeck = (d: string) => { setDeck(d); setPracticeAll(false); reset(); setRound((r) => r + 1); };
  const advance = (gotIt: boolean) => {
    rateCard(card.id, gotIt);
    if (gotIt) setKnown((k) => k + 1); else setAgain((a) => [...a, card]);
    setFlipped(false);
    setI((n) => n + 1);
  };
  const readAloud = () => Speech.speak(flipped ? `${card.back}. ${card.more ?? ''}` : card.front, { rate: settings.speechRate });

  return (
    <Screen>
      <PageHeader title="Flashcards" sub="Cards you know come back later. Cards you miss come back soon." />
      <Segmented label="Deck" value={deck} onChange={changeDeck} options={DECKS.map((d, n) => ({ value: String(n), label: d.name }))} />

      <Row gap={10} style={{ alignItems: 'stretch' }}>
        {[
          ['DUE NOW', `${dueCount}`],
          ['MASTERED', `${mastered} of ${cards.length}`],
        ].map(([k, v]) => (
          <Card key={k} style={{ flex: 1, padding: 12, gap: 2 }}>
            <Label>{k}</Label>
            <Txt size={17} weight="700">{v}</Txt>
          </Card>
        ))}
      </Row>

      {!card ? (
        <Card style={{ padding: 22, gap: 12, alignItems: 'flex-start' }}>
          <Txt size={22} weight="700">{queue.length === 0 ? 'All caught up' : 'Session done'}</Txt>
          <Txt muted>
            {queue.length === 0
              ? 'No cards are due in this deck today. Cards you got right come back in a few days, so the hard ones get more of your time.'
              : `You got ${known} right. Cards you missed are back in box 1 and will come up first next time.`}
          </Txt>
          <Button title={queue.length === 0 ? 'Practice all cards anyway' : 'Start another round'}
            onPress={() => { setPracticeAll(queue.length === 0 ? true : practiceAll); reset(); setRound((r) => r + 1); }}
            style={{ alignSelf: 'stretch' }} />
        </Card>
      ) : (
        <>
          <View style={{ gap: 6 }}>
            <ProgressBar value={i / full.length} />
            <Row style={{ justifyContent: 'space-between' }}>
              <Txt size={13} muted>Card {i + 1} of {full.length}{again.length ? ` (${again.length} repeat)` : ''}</Txt>
              <Pill text={boxOf(card.id) >= MAX_BOX ? 'Mastered' : `Box ${boxOf(card.id)} of ${MAX_BOX}`} />
            </Row>
          </View>

          <Card style={{ minHeight: 280, padding: 22, gap: 14 }}>
            <Label>{flipped ? 'ANSWER' : 'QUESTION'}</Label>
            {flipped ? (
              <>
                <Txt size={22} weight="700" color={c.primary}>{card.back}</Txt>
                {card.more ? <Txt size={15}>{card.more}</Txt> : null}
                <Txt size={12} muted>Source: {card.source}</Txt>
              </>
            ) : (
              <>
                <Txt size={22} weight="700">{card.front}</Txt>
                <Txt size={13} muted>Say your answer out loud, then flip.</Txt>
              </>
            )}
          </Card>

          {flipped ? (
            <Row>
              <Button title="Study again" variant="warn" onPress={() => advance(false)} style={{ flex: 1 }} />
              <Button title="Got it" onPress={() => advance(true)} style={{ flex: 1 }} />
            </Row>
          ) : (
            <Button title="Flip card" onPress={() => setFlipped(true)} />
          )}
          <Button title="Read aloud" variant="outline" onPress={readAloud} />
        </>
      )}
      <Txt size={12} muted>Spaced repetition: right answers come back in 1, 3, 7, then 14 days. Misses come back right away.</Txt>
    </Screen>
  );
}
