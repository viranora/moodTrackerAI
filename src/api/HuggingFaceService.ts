import axios from 'axios';
import { HF_API_TOKEN } from '@env';

const API_TOKEN = HF_API_TOKEN; 
const API_URL = "https://router.huggingface.co/hf-inference/models/tabularisai/multilingual-sentiment-analysis";

export const analyzeSentiment = async (
  text: string,
): Promise<'pozitif' | 'negatif' | 'nötr'> => {
  try {
    const response = await axios.post(
      API_URL,
      { 
        inputs: text,
        options: {
          wait_for_model: true 
        }
      },
      {
        headers: {
          Authorization: `Bearer ${API_TOKEN}`,
          'Content-Type': 'application/json',
        },
      },
    );

    const labels = response.data[0]; 

    // En yüksek skoru bul
    let bestLabel = 'nötr';
    let maxScore = 0;

    for (const label of labels) {
      if (label.score > maxScore) {
        maxScore = label.score;
        if (label.label.toLowerCase().includes('pos')) {
          bestLabel = 'pozitif';
        } else if (label.label.toLowerCase().includes('neg')) {
          bestLabel = 'negatif';
        } else {
          bestLabel = 'nötr';
        }
      }
    }
    
    return bestLabel as 'pozitif' | 'negatif' | 'nötr';

  } catch (error: any) {
    console.error(
      'Hugging Face API Error:',
      error.response ? error.response.data : error.message,
    );
    throw new Error('AI analizi sırasında bir hata oluştu.');
  }
};