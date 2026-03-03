import { GoogleGenAI, Type } from "@google/genai";
import { AspectRatio, Resolution, DesignAnalysis, InnovationStyleId, Generation } from "../types";

// ... (keep existing helper functions)

/**
 * Phase 1: Innovation & Marketing Analysis
 */
export const analyzeInnovationConcept = async (
  productImagesBase64: string[],
  styleId: InnovationStyleId,
  userContext: string,
  generation?: Generation,
  apiKey?: string
): Promise<DesignAnalysis[]> => {
  try {
    const ai = getAiClient(apiKey);
    const modelId = 'gemini-3-flash-preview';
    const parts: any[] = [];

    let stylePrompt = "";
    switch (styleId) {
      case 'new_needs':
        stylePrompt = "Tập trung vào nhu cầu và tâm lý xã hội đang có nhu cầu mới nào để sáng tạo sản phẩm. Ví dụ: Nếu là son, hãy nghĩ đến nhu cầu của nam giới và thiết kế phù hợp cho nam. Dựa vào sản phẩm gửi lên để sáng tạo ý tưởng sản phẩm mới kế thừa logic có sẵn nhưng phải edit cho phù hợp.";
        break;
      case 'new_trends':
        stylePrompt = "Tập trung vào xu hướng mới của xã hội (ví dụ: mỹ phẩm thuần chay, bền vững). Lên các ý tưởng sáng tạo sản phẩm có xu hướng gì dựa vào sản phẩm đã gửi lên để sáng tạo ra sản phẩm mới kế thừa logic có sẵn nhưng phải edit cho phù hợp.";
        break;
      case 'new_tech':
        stylePrompt = "Tập trung vào đổi mới công nghệ làm sản phẩm hoặc chất liệu làm sản phẩm (ví dụ: từ nhựa sang thủy tinh). Phải giải thích tại sao sử dụng công nghệ/chất liệu đó trong phần 'techExplanation'. Kế thừa logic có sẵn nhưng phải edit cho phù hợp.";
        break;
      case 'new_culture':
        stylePrompt = "Thiết kế lại sản phẩm theo phong cách văn hóa nhưng PHẢI GIỮ NGUYÊN CHẤT LIỆU GỐC của sản phẩm. NẾU người dùng có yêu cầu văn hóa hoặc thị trường cụ thể trong phần bối cảnh, hãy ưu tiên thực hiện theo đó. NẾU KHÔNG có yêu cầu cụ thể, hãy mặc định tối ưu cho thị trường Mỹ (ví dụ: Cowboy, Native American, Modern Americana, v.v.) nhưng vẫn phải sáng tạo và phù hợp với sản phẩm gốc.";
        break;
      case 'new_aesthetics':
        stylePrompt = `Thiết kế sản phẩm theo gu thẩm mỹ phù hợp với thế hệ ${generation || 'Gen Z'}. Ví dụ: Gen Z thích màu nổi bật, thiết kế độc đáo. Sáng tạo sản phẩm phù hợp với giá trị thẩm mỹ của thế hệ này, kế thừa logic có sẵn nhưng phải edit cho phù hợp.`;
        break;
      case 'new_concepts':
        stylePrompt = "Sáng tạo sản phẩm tạo ra hẳn một thị trường mới chưa ai làm, một khái niệm mới. Phải nói rõ cơ hội thị trường trong phần 'marketOpportunity'. Ví dụ: Lợi khuẩn bao tử thay vì lợi khuẩn đường ruột. Tạo sản phẩm có khái niệm mới hoàn toàn mà thị trường chưa có, kế thừa logic có sẵn và edit cho phù hợp.";
        break;
      case 'new_expertise':
        stylePrompt = "Tư vấn các phương thức tiếp thị mới để có khách hàng. GIỮ NGUYÊN THIẾT KẾ MẶC ĐỊNH của sản phẩm (optimizedPrompt phải mô tả đúng sản phẩm gốc) trừ khi người dùng có yêu cầu thay đổi thiết kế cụ thể trong phần bối cảnh. Tập trung vào tư duy tư vấn về bán hàng và giải pháp sản phẩm giúp tiếp thị hiệu quả trong phần 'marketingStrategy'.";
        break;
      case 'new_context':
        stylePrompt = "Lên ý tưởng cho các phương thức tiếp thị mới dựa trên bối cảnh sử dụng cụ thể. GIỮ NGUYÊN THIẾT KẾ MẶC ĐỊNH của sản phẩm (optimizedPrompt phải mô tả đúng sản phẩm gốc) trừ khi người dùng có yêu cầu thay đổi thiết kế cụ thể trong phần bối cảnh. Tập trung vào chiến lược tiếp thị trong phần 'marketingStrategy'.";
        break;
    }

    let promptText = `
      Bạn là một Giám đốc Sáng tạo và Chuyên gia Chiến lược Sản phẩm/Marketing hàng đầu.
      
      DỮ LIỆU ĐẦU VÀO: ${productImagesBase64.length} hình ảnh sản phẩm.
      BỐI CẢNH NGƯỜI DÙNG: "${userContext || "Phân tích và sáng tạo sản phẩm/marketing"}"
      PHONG CÁCH SÁNG TẠO: "${styleId}"
      HƯỚNG DẪN CỤ THỂ: ${stylePrompt}

      NHIỆM VỤ CỦA BẠN:
      1. **PHÂN TÍCH DANH TÍNH**: Xác định chính xác sản phẩm trong ảnh.
      2. **SÁNG TẠO 5 Ý TƯỞNG**: Dựa trên phong cách sáng tạo được chọn.
      
      QUY TẮC QUAN TRỌNG:
      1. **ƯU TIÊN BỐI CẢNH**: Luôn ưu tiên thực hiện theo các yêu cầu cụ thể trong "BỐI CẢNH NGƯỜI DÙNG" nếu có.
      2. **GIỮ VỮNG LOGIC**: Kế thừa các đặc điểm cốt lõi của sản phẩm gốc nhưng cải tiến/chỉnh sửa cho phù hợp với phong cách mới.
      3. **TẬP TRUNG TRỌNG ĐIỂM**: Mỗi ý tưởng phải thể hiện rõ nét đặc trưng của phong cách sáng tạo đã chọn.

      TẠO 5 Ý TƯỞNG (JSON) BẰNG TIẾNG VIỆT (trừ optimizedPrompt):
      1. 'conceptName': Tên sáng tạo cho ý tưởng.
      2. 'occasion': Bối cảnh sử dụng/Dịp cụ thể.
      3. 'targetAudience': Đối tượng khách hàng mục tiêu.
      4. 'keyMessage': Thông điệp giá trị cốt lõi.
      5. 'reasoning': Giải thích lý do thiết kế/chiến lược này hiệu quả.
      6. 'techExplanation': (Chỉ dành cho Công Nghệ Mới) Giải thích tại sao chọn công nghệ/chất liệu này.
      7. 'marketOpportunity': (Chỉ dành cho Khái Niệm Mới) Phân tích cơ hội thị trường tại sao khái niệm này tiềm năng.
      8. 'marketingStrategy': (Chỉ dành cho Chuyên Môn/Bối Cảnh Mới) Tư vấn chi tiết giải pháp tiếp thị/bán hàng.
      9. 'strengths': Các điểm mạnh về thị giác/tính năng.
      10. 'weaknesses': Những điều cần tránh.
      11. 'optimizedPrompt': Một prompt tiếng Anh chuyên nghiệp, chi tiết để tạo ảnh sản phẩm này. BẮT BUỘC PHẢI CÓ.
    `;

    parts.push({ text: promptText });
    productImagesBase64.forEach((base64) => {
      parts.push({ inlineData: { mimeType: 'image/png', data: base64 } });
    });

    const response = await ai.models.generateContent({
      model: modelId,
      contents: { parts },
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              conceptName: { type: Type.STRING },
              occasion: { type: Type.STRING },
              targetAudience: { type: Type.STRING },
              keyMessage: { type: Type.STRING },
              reasoning: { type: Type.STRING },
              techExplanation: { type: Type.STRING },
              marketOpportunity: { type: Type.STRING },
              marketingStrategy: { type: Type.STRING },
              strengths: { type: Type.ARRAY, items: { type: Type.STRING } },
              weaknesses: { type: Type.ARRAY, items: { type: Type.STRING } },
              optimizedPrompt: { type: Type.STRING }
            },
            required: ["conceptName", "optimizedPrompt", "keyMessage", "strengths", "weaknesses"]
          }
        }
      }
    });

    const text = response.text;
    if (!text) throw new Error("Không thể tạo phân tích");
    const results = JSON.parse(text) as DesignAnalysis[];
    return Array.isArray(results) ? results : [results];

  } catch (error) {
    handleGeminiError(error);
    throw error;
  }
};

