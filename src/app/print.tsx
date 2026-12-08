import Ionicons from '@expo/vector-icons/Ionicons';
import * as Print from 'expo-print';
import { useState } from 'react';
import { Alert, Pressable, View } from 'react-native';
import { Card, H1, Row, Screen, Segmented, Txt } from '@/components/ui';
import { CATEGORIES } from '@/data/lessons';
import { DEFICIENCIES } from '@/data/deficiencies';
import { HANDWRITTEN, QUESTION_BY_ID } from '@/data/quiz';
import { AREA_NAME } from '@/domain/rules';
import { AREAS } from '@/domain/types';
import { useApp, useTheme } from '@/state/AppState';

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const page = (title: string, body: string) => `<!doctype html><html><head><meta charset="utf-8"><style>
body{font-family:-apple-system,Roboto,Helvetica,Arial,sans-serif;font-size:12pt;color:#0C0C0C;margin:36px}
h1{font-size:18pt;color:#163667;border-bottom:2px solid #163667;padding-bottom:6px}
h2{font-size:13pt;color:#163667;margin-top:18px}
table{border-collapse:collapse;width:100%}td,th{border:1px solid #999;padding:6px;text-align:left;vertical-align:top}
.q{margin:14px 0;padding:10px;border:1px solid #D6DADD}.small{font-size:10pt;color:#194862}
</style></head><body><h1>${esc(title)}</h1>${body}<p class="small">Inspect Ready study aid. Not official HUD guidance. Check the full standards at hud.gov/reac/nspire-standards.</p></body></html>`;

