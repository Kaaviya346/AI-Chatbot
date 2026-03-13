import { GoogleGenerativeAI } from '@google/generative-ai';

export const testAvailableModels = async (apiKey) => {
  const modelsToTest = [
    'models/gemini-2.5-flash',
    'models/gemini-1.5-pro',
    'models/gemini-pro',
    'models/gemini-1.5-flash-8b'
  ];

  const results = [];

  for (const modelName of modelsToTest) {
    try {
      const genAI = new GoogleGenerativeAI(apiKey);
      const model = genAI.getGenerativeModel({ 
        model: modelName,
        apiVersion: 'v1beta'
      });
      
      // Simple test
      const result = await model.generateContent('Say "test" if you are working');
      const response = await result.response;
      
      results.push({
        model: modelName,
        working: true,
        response: response.text()
      });
    } catch (error) {
      results.push({
        model: modelName,
        working: false,
        error: error.message
      });
    }
  }

  console.table(results);
  return results;
};