// Helper: get AI client with runtime key or fallback to env var
const getAiClient = (apiKey?: string): GoogleGenAI => {
  const key = apiKey || process.env.API_KEY;
  if (!key || key.trim().length < 10) {
    throw new Error("Chưa có API Key. Vui lòng nhập Gemini API Key vào ô phía trên.");
  }
  return new GoogleGenAI({ apiKey: key.trim() });
};

// Helper to format errors nicely
const handleGeminiError = (error: any) => {
  console.error("Gemini API Raw Error:", error);

  let msg = error.message || error.toString();

  // Try to inspect the full error object if possible
  try {
    const stringified = JSON.stringify(error);
    if (stringified.includes("429") || stringified.includes("RESOURCE_EXHAUSTED")) {
      msg = "RESOURCE_EXHAUSTED";
    }
    if (stringified.includes("503") || stringified.includes("Overloaded") || stringified.includes("overloaded")) {
      msg = "503 Overloaded";
    }
    if (stringified.includes("500") || stringified.includes("Internal Server Error")) {
      msg = "500 Internal Server Error";
    }
  } catch (e) { }

  if (msg.includes("429") || msg.includes("RESOURCE_EXHAUSTED") || msg.includes("quota")) {
    throw new Error("⚠️ Đã hết hạn mức (Quota) API miễn phí hoặc đang bị giới hạn tốc độ. Vui lòng đợi một chút rồi thử lại.");
  }

  if (msg.includes("503") || msg.includes("overloaded") || msg.includes("Overloaded")) {
    throw new Error("⚠️ Máy chủ AI đang quá tải (503). Vui lòng đợi 10-15 giây rồi thử lại.");
  }

  if (msg.includes("500") || msg.includes("Internal Server Error")) {
    throw new Error("⚠️ Lỗi máy chủ Google (500). Vui lòng thử lại, hệ thống đang gặp sự cố tạm thời.");
  }

  throw error;
};

