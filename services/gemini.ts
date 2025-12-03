import { GoogleGenAI } from "@google/genai";
import { Task } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const analyzeData = async (data: Task[]): Promise<string> => {
  try {
    // Filter to focus on critical items
    const overdue = data.filter(t => t.status === 'overdue');
    const urgent = data.filter(t => t.isUrgent && t.status !== 'completed');
    const near = data.filter(t => t.status === 'near_deadline');
    
    const summary = `
    TỔNG QUAN DỮ LIỆU:
    - Tổng số việc: ${data.length}
    - Quá hạn: ${overdue.length}
    - Khẩn cấp chưa xong: ${urgent.length}
    - Sắp đến hạn: ${near.length}

    CHI TIẾT MỘT SỐ VIỆC CẦN LƯU Ý:
    ${[...overdue, ...urgent, ...near].slice(0, 10).map(t => 
      `- [${t.status === 'overdue' ? 'QUÁ HẠN' : t.isUrgent ? 'KHẨN' : 'SẮP HẾT HẠN'}] VB số ${t.docNumber}: "${t.content}" do ${t.assignee} phụ trách (Hạn: ${t.deadline})`
    ).join('\n')}
    `;

    const prompt = `
      Bạn là Trợ lý Ảo Văn phòng chuyên nghiệp của UBND. Nhiệm vụ của bạn là hỗ trợ Chuyên viên văn phòng quản lý tiến độ công việc.
      
      Dựa trên dữ liệu sau:
      ${summary}

      Vui lòng thực hiện các yêu cầu sau bằng ngôn ngữ hành chính trang trọng, ngắn gọn:
      1. **Đánh giá tình hình**: Nhận xét chung về tiến độ xử lý văn bản. Có đang bị tồn đọng nhiều không?
      2. **Cảnh báo rủi ro**: Chỉ ra những cán bộ hoặc nhóm việc đang bị chậm trễ nghiêm trọng.
      3. **Dự thảo Email nhắc nhở**: Soạn một mẫu email chung (lịch sự nhưng kiên quyết) để gửi cho các cán bộ có việc quá hạn/sắp hết hạn.
      4. **Đề xuất hành động**: Gợi ý 2-3 việc cần làm ngay để giải quyết tồn đọng.

      Định dạng kết quả bằng Markdown đẹp mắt.
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });

    return response.text || "Hệ thống AI đang bận, vui lòng thử lại sau.";
  } catch (error) {
    console.error("Gemini Analysis Error:", error);
    return "Không thể kết nối với trợ lý AI. Vui lòng kiểm tra lại cấu hình API.";
  }
};