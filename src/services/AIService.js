// Simple dictionary-based Toxicity Filter Stub
// In a real app, this would call OpenAI/Google Gemini API

const TOXIC_WORDS = [
    'hate', 'stupid', 'idiot', 'kill', 'ugly', 'attack', 'bomb', 'threat'
];

export const checkContent = async (text) => {
    if (!text) return { isSafe: true };

    const lowerText = text.toLowerCase();
    const foundToxicWord = TOXIC_WORDS.find(word => lowerText.includes(word));

    if (foundToxicWord) {
        return {
            isSafe: false,
            flag: 'Toxicity/Harassment',
            suggestion: `Your post contains language that may be harmful ("${foundToxicWord}"). Please keep Snap a safe space.`
        };
    }

    // Political/Inflammatory Heuristic Stub
    if (lowerText.includes('politics') || lowerText.includes('vote') || lowerText.includes('election')) {
        return {
            isSafe: true, // We don't block, but we might flag internally
            flag: 'Political',
            suggestion: 'Please ensure your political commentary remains respectful.'
        };
    }

    return { isSafe: true };
};