export default function PrintScreen() {
  const { c } = useTheme();
  const { progress } = useApp();
  const [tab, setTab] = useState<'tests' | 'checklists' | 'cheats'>('tests');

  const missedQs = progress.missed.map((id) => QUESTION_BY_ID[id]).filter(Boolean);
  const studySheet = () => page('Study sheet: missed questions', missedQs.length
    ? missedQs.map((q, i) => `<div class="q"><b>${i + 1}. ${esc(q.prompt)}</b><br>Answer: ${esc(q.options[q.correct])}<br>${esc(q.explain)}<br><span class="small">Source: ${esc(q.source)} · Notes: ____________________</span></div>`).join('')
    : '<p>No missed questions yet. Take a practice test first.</p>');
  const answerKey = () => page('Answer key: scenario questions', HANDWRITTEN.map((q, i) => `<div class="q"><b>${i + 1}. ${esc(q.prompt)}</b><br>Answer: ${esc(q.options[q.correct])}<br><span class="small">${esc(q.explain)} Source: ${esc(q.source)}</span></div>`).join(''));
  const affirmative = () => page('Unit must-haves checklist', `<table><tr><th>Done</th><th>Item</th></tr>${[
    'Hot and cold running water in the kitchen and bathroom',
    'A bathroom and a kitchen area with the required fixtures',
    'At least one living or sleeping room for every two people',
    'Smoke alarms that meet NFPA 72 placement',
    'Carbon monoxide alarms where the HUD standard requires them',
    'Two working outlets, or one outlet and a permanent light, in every habitable room',
    'GFCI protection on outlets within 6 feet of a water source',
    'Permanent heating source where HUD requires it; no unvented fuel-burning space heaters',
  ].map((t) => `<tr><td style="width:50px">&#9744;</td><td>${esc(t)}</td></tr>`).join('')}</table>`);
  const mockForm = () => page('Mock inspection form', ['Unit', 'Inside', 'Outside'].map((a) => `<h2>${a}</h2><table><tr><th>Standard</th><th>Deficiency seen</th><th>Severity</th></tr>${'<tr><td>&nbsp;</td><td></td><td></td></tr>'.repeat(6)}</table>`).join(''));
  const severity = () => page('Severity and timeframes', `<table><tr><th>Severity</th><th>Public housing and multifamily</th><th>Housing Choice Voucher</th></tr>
<tr><td>Life-Threatening</td><td>24 hours</td><td>24 hours (fail)</td></tr><tr><td>Severe</td><td>24 hours</td><td>30 days (fail)</td></tr>
<tr><td>Moderate</td><td>30 days</td><td>30 days (fail)</td></tr><tr><td>Low</td><td>60 days</td><td>Not required (pass)</td></tr></table>
<p class="small">Sources: 24 CFR 5.711; HUD NSPIRE terms and definitions. Individual standards can set exceptions.</p>`);
  const deficiencyTable = () => page('NSPIRE deficiencies and voucher severities', `<table><tr><th>Standard</th><th>Deficiency</th>${AREAS.map((a) => `<th>${AREA_NAME[a]}</th>`).join('')}</tr>${DEFICIENCIES.map((d) => `<tr><td>${esc(d.standard)}</td><td>${esc(d.text)}</td>${AREAS.map((a) => `<td>${d.hcv[a] ? esc(d.hcv[a]!) + (d.affirmative.includes(a) ? '*' : '') : ''}</td>`).join('')}</tr>`).join('')}</table>
<p class="small">LT Life-Threatening, S Severe, M Moderate, L Low. * Affirmative habitability requirement. Source: HUD NSPIRE HCV/PBV Inspection Checklist.</p>`);
  const allLessons = () => page('All 73 lessons in simple words', CATEGORIES.map((cat) => `<h2>${cat.id + 1}. ${esc(cat.name)}</h2>${cat.lessons.map((l) => `<p><b>${esc(l.title)}.</b> ${esc(l.simple)} <i>Check:</i> ${esc(l.checks)}</p>`).join('')}`).join(''));

  const items = {
    tests: [
      { title: 'Missed questions', sub: missedQs.length ? `${missedQs.length} from your last test` : 'Take a test first', make: studySheet },
      { title: 'Answer key: scenarios', sub: 'Hand-written questions, answers, and sources', make: answerKey },
    ],
    checklists: [
      { title: 'Unit must-haves', sub: 'Tick-box list for walkthroughs', make: affirmative },
      { title: 'Mock inspection form', sub: 'Unit, Inside, Outside sections', make: mockForm },
    ],
    cheats: [
      { title: 'Severity and timeframes', sub: 'Public housing vs vouchers', make: severity },
      { title: 'All deficiencies table', sub: `${DEFICIENCIES.length} deficiencies with severity by area`, make: deficiencyTable },
      { title: 'All lessons, simple words', sub: '73 lessons on a few pages', make: allLessons },
    ],
  }[tab];

  const doPrint = async (html: string) => {
    try { await Print.printAsync({ html }); } catch { Alert.alert('Could not open printing', 'Please try again.'); }
  };

  return (
    <Screen edges={[]}>
      <H1>Print and study offline</H1>
      <Segmented label="Printable types" value={tab} onChange={setTab}
        options={[{ value: 'tests', label: 'From my tests' }, { value: 'checklists', label: 'Checklists' }, { value: 'cheats', label: 'Cheat sheets' }]} />
      {items.map((it) => (
        <Card key={it.title}>
          <Row gap={12}>
            <Ionicons name="document-text-outline" size={28} color={c.primary} />
            <View style={{ flex: 1 }}>
              <Txt weight="600">{it.title}</Txt>
              <Txt size={12} muted>{it.sub}</Txt>
            </View>
            <Pressable accessibilityRole="button" accessibilityLabel={`Print ${it.title}`} onPress={() => doPrint(it.make())}
              style={{ width: 44, height: 44, borderRadius: 10, borderWidth: 1, borderColor: c.border, alignItems: 'center', justifyContent: 'center' }}>
              <Ionicons name="print-outline" size={20} color={c.primary} />
            </Pressable>
          </Row>
        </Card>
      ))}
      <Txt size={12} muted>Your phone's print screen also lets you save as PDF or share.</Txt>
    </Screen>
  );
}
