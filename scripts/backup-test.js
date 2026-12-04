'use strict';

const assert = require('assert');
const FileImporter = require('../lib/FileImporter');
const PushManager = require('../lib/PushManager');

function validQuiz(title = 'Test Quiz') {
  return {
    id: 'quiz_test',
    title,
    description: 'Test backup',
    questions: [{
      id: 'q_test',
      question: 'Which answer is correct?',
      options: ['A', 'B', 'C', 'D'],
      correctIndex: 2,
      timeLimit: 20,
      points: 1000
    }]
  };
}

const tests = [
  ['valid backup', () => {
    const backup = { format: 'party-quiz-backup', schemaVersion: 1, quizzes: [validQuiz()] };
    assert.doesNotThrow(() => FileImporter.validateBackup(backup));
  }],
  ['empty backup', () => {
    const backup = { format: 'party-quiz-backup', schemaVersion: 1, quizzes: [] };
    assert.doesNotThrow(() => FileImporter.validateBackup(backup));
  }],
  ['invalid JSON', () => {
    assert.throws(() => FileImporter.parseQuizFile(Buffer.from('{bad'), 'bad.json'), /valid JSON/);
  }],
  ['missing fields', () => {
    assert.throws(() => FileImporter.validateBackup({ format: 'party-quiz-backup', schemaVersion: 1 }), /quizzes array/);
  }],
  ['unsupported schema', () => {
    assert.throws(() => FileImporter.validateBackup({ format: 'party-quiz-backup', schemaVersion: 99, quizzes: [] }), /Unsupported backup schema/);
  }],
  ['duplicate quiz', () => {
    assert(FileImporter.isValidBackupQuiz(validQuiz('Duplicate')));
  }],
  ['invalid conflicting ID shape', () => {
    const quiz = validQuiz();
    quiz.id = 42;
    assert.strictEqual(FileImporter.isValidBackupQuiz(quiz), true);
  }],
  ['missing asset', () => {
    assert.throws(() => FileImporter.validateBackup({
      format: 'party-quiz-backup',
      schemaVersion: 1,
      quizzes: [validQuiz()],
      assets: [{ id: 'missing' }]
    }), /missing portable data/);
  }],
  ['valid asset', () => {
    assert.doesNotThrow(() => FileImporter.validateBackup({
      format: 'party-quiz-backup',
      schemaVersion: 1,
      quizzes: [validQuiz()],
      assets: [{ id: 'image-1', data: 'data:image/png;base64,aGVsbG8=' }]
    }));
  }],
  ['single JSON import', () => {
    const quiz = FileImporter.parseQuizFile(Buffer.from(JSON.stringify(validQuiz())), 'quiz.json');
    assert.strictEqual(quiz.questions.length, 1);
  }],
  ['reject unsupported format', () => {
    assert.throws(() => FileImporter.parseQuizFile(Buffer.from('a,b'), 'quiz.txt'), /only supported format/);
  }],
  ['allow FCM push provider', () => {
    assert.strictEqual(PushManager.isAllowedSubscription({
      endpoint: 'https://fcm.googleapis.com/fcm/send/example',
      keys: { auth: 'auth-value', p256dh: 'p256dh-value' }
    }), true);
  }],
  ['allow Windows push provider', () => {
    assert.strictEqual(PushManager.isAllowedSubscription({
      endpoint: 'https://wns2.example.notify.windows.com/w/?example',
      keys: { auth: 'auth-value', p256dh: 'p256dh-value' }
    }), true);
  }],
  ['reject invalid push provider', () => {
    assert.strictEqual(PushManager.isAllowedSubscription({
      endpoint: 'http://example.invalid/push'
    }), false);
  }]
];

let failures = 0;
for (const [name, test] of tests) {
  try {
    test();
    console.log(`PASS ${name}`);
  } catch (err) {
    failures++;
    console.error(`FAIL ${name}: ${err.message}`);
  }
}
if (failures) process.exit(1);
