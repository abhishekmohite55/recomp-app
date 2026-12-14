// Checks that the invented demo data is internally consistent.
// Run with: npm test
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { demoSnapshots, demoWorkout, demoDiet } from '../src/data/demo.js';

const close = (a, b, tol, msg) => assert.ok(Math.abs(a - b) <= tol, `${msg}: ${a} vs ${b}`);
const sum = (o) => Object.values(o).reduce((a, b) => a + b, 0);

test('at least 3 snapshots, newest first, spanning about 4 months', () => {
  assert.ok(demoSnapshots.length >= 3);
  const times = demoSnapshots.map((s) => new Date(s.date).getTime());
  times.slice(1).forEach((t, i) => assert.ok(t < times[i], 'dates must be newest first'));
  const days = (times[0] - times[times.length - 1]) / 86400000;
  assert.ok(days >= 100 && days <= 140, `span is ${days} days`);
});

test('each snapshot adds up', () => {
  for (const s of demoSnapshots) {
    const id = s.id;
    close(s.fatMass + s.fatFreeMass, s.weight, 0.05, `${id} fat + fat-free = weight`);
    close(s.bodyFatPct, (s.fatMass / s.weight) * 100, 0.1, `${id} body fat %`);
    close(s.bmr, 370 + 21.6 * s.fatFreeMass, 1, `${id} BMR from lean mass`);
    close(s.bmi, s.weight / (s.height / 100) ** 2, 0.1, `${id} BMI`);
    assert.ok(s.muscleMass > 0.5 * s.fatFreeMass && s.muscleMass < 0.6 * s.fatFreeMass, `${id} muscle mass plausible`);
    const lean = sum(s.segmental.lean);
    const fat = sum(s.segmental.fat);
    assert.ok(lean > 0.85 * s.fatFreeMass && lean < s.fatFreeMass, `${id} segment lean ${lean}`);
    assert.ok(fat > 0.85 * s.fatMass && fat < s.fatMass, `${id} segment fat ${fat}`);
  }
});

test('progress is believable: fat down, lean mass up, small steps', () => {
  const oldestFirst = [...demoSnapshots].reverse();
  for (let i = 1; i < oldestFirst.length; i++) {
    const a = oldestFirst[i - 1];
    const b = oldestFirst[i];
    assert.ok(b.fatMass < a.fatMass && a.fatMass - b.fatMass < 3, 'fat loss between scans');
    assert.ok(b.fatFreeMass >= a.fatFreeMass && b.fatFreeMass - a.fatFreeMass < 1.5, 'lean gain between scans');
  }
});

test('diet totals match the food items', () => {
  for (const [type, plan] of Object.entries(demoDiet)) {
    const t = { calories: 0, protein: 0, carbs: 0, fats: 0 };
    for (const meal of plan.meals) {
      const m = { protein: 0, carbs: 0, fats: 0 };
      for (const f of meal.foods) {
        assert.equal(f.calories, f.protein * 4 + f.carbs * 4 + f.fats * 9, `${type} ${f.name} calories`);
        for (const k of Object.keys(m)) m[k] += f[k];
        for (const k of Object.keys(t)) t[k] += f[k];
      }
      for (const k of Object.keys(m)) assert.equal(meal[k], m[k], `${type} ${meal.timing} ${k}`);
    }
    assert.equal(plan.totalCalories, t.calories, `${type} total calories`);
    assert.equal(plan.totalProtein, t.protein, `${type} total protein`);
    assert.equal(plan.totalCarbs, t.carbs, `${type} total carbs`);
    assert.equal(plan.totalFats, t.fats, `${type} total fats`);
  }
});

test('workout has unique ids and real exercises', () => {
  const ids = new Set();
  for (const d of demoWorkout) {
    assert.ok(!ids.has(d.id)); ids.add(d.id);
    for (const g of d.groups) {
      assert.ok(g.exercises.length > 0);
      for (const e of g.exercises) { assert.ok(!ids.has(e.id)); ids.add(e.id); assert.ok(e.sets > 0); }
    }
  }
});

test('sample InBody file adds up and is newer than the demo snapshots', () => {
  const txt = readFileSync(new URL('../Body_snapshot.txt', import.meta.url), 'utf8');
  const val = (p) => parseFloat(txt.match(new RegExp(`- Parameter:\\s*${p.replace(/[()/]/g, '\\$&')}\\s*\\n\\s*Value:\\s*(.+)`))[1]);
  const weight = val('Weight');
  const fat = val('Body Fat Mass');
  close(fat + val('Fat Free Mass'), weight, 0.05, 'file fat + fat-free = weight');
  close(val('Total Body Water') + val('Protein') + val('Mineral') + fat, weight, 0.05, 'file components = weight');
  close(val('PBF (Percent Body Fat)'), (fat / weight) * 100, 0.1, 'file body fat %');
  const [dd, mm, yyyy] = txt.match(/Test Date \/ Time\s*\n\s*Value:\s*(\S+)/)[1].split('.');
  assert.ok(new Date(`${yyyy}-${mm}-${dd}`) > new Date(demoSnapshots[0].date), 'upload must not duplicate a demo date');
});