/**
 * Phase 1: Deep Insight Analysis
 */
export const analyzeDesignConcept = async (
  productImagesBase64: string[],
  userContext: string,
  apiKey?: string
): Promise<DesignAnalysis[]> => {
  try {
    const ai = getAiClient(apiKey);
    const modelId = 'gemini-3-flash-preview';
    const parts: any[] = [];

    let promptText = `
      You are a Visionary Creative Director and Product Strategist.
      
      INPUT: ${productImagesBase64.length} images.
      CONTEXT FROM USER: "${userContext || "Market analysis and redesign"}"

      YOUR MISSION:
      1. **DEEP IDENTITY ANALYSIS**: Detect EXACTLY who or what is in the image. 
      2. **BRAINSTORM 5 CONCEPTS**:
         - Create concepts that bridge the "Subject Identity" with the "User Context".

      CRITICAL RULES:
      1. **PRESERVE CORE IDENTITY**: If it's a specific character or item, keep its recognizable features.
      2. **MATERIAL REALISM**: Maintain the material family appropriate for the concept.

      GENERATE 5 CONCEPTS (JSON):
      For each concept, define in VIETNAMESE (except optimizedPrompt):
      1. 'conceptName': Creative name.
      2. 'occasion': Specific usage/season (e.g., Summer, Tet Holiday, Gift).
      3. 'targetAudience': Who is this for?
      4. 'keyMessage': A slogan focusing on value.
      5. 'reasoning': EXPLAIN WHY you created this concept? What problem does it solve or what emotion does it evoke? (Write 2-3 sentences).
      6. 'strengths': Best visual features.
      7. 'weaknesses': What to avoid.
      8. 'optimizedPrompt': A professional English prompt describing the subject in this specific concept. MANDATORY.
    `;

    parts.push({ text: promptText });
    productImagesBase64.forEach((base64) => {
      parts.push({ inlineData: { mimeType: 'image/png', data: base64 } });
    });

    const response = await ai.models.generateContent({
      model: modelId,
      contents: { parts },
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              conceptName: { type: Type.STRING },
              occasion: { type: Type.STRING },
              targetAudience: { type: Type.STRING },
              keyMessage: { type: Type.STRING },
              reasoning: { type: Type.STRING },
              strengths: { type: Type.ARRAY, items: { type: Type.STRING } },
              weaknesses: { type: Type.ARRAY, items: { type: Type.STRING } },
              optimizedPrompt: { type: Type.STRING }
            },
            required: ["conceptName", "optimizedPrompt", "keyMessage", "strengths", "weaknesses"]
          }
        }
      }
    });

    const text = response.text;
    if (!text) throw new Error("No analysis generated");
    const results = JSON.parse(text) as DesignAnalysis[];
    return Array.isArray(results) ? results : [results];

  } catch (error) {
    handleGeminiError(error);
    throw error;
  }
};

