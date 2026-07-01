const API_BASE = process.env.EXPO_PUBLIC_API_URL ?? "http://localhost:3001";

export interface Letter {
  id: string;
  letter: string;
  phonetic: string;
  sound: string;
  word: string;
  emoji: string;
  color: string;
  funFact: string;
}

export interface NumberItem {
  id: string;
  number: number;
  word: string;
  emoji: string;
  color: string;
  items: string[];
  funFact: string;
}

export interface QuizQuestion {
  type: "letter" | "number";
  mode: string;
  question: string;
  emoji?: string;
  hint?: string;
  items?: string[];
  correctAnswer: string;
  options: { id: string; label: string }[];
}

async function parseResponse<T>(res: Response): Promise<T> {
  if (!res.ok) {
    throw new Error(`API request failed with status ${res.status}`);
  }

  const data = await res.json();
  return data.data;
}

export async function getLetters(): Promise<Letter[]> {
  const res = await fetch(`${API_BASE}/api/letters`);
  return parseResponse<Letter[]>(res);
}

export async function getLetter(id: string): Promise<Letter> {
  const res = await fetch(`${API_BASE}/api/letters/${id}`);
  return parseResponse<Letter>(res);
}

export async function getNumbers(): Promise<NumberItem[]> {
  const res = await fetch(`${API_BASE}/api/numbers`);
  return parseResponse<NumberItem[]>(res);
}

export async function getNumber(id: string): Promise<NumberItem> {
  const res = await fetch(`${API_BASE}/api/numbers/${id}`);
  return parseResponse<NumberItem>(res);
}

export async function getQuiz(type?: string): Promise<QuizQuestion> {
  const url = type ? `${API_BASE}/api/quiz?type=${type}` : `${API_BASE}/api/quiz`;
  const res = await fetch(url);
  return parseResponse<QuizQuestion>(res);
}
