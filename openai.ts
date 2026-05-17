import OpenAI from 'openai';
export const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY || 'demo-key' });
export async function generateComparisonPrompt(bookTitles: string[], themes: string[]) {
  return `Porównaj książki: ${bookTitles.join(', ')}. Tematy: ${themes.join(', ')}. Zwróć JSON: comparison, similarities, differences, matrix.`;
}
