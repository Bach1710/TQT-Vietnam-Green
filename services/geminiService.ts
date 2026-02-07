import { GoogleGenAI } from "@google/genai";

const apiKey = process.env.API_KEY || '';

// Initialize the client
const ai = new GoogleGenAI({ apiKey });

export const generateEcoResponse = async (prompt: string): Promise<string> => {
  if (!apiKey) {
    return "Vui lòng cấu hình API Key để sử dụng tính năng này.";
  }

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
      config: {
        systemInstruction: `Bạn là một chuyên gia về du lịch và môi trường tại Việt Nam (Eco-Guide). 
        Nhiệm vụ của bạn là cung cấp thông tin hữu ích, chính xác về các địa danh du lịch Việt Nam (Bắc, Trung, Nam) và đưa ra các lời khuyên về bảo vệ môi trường.
        Hãy trả lời ngắn gọn, súc tích, thân thiện và đầy cảm hứng.
        Nếu người dùng hỏi về du lịch, hãy lồng ghép khéo léo thông điệp bảo vệ môi trường (du lịch xanh).
        `,
      }
    });

    return response.text || "Xin lỗi, tôi không thể tạo câu trả lời lúc này.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Đã có lỗi xảy ra khi kết nối với trợ lý AI. Vui lòng thử lại sau.";
  }
};