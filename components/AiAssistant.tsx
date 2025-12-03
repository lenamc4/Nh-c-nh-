import React, { useState } from 'react';
import { Task } from '../types';
import { analyzeData } from '../services/gemini';
import { Sparkles, X, Loader2, ScrollText, Bot } from 'lucide-react';
import ReactMarkdown from 'react-markdown';

interface AiAssistantProps {
  isOpen: boolean;
  onClose: () => void;
  data: Task[];
}

export const AiAssistant: React.FC<AiAssistantProps> = ({ isOpen, onClose, data }) => {
  const [analysis, setAnalysis] = useState<string>('');
  const [loading, setLoading] = useState(false);

  const handleAnalyze = async () => {
    setLoading(true);
    const result = await analyzeData(data);
    setAnalysis(result);
    setLoading(false);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-fade-in">
      <div className="bg-white w-full max-w-2xl rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[85vh]">
        {/* Header */}
        <div className="bg-gradient-to-r from-blue-700 to-indigo-700 p-6 flex justify-between items-center text-white">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-white/10 rounded-lg backdrop-blur-md">
              <Bot className="w-6 h-6 text-white" />
            </div>
            <div>
              <h2 className="text-xl font-bold">Trợ Lý Văn Phòng Ảo</h2>
              <p className="text-blue-100 text-sm">Hỗ trợ rà soát, nhắc việc và báo cáo tự động</p>
            </div>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-white/20 rounded-full transition-colors text-white/80 hover:text-white">
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 flex-1 overflow-y-auto bg-slate-50">
          {!analysis && !loading && (
            <div className="flex flex-col items-center justify-center h-full py-10 text-center">
              <div className="bg-white p-6 rounded-full shadow-lg mb-6 ring-1 ring-slate-100">
                <ScrollText className="w-12 h-12 text-blue-600" />
              </div>
              <h3 className="text-xl font-bold text-slate-800 mb-2">Sẵn sàng rà soát công việc</h3>
              <p className="text-slate-500 max-w-md mb-8 leading-relaxed">
                Tôi có thể giúp bạn tổng hợp các đầu việc quá hạn, phát hiện các điểm nghẽn trong quy trình và soạn thảo email nhắc nhở cán bộ.
              </p>
              <button 
                onClick={handleAnalyze}
                className="px-8 py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-xl shadow-lg shadow-blue-200 transition-all transform hover:-translate-y-1 flex items-center gap-2"
              >
                <Sparkles className="w-5 h-5" />
                Bắt đầu Rà soát
              </button>
            </div>
          )}

          {loading && (
            <div className="flex flex-col items-center justify-center h-64">
              <div className="relative">
                <div className="w-16 h-16 border-4 border-blue-100 border-t-blue-600 rounded-full animate-spin"></div>
                <Bot className="w-6 h-6 text-blue-600 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />
              </div>
              <p className="text-slate-800 font-semibold mt-6 text-lg">Đang phân tích dữ liệu văn bản...</p>
              <p className="text-slate-500 text-sm mt-1">Đang kiểm tra các thời hạn xử lý</p>
            </div>
          )}

          {analysis && !loading && (
            <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
                <div className="prose prose-slate prose-headings:text-blue-800 prose-a:text-blue-600 max-w-none">
                    <ReactMarkdown>{analysis}</ReactMarkdown>
                </div>
            </div>
          )}
        </div>
        
        {/* Footer */}
        {analysis && (
            <div className="p-4 border-t border-slate-200 bg-white flex justify-end gap-3 shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.05)]">
                <button 
                    onClick={() => setAnalysis('')}
                    className="px-4 py-2 text-slate-600 hover:bg-slate-100 rounded-lg transition-colors font-medium text-sm border border-slate-200"
                >
                    Phân tích lại
                </button>
                <button 
                    onClick={onClose}
                    className="px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors font-medium text-sm shadow-sm"
                >
                    Đóng
                </button>
            </div>
        )}
      </div>
    </div>
  );
};