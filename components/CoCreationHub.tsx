import React, { useState, useRef } from 'react';
import type { Submission } from '../types';
import { ArrowUpTrayIcon, CameraIcon, XMarkIcon, TrashIcon } from './icons';

interface CoCreationHubProps {
  submissions: Submission[];
  onAddSubmission: (submission: Omit<Submission, 'id' | 'createdAt' | 'status'>) => void;
}

const CoCreationHub: React.FC<CoCreationHubProps> = ({ submissions, onAddSubmission }) => {
    const [activeTab, setActiveTab] = useState<'student' | 'merchant' | 'status'>('student');
    const [textDescription, setTextDescription] = useState('');
    const [imagePreview, setImagePreview] = useState<string | null>(null);
    const fileInputRef = useRef<HTMLInputElement>(null);
    const [isProcessing, setIsProcessing] = useState(false);
    const [aiResult, setAiResult] = useState<any>(null);

    const handleImageChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                setImagePreview(reader.result as string);
            };
            reader.readAsDataURL(file);
        }
    };

    const handleStudentSubmit = async () => {
        if (!textDescription && !imagePreview) return;
        setIsProcessing(true);
        // Simulate AI processing
        await new Promise(resolve => setTimeout(resolve, 2000));
        const calories = Math.floor(Math.random() * 500) + 300;
        setAiResult({
            name: '智能识别结果 (模拟)',
            chineseName: textDescription ? textDescription.slice(0, 10) : '图片菜品',
            calories,
            protein: (calories * 0.05).toFixed(0),
            carbs: (calories * 0.12).toFixed(0),
            fat: (calories * 0.03).toFixed(0),
        });
        setIsProcessing(false);
    };
    
    const handleConfirmSubmission = () => {
        onAddSubmission({
            uploaderRole: 'student',
            uploaderName: '匿名学生',
            textDescription: textDescription || undefined,
            imageUrl: imagePreview || undefined,
            aiGeneratedData: aiResult
        });
        setAiResult(null);
        setTextDescription('');
        setImagePreview(null);
    }
    
    const clearImage = () => {
        setImagePreview(null);
        if (fileInputRef.current) {
            fileInputRef.current.value = "";
        }
    }


    const StatusPill: React.FC<{ status: Submission['status'] }> = ({ status }) => {
        const styles = {
            pending: 'bg-yellow-100 text-yellow-800',
            approved: 'bg-green-100 text-green-800',
            rejected: 'bg-red-100 text-red-800',
        };
        const text = {
            pending: '审核中',
            approved: '已采纳',
            rejected: '已拒绝',
        }
        return <span className={`px-2 py-1 text-xs font-medium rounded-full ${styles[status]}`}>{text[status]}</span>;
    };

    const tabButtonStyle = "w-full py-2.5 text-sm font-semibold rounded-full transition-all duration-300";
    const activeTabStyle = "bg-white shadow-md text-[#CFC7B4]";
    const inactiveTabStyle = "text-gray-600 hover:bg-white/50";

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl font-bold text-gray-800">数据共建中心</h2>
        <p className="text-gray-500">帮助我们一起完善校园美食数据库！</p>
      </div>

      <div className="flex space-x-2 p-1.5 bg-gray-200/70 rounded-full">
        <button onClick={() => setActiveTab('student')} className={`${tabButtonStyle} ${activeTab === 'student' ? activeTabStyle : inactiveTabStyle}`}>学生上传</button>
        <button onClick={() => setActiveTab('merchant')} className={`${tabButtonStyle} ${activeTab === 'merchant' ? activeTabStyle : inactiveTabStyle}`}>商家上传</button>
        <button onClick={() => setActiveTab('status')} className={`${tabButtonStyle} ${activeTab === 'status' ? activeTabStyle : inactiveTabStyle}`}>我的提交</button>
      </div>

      <div className="bg-white/70 backdrop-blur-[12px] p-6 rounded-[24px] border border-black/5 shadow-lg shadow-black/5 min-h-[400px]">
        {activeTab === 'student' && (
            <div className="space-y-4">
                <h3 className="font-semibold">分享你吃到的美食</h3>
                <input type="file" ref={fileInputRef} onChange={handleImageChange} className="hidden" accept="image/*" />
                <div 
                    onClick={() => fileInputRef.current?.click()}
                    className="border-2 border-dashed border-gray-300 rounded-2xl p-6 text-center cursor-pointer hover:border-[#CFC7B4] hover:bg-gray-50/50 transition-colors relative"
                >
                    {imagePreview ? (
                        <>
                            <img src={imagePreview} alt="food preview" className="w-full h-40 object-contain rounded-lg" />
                            <button onClick={(e) => { e.stopPropagation(); clearImage(); }} className="absolute top-2 right-2 bg-white/70 p-1.5 rounded-full text-gray-600 hover:text-red-500 hover:bg-red-50">
                                <TrashIcon className="w-5 h-5"/>
                            </button>
                        </>
                    ) : (
                        <>
                            <CameraIcon className="mx-auto h-10 w-10 text-gray-400" />
                            <p className="mt-2 text-sm font-semibold text-gray-700">点击上传食物照片</p>
                            <p className="text-xs text-gray-500 mt-1">智能识别菜品与营养</p>
                        </>
                    )}
                </div>

                <textarea 
                    value={textDescription}
                    onChange={e => setTextDescription(e.target.value)}
                    rows={4} 
                    placeholder="或者，详细描述一下这道菜，比如：A食堂二楼的番茄炒蛋..." 
                    className="w-full p-3 border border-black/5 bg-white/70 rounded-2xl focus:outline-none focus:ring-2 focus:ring-[#CFC7B4]"
                />
                <button
                    onClick={handleStudentSubmit}
                    disabled={isProcessing || (!textDescription && !imagePreview)}
                    className="w-full bg-[#CFC7B4] text-white font-bold py-3 px-4 rounded-full transition-colors disabled:bg-gray-400 flex items-center justify-center gap-2 shadow-md hover:shadow-lg hover:-translate-y-0.5"
                >
                    {isProcessing ? (
                        <>
                            <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                            AI 识别中...
                        </>
                    ) : (
                        <>
                           <ArrowUpTrayIcon className="w-5 h-5"/>
                           提交 AI 识别营养
                        </>
                    )}
                </button>
            </div>
        )}
        {activeTab === 'merchant' && (
            <div className="text-center text-gray-500 py-16">
                <h3 className="font-semibold text-lg text-gray-700">商家入驻通道</h3>
                <p>功能即将上线，敬请期待！</p>
            </div>
        )}
        {activeTab === 'status' && (
            <div className="space-y-4">
                <h3 className="font-semibold">我的提交记录</h3>
                {submissions.length > 0 ? (
                    <ul className="space-y-3">
                        {submissions.map(sub => (
                           <li key={sub.id} className="p-3 rounded-xl bg-gray-50 flex justify-between items-center">
                               <div>
                                   <p className="font-medium text-gray-800">{sub.textDescription || '图片上传'}</p>
                                   <p className="text-xs text-gray-500">{new Date(sub.createdAt).toLocaleString()}</p>
                               </div>
                               <StatusPill status={sub.status} />
                           </li>
                        ))}
                    </ul>
                ) : (
                    <p className="text-center text-gray-500 py-10">你还没有提交过任何数据。</p>
                )}
            </div>
        )}
      </div>

       {aiResult && (
         <div className="fixed inset-0 bg-black bg-opacity-60 backdrop-blur-sm flex items-center justify-center z-50 p-4" onClick={() => setAiResult(null)}>
             <div className="bg-white rounded-3xl shadow-2xl p-6 w-full max-w-sm text-center" onClick={e => e.stopPropagation()}>
                <h3 className="font-bold text-lg">AI 识别结果 (模拟)</h3>
                <p className="text-sm text-gray-500 mb-4">请确认信息是否准确</p>
                <div className="bg-gray-50 p-4 rounded-xl space-y-2 text-left">
                    <p><strong>菜品名:</strong> {aiResult.chineseName}</p>
                    <p><strong>热量:</strong> {aiResult.calories} kcal</p>
                    <p><strong>蛋白质:</strong> {aiResult.protein} g</p>
                    <p><strong>碳水:</strong> {aiResult.carbs} g</p>
                    <p><strong>脂肪:</strong> {aiResult.fat} g</p>
                </div>
                <div className="mt-6 flex gap-2">
                    <button onClick={() => setAiResult(null)} className="w-full py-2 bg-gray-100 text-gray-700 rounded-full text-sm font-semibold hover:bg-gray-200">
                        取消
                    </button>
                    <button onClick={handleConfirmSubmission} className="w-full py-2 bg-[#CFC7B4] text-white rounded-full text-sm font-semibold hover:bg-[#bcae96]">
                        确认并提交
                    </button>
                </div>
             </div>
         </div>
       )}
    </div>
  );
};

export default CoCreationHub;