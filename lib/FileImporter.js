'use strict';

const crypto = require('crypto');

class FileImporter {
  static isValidBackupQuiz(quiz) {
    return Boolean(
      quiz && typeof quiz === 'object' && !Array.isArray(quiz) &&
      typeof quiz.title === 'string' && quiz.title.trim().length > 0 &&
      Array.isArray(quiz.questions) && quiz.questions.length > 0 &&
      quiz.questions.every(question =>
        question && typeof question === 'object' && !Array.isArray(question) &&
        typeof question.question === 'string' && question.question.trim().length > 0 &&
        Array.isArray(question.options) && question.options.length === 4 &&
        question.options.every(option => typeof option === 'string') &&
        Number.isInteger(question.correctIndex) && question.correctIndex >= 0 && question.correctIndex <= 3 &&
        (question.timeLimit == null || (typeof question.timeLimit === 'number' && Number.isFinite(question.timeLimit) && question.timeLimit >= 5 && question.timeLimit <= 90)) &&
        (question.points == null || (typeof question.points === 'number' && Number.isFinite(question.points) && question.points >= 0))
      )
    );
  }

  static parseQuizFile(buffer, originalName = 'quiz.json', customQuizTitle = '') {
    if (!/\.json$/i.test(originalName)) {
      throw new Error('Unsupported file format. JSON is the only supported format.');
    }
    let raw;
    try {
      raw = JSON.parse(buffer.toString('utf8'));
    } catch (err) {
      throw new Error('The file does not contain valid JSON.');
    }
    return FileImporter.normalizeJsonQuiz(raw, customQuizTitle);
  }

  static normalizeJsonQuiz(raw, fallbackTitle = '') {
    let quiz;
    if (Array.isArray(raw)) {
      if (raw.length === 0) throw new Error('Geen vragen gevonden in het bestand.');
      quiz = {
        title: fallbackTitle.trim() || 'Imported Quiz',
        description: '',
        questions: raw
      };
    } else if (raw && Array.isArray(raw.questions)) {
      if (raw.questions.length === 0) throw new Error('Geen vragen gevonden in het bestand.');
      quiz = raw;
    } else if (raw && Array.isArray(raw.quizzes) && raw.quizzes.length === 1) {
      quiz = raw.quizzes[0];
    } else {
      throw new Error('Invalid JSON structure: expected an object with a "questions" array.');
    }

    const questions = quiz.questions.map((question, index) => {
      const options = question.options || [
        question.option1 || question.option_1 || question.a,
        question.option2 || question.option_2 || question.b,
        question.option3 || question.option_3 || question.c,
        question.option4 || question.option_4 || question.d
      ];
      if (!Array.isArray(options) || options.length !== 4 || options.some(option => typeof option !== 'string')) {
        throw new Error(`Question ${index + 1} must contain exactly four string options.`);
      }
      let correctIndex = question.correctIndex;
      if (correctIndex == null) {
        const rawCorrect = question.correct ?? question.correctAnswer ?? 0;
        if (typeof rawCorrect === 'string' && /^[A-D]$/i.test(rawCorrect)) {
          correctIndex = rawCorrect.toUpperCase().charCodeAt(0) - 65;
        } else {
          const numeric = Number(rawCorrect);
          correctIndex = numeric >= 1 && numeric <= 4 ? numeric - 1 : numeric;
        }
      }
      if (!Number.isInteger(correctIndex) || correctIndex < 0 || correctIndex > 3) {
        throw new Error(`Question ${index + 1} has an invalid correct answer.`);
      }
      const timeLimit = Number(question.timeLimit ?? 20);
      const points = Number(question.points ?? 1000);
      if (!Number.isFinite(timeLimit) || timeLimit < 5 || timeLimit > 90) {
        throw new Error(`Question ${index + 1} has an invalid time limit.`);
      }
      if (!Number.isFinite(points) || points < 0) {
        throw new Error(`Question ${index + 1} has an invalid points value.`);
      }
      const normalized = {
        id: typeof question.id === 'string' && question.id ? question.id : `q_${crypto.randomUUID()}`,
        question: String(question.question ?? question.text ?? '').trim(),
        options: options.map(option => String(option).trim()),
        correctIndex,
        timeLimit,
        points
      };
      if (!normalized.question) throw new Error(`Question ${index + 1} is missing its text.`);
      return normalized;
    });

    const title = String(quiz.title || quiz.name || fallbackTitle || '').trim();
    if (!title) throw new Error('The quiz is missing a title.');
    return {
      id: typeof quiz.id === 'string' && quiz.id ? quiz.id : `quiz_${crypto.randomUUID()}`,
      title,
      description: String(quiz.description || ''),
      questions
    };
  }