/**
 * Analyzes Reference Image + Specific Prompt (+ Optional Design Reference)
 */
export const analyzeCustomConcepts = async (
  base64Reference: string,
  userPrompt: string,
  styleName: string | undefined,
  base64DesignRef?: string | null,
  apiKey?: string
): Promise<DesignAnalysis[]> => {
  try {
    const ai = getAiClient(apiKey);
    const modelId = 'gemini-3-flash-preview';
    const parts: any[] = [];

    const promptText = `
      You are a Senior Art Director & Brand Strategist.
      
      INPUT DATA:
      - IMAGE 1: The "SUBJECT".
      ${base64DesignRef ? '- IMAGE 2: The "DESIGN REFERENCE" (Style Source).' : ''}
      - USER INSTRUCTION: "${userPrompt}"
      ${styleName ? `- STYLE FILTER: "${styleName}"` : ""}

      YOUR MISSION:
      Generate 5 HIGH-END CREATIVE CONCEPTS that elevate the Subject.

      METHODOLOGY:
      1. **Understand the Subject (Image 1)**: Keep its core identity.
      ${base64DesignRef ? `
      2. **Deconstruct the Design Reference (Image 2)**:
         - EXTRACT the "Visual DNA" (Lighting, Color, Vibe).
      3. **Synthesize & Elevate**:
         - Apply the Visual DNA of (2) to Subject (1).
      ` : '2. Modify the Subject according to the User Instruction with high creativity.'}
      
      GENERATE 5 VARIATIONS (JSON) IN VIETNAMESE (except optimizedPrompt):
      For each variation:
      1. 'conceptName': Name of the concept.
      2. 'occasion': Context of use.
      3. 'targetAudience': Target demographic.
      4. 'keyMessage': Why is this better?
      5. 'reasoning': EXPLAIN THE DESIGN RATIONALE. Why does this mix of elements work effectively?
      6. 'strengths': Key visual elements borrowed from Design Ref or created.
      7. 'weaknesses': What strictly to avoid.
      8. 'optimizedPrompt': A detailed ENGLISH prompt. MANDATORY.
         - Structure: [Subject Description] + [Context/Background] + [Lighting/Style] + [User Instruction details].
         - Keywords: "High quality", "Masterpiece", "Trending on ArtStation", "Commercial Photography".
    `;

    parts.push({ text: promptText });
    // Image 1: Subject
    parts.push({ inlineData: { mimeType: 'image/png', data: base64Reference } });

    // Image 2: Design Ref (Optional)
    if (base64DesignRef) {
      parts.push({ inlineData: { mimeType: 'image/png', data: base64DesignRef } });
    }

    const response = await ai.models.generateContent({
      model: modelId,
      contents: { parts },
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              conceptName: { type: Type.STRING },
              occasion: { type: Type.STRING },
              targetAudience: { type: Type.STRING },
              keyMessage: { type: Type.STRING },
              reasoning: { type: Type.STRING },
              strengths: { type: Type.ARRAY, items: { type: Type.STRING } },
              weaknesses: { type: Type.ARRAY, items: { type: Type.STRING } },
              optimizedPrompt: { type: Type.STRING }
            },
            required: ["conceptName", "optimizedPrompt", "keyMessage", "strengths", "weaknesses"]
          }
        }
      }
    });

    const text = response.text;
    if (!text) throw new Error("No analysis generated");
    const results = JSON.parse(text) as DesignAnalysis[];
    return Array.isArray(results) ? results : [results];

  } catch (error) {
    handleGeminiError(error);
    throw error;
  }
};

/**
 * Phase 2: Text to Image (Insight Mode)
 */
export const generateDesignVariation = async (
  optimizedPrompt: string,
  config: { aspectRatio: AspectRatio; resolution: Resolution },
  apiKey?: string
): Promise<string> => {
  try {
    if (!optimizedPrompt) throw new Error("Prompt is empty");
    const ai = getAiClient(apiKey);

    // Model Selection logic
    const isPro = config.resolution === '2K';
    const modelId = isPro ? 'gemini-3.1-flash-image-preview' : 'gemini-2.5-flash-image';

    // Strict prompt to ensure image output
    const parts = [{ text: `Generate a high-quality product image based on this description: "${optimizedPrompt}" \n\nIMPORTANT: Return ONLY the generated image. Do NOT provide any text description or conversational response.` }];

    const imageConfig: any = {
      aspectRatio: config.aspectRatio
    };
    if (isPro) {
      imageConfig.imageSize = '2K';
    }

    const response = await ai.models.generateContent({
      model: modelId,
      contents: { parts },
      config: {
        imageConfig: imageConfig
      }
    });

    return extractImageFromResponse(response);
  } catch (error) {
    handleGeminiError(error);
    throw error;
  }
};

