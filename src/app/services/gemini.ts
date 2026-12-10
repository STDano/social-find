import { Service } from '@angular/core';
import { GoogleGenAI } from '@google/genai';
import { environment } from '../../environments/environment';
import { AIResult } from '../interfaces/interfaces';

@Service()
export class Gemini {
    private genAI = new GoogleGenAI({ apiKey: environment.geminiAPI.apiKey });

    async processCase (prompt: string): Promise<AIResult> {
        const response = await this.genAI.models.generateContent({
            model: 'gemini-3.5-flash-lite',
            contents: prompt,
            config: {
                responseMimeType: 'application/json'
            }
        });

        const result = response.text;

        if (!result?.trim()) {
            throw new Error('Gemini returned an empty response.');
        } 
        
        let parsedResult: AIResult;
        
        try {
            parsedResult = JSON.parse(result);
        } catch {
            throw new Error('Gemini returned invalid JSON.');
        }

        if (
            !parsedResult?.subject ||
            !parsedResult?.activitySummary ||
            !Array.isArray(parsedResult.interactionSummaries) ||
            !Array.isArray(parsedResult.observedInteractions) ||
            !Array.isArray(parsedResult.dataLimitations) ||
            typeof parsedResult.overallSummary !== 'string'
        ) {
            throw new Error('Gemini returned an incomplete AIResult object.');
        }

        return parsedResult;
    }
}