  static normalizeQuestionObj(question, index = 0) {
    const normalized = FileImporter.normalizeJsonQuiz({
      title: 'Compatibility Quiz',
      questions: [question]
    }).questions[0];
    if (!normalized.id) normalized.id = `q_${index}`;
    return normalized;
  }

  static rowsToQuestions(rows) {
    if (!Array.isArray(rows) || rows.length === 0) {
      throw new Error('Geen vragen gevonden.');
    }
    return rows.map((row, index) => {
      const text = String(row.vraag || row.question || row.text || `Vraag ${index + 1}`).trim();
      const options = [
        row.optie_1 ?? row.option1 ?? row.a ?? `Optie 1`,
        row.optie_2 ?? row.option2 ?? row.b ?? `Optie 2`,
        row.optie_3 ?? row.option3 ?? row.c ?? `Optie 3`,
        row.optie_4 ?? row.option4 ?? row.d ?? `Optie 4`
      ].map(String);
      let correctIndex = Number(row.juist_antwoord ?? row.correctIndex ?? 1);
      if (correctIndex >= 1 && correctIndex <= 4) correctIndex -= 1;
      if (!Number.isInteger(correctIndex) || correctIndex < 0 || correctIndex > 3) correctIndex = 0;
      return {
        id: `q_${index}`,
        question: text,
        options,
        correctIndex,
        timeLimit: Math.min(90, Math.max(5, Number(row.tijdslimiet ?? row.timeLimit ?? 20))),
        points: Math.max(0, Number(row.punten ?? row.points ?? 1000))
      };
    });
  }

  static validateBackup(raw) {
    if (!raw || typeof raw !== 'object' || Array.isArray(raw)) {
      throw new Error('Invalid backup structure.');
    }
    if (raw.format !== 'party-quiz-backup') {
      throw new Error('The file is not a Party Quiz backup.');
    }
    const schemaVersion = raw.schemaVersion ?? raw.version;
    if (schemaVersion !== 1) {
      throw new Error(`Unsupported backup schema version: ${String(schemaVersion ?? 'missing')}.`);
    }
    if (!Array.isArray(raw.quizzes)) {
      throw new Error('The backup is missing the quizzes array.');
    }
    if (!raw.quizzes.every(FileImporter.isValidBackupQuiz)) {
      throw new Error('The backup contains invalid quiz or question data.');
    }
    if (Array.isArray(raw.assets)) {
      for (const asset of raw.assets) {
        if (!asset || typeof asset !== 'object' || typeof asset.id !== 'string') {
          throw new Error('The backup contains an invalid asset entry.');
        }
        if (typeof asset.data !== 'string' && typeof asset.url !== 'string') {
          throw new Error(`Asset "${asset.id}" is missing portable data.`);
        }
      }
    }
  }

  static generateSampleJson(language = 'nl') {
    const samples = {
      nl: {
        title: 'Voorbeeldquiz',
        description: 'Een kleine Nederlandse quiz',
        questions: [
          { question: 'Wat is de hoofdstad van Nederland?', options: ['Rotterdam', 'Den Haag', 'Utrecht', 'Amsterdam'], correctIndex: 3, timeLimit: 20, points: 1000 }
        ]
      },
      en: {
        title: 'Party Quiz Sample',
        description: 'A small English quiz',
        questions: [
          { question: 'What is the capital of the Netherlands?', options: ['Rotterdam', 'The Hague', 'Utrecht', 'Amsterdam'], correctIndex: 3, timeLimit: 20, points: 1000 }
        ]
      },
      de: {
        title: 'Party-Quiz-Beispiel',
        description: 'Ein kleines deutsches Quiz',
        questions: [
          { question: 'Was ist die Hauptstadt der Niederlande?', options: ['Rotterdam', 'Den Haag', 'Utrecht', 'Amsterdam'], correctIndex: 3, timeLimit: 20, points: 1000 }
        ]
      },
      fr: {
        title: 'Exemple de Party Quiz',
        description: 'Un petit quiz en français',
        questions: [
          { question: 'Quelle est la capitale des Pays-Bas ?', options: ['Rotterdam', 'La Haye', 'Utrecht', 'Amsterdam'], correctIndex: 3, timeLimit: 20, points: 1000 }
        ]
      }
    };
    const quiz = samples[language] || samples.en;
    return JSON.stringify(quiz, null, 2);
  }
}

module.exports = FileImporter;
