import type { EmployeeData } from '../types';

interface GroqMessage {
    role: 'system' | 'user' | 'assistant';
    content: string;
}

interface GroqResponse {
    choices: {
        message: GroqMessage;
    }[];
}

const MODEL = 'llama-3.3-70b-versatile';

async function fetchGroq(messages: GroqMessage[], apiKey: string): Promise<string> {
    const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
        method: 'POST',
        headers: {
            'Authorization': `Bearer ${apiKey}`,
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({
            model: MODEL,
            messages,
            temperature: 0.7,
            max_tokens: 1024,
        }),
    });

    if (!response.ok) {
        const error = await response.json();
        throw new Error(error.error?.message || 'Failed to fetch from Groq API');
    }

    const data = (await response.json()) as GroqResponse;
    return data.choices[0].message.content;
}

export async function runAgenticReview(employee: EmployeeData, policyText: string, apiKey: string, onProgress: (step: number, output: string) => void): Promise<string> {
    if (!apiKey) {
        throw new Error('Groq API Key is missing. Please add it in Settings.');
    }

    // AGENT 1: Senior HR Data Analyst
    onProgress(1, "Analyst Agent reviewing metrics...");

    const analystPrompt = `You are a Senior HR Data Analyst. Analyze the following employee metrics. Output a concise, 2-sentence summary identifying the exact root causes of their burnout or flight risk.

Employee ID: ${employee.id}
Department: ${employee.department}
Hours Worked (weekly): ${employee.hoursWorked}
Satisfaction Score (out of 5): ${employee.satisfactionScore}
Time Since Last Promotion: ${employee.lastPromotion}
Attrition Risk Score: ${employee.attritionRisk}%`;

    const analystSummary = await fetchGroq([
        { role: 'system', content: 'You are a Senior HR Data Analyst.' },
        { role: 'user', content: analystPrompt }
    ], apiKey);

    onProgress(2, "Manager Agent consulting handbook...");

    // AGENT 2: HR Operations Manager
    const managerPrompt = `You are an empathetic yet strictly compliant HR Operations Manager. Read the Analyst's summary and the provided Company Policy text. Draft a 3-step intervention plan to retain this employee. You MUST explicitly cite the provided policy text in your plan. Format as a clean, readable report.

ANALYST SUMMARY:
${analystSummary}

COMPANY POLICY TEXT:
${policyText || 'Standard corporate policies apply (no specific handbook provided).'}
`;

    const managerPlan = await fetchGroq([
        { role: 'system', content: 'You are an empathetic yet strictly compliant HR Operations Manager.' },
        { role: 'user', content: managerPrompt }
    ], apiKey);

    onProgress(3, "Review complete.");
    return managerPlan;
}