/**
 * Custom Mode: Reference Image + Prompt (+ Design Ref) -> Image
 */
export const generateImageFromReference = async (
  base64Reference: string,
  userPrompt: string,
  config: { aspectRatio: AspectRatio; resolution?: Resolution },
  base64DesignRef?: string | null,
  apiKey?: string
): Promise<string> => {
  try {
    const ai = getAiClient(apiKey);

    // Model Selection logic
    const isPro = config.resolution === '2K';
    const modelId = isPro ? 'gemini-3.1-flash-image-preview' : 'gemini-2.5-flash-image';

    const finalPrompt = `
      TASK: Generate a professional commercial image.
      
      ${base64DesignRef ? 'INPUT 1: Main Subject image. \nINPUT 2: Design Reference image (Style Source).' : 'Input Image: Reference subject image.'}
      User Instruction: "${userPrompt}"
      
      ${base64DesignRef
        ? `
        1. ANALYZE Input 2 (Design Ref): Extract the lighting, color grading, composition style, and mood.
        2. APPLY that visual style to Input 1 (Subject).
        3. INTEGRATE the Subject into a scene that matches the Input 2 context.
        4. ELEVATE the quality. Do not just copy pixels, create a cohesive commercial artwork.
        `
        : 'Modify the Subject according to the instruction.'}
      
      CRITICAL:
      - Preserve Identity of Subject (Input 1).
      - If Design Ref is present, the output MUST look like it belongs to the same brand campaign as Design Ref.
      
      IMPORTANT: Return ONLY the generated image. Do NOT provide any text description or conversational response.
    `;

    const parts: any[] = [];
    parts.push({ text: finalPrompt });
    parts.push({ inlineData: { mimeType: 'image/png', data: base64Reference } });

    if (base64DesignRef) {
      parts.push({ inlineData: { mimeType: 'image/png', data: base64DesignRef } });
    }

    const imageConfig: any = {
      aspectRatio: config.aspectRatio
    };
    if (isPro) {
      imageConfig.imageSize = '2K';
    }

    const response = await ai.models.generateContent({
      model: modelId,
      contents: { parts },
      config: {
        imageConfig: imageConfig
      }
    });

    return extractImageFromResponse(response);
  } catch (error) {
    handleGeminiError(error);
    throw error;
  }
};

// Helper to clean up code duplication
const extractImageFromResponse = (response: any): string => {
  const candidate = response.candidates?.[0];
  if (!candidate) {
    throw new Error("No candidates returned from API.");
  }

  // Check for safety blocks explicitly
  if (candidate.finishReason === 'SAFETY') {
    throw new Error("⚠️ Ảnh bị chặn bởi bộ lọc an toàn (Safety Filter). Vui lòng điều chỉnh prompt hoặc đổi ảnh mẫu.");
  }

  // Sometimes finishReason is "STOP" but content is text-only (refusal)
  const contentParts = candidate.content?.parts;
  if (!contentParts || contentParts.length === 0) {
    throw new Error("API trả về dữ liệu rỗng (No content parts).");
  }

  let base64Image = '';

  // First, look for the image part
  for (const part of contentParts) {
    if (part.inlineData && part.inlineData.data) {
      base64Image = part.inlineData.data;
      break;
    }
  }

  if (!base64Image) {
    // If no image, check if there is text. This usually means Safety Refusal or Chatty model.
    const textPart = contentParts.find((p: any) => p.text);
    if (textPart) {
      // Strip out long text if necessary, but returning the text helps debug SAFETY blocks.
      const msg = textPart.text.length > 200 ? textPart.text.substring(0, 200) + "..." : textPart.text;
      throw new Error(`AI không tạo được ảnh (Có thể do bộ lọc an toàn hoặc prompt vi phạm): "${msg}"`);
    }
    throw new Error("API không trả về dữ liệu ảnh (Unknown Error: No inlineData).");
  }

  return `data:image/png;base64,${base64Image}`;
}