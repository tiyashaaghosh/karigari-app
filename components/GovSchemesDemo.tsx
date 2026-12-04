
import React, { useState, useEffect } from 'react';
import { 
  ArrowLeft, FileText, Search, ExternalLink, ShieldCheck, HelpCircle, 
  Loader2, RefreshCw, BookOpen, CheckCircle2, XCircle, Info, 
  ChevronRight, ListChecks, ClipboardList, X, Bell, ShieldAlert, 
  AlertTriangle, Fingerprint, Lock, PhoneOff, Sparkles
} from 'lucide-react';
import { getGovSchemes, GovScheme, simplifySchemeText, generateApplicationGuide, getDocumentChecklist, ChecklistItem } from '../services/geminiService';

interface GovSchemesDemoProps {
  onBack: () => void;
}

const EligibilityQuiz = ({ onFinish }: { onFinish: (result: 'Eligible' | 'Possibly Eligible' | 'Not Eligible') => void }) => {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Record<number, boolean>>({});

  const questions = [
    { text: "Are you over 18 years old?", key: "age" },
    { text: "Do you practice a traditional Indian craft (like weaving, pottery, or painting)?", key: "craft" },
    { text: "Is your total family income less than ₹3,00,000 per year?", key: "income" },
    { text: "Do you have an Aadhar Card?", key: "aadhar" },
    { text: "Do you live in a rural or village area?", key: "location" },
    { text: "Have you ever received formal training in your craft?", key: "training" }
  ];

  const handleAnswer = (val: boolean) => {
    const newAnswers = { ...answers, [step]: val };
    setAnswers(newAnswers);
    if (step < questions.length - 1) {
      setStep(step + 1);
    } else {
      const yesCount = Object.values(newAnswers).filter(Boolean).length;
      const criticalNo = !newAnswers[0] || !newAnswers[1];

      if (criticalNo) {
        onFinish('Not Eligible');
      } else if (yesCount >= 5) {
        onFinish('Eligible');
      } else {
        onFinish('Possibly Eligible');
      }
    }
  };

  return (
    <div className="bg-white p-8 rounded-[2.5rem] border border-stone-200 shadow-xl max-w-lg w-full mx-auto">
      <div className="flex items-center gap-3 mb-8">
        <div className="w-10 h-10 bg-indigo-50 rounded-full flex items-center justify-center text-indigo-600">
          <ListChecks size={20} />
        </div>
        <div>
          <h3 className="text-xl font-bold text-gray-800">Eligibility Checker</h3>
          <p className="text-xs text-gray-400">Question {step + 1} of {questions.length}</p>
        </div>
      </div>

      <div className="mb-10 min-h-[100px] flex items-center justify-center text-center">
        <p className="text-xl font-medium text-gray-800 leading-relaxed">
          {questions[step].text}
        </p>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <button 
          onClick={() => handleAnswer(true)}
          className="py-4 bg-emerald-500 text-white rounded-2xl font-bold text-lg hover:bg-emerald-600 transition-all flex items-center justify-center gap-2"
        >
          <CheckCircle2 size={20} /> Yes
        </button>
        <button 
          onClick={() => handleAnswer(false)}
          className="py-4 bg-rose-500 text-white rounded-2xl font-bold text-lg hover:bg-rose-600 transition-all flex items-center justify-center gap-2"
        >
          <XCircle size={20} /> No
        </button>
      </div>
    </div>
  );
};

const GovSchemesDemo: React.FC<GovSchemesDemoProps> = ({ onBack }) => {
  const [schemes, setSchemes] = useState<GovScheme[]>([]);
  const [checklist, setChecklist] = useState<ChecklistItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isLoadingChecklist, setIsLoadingChecklist] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [simplifiedTexts, setSimplifiedTexts] = useState<Record<number, string>>({});
  const [simplifyingId, setSimplifyingId] = useState<number | null>(null);
  const [showQuiz, setShowQuiz] = useState(false);
  const [quizResult, setQuizResult] = useState<'Eligible' | 'Possibly Eligible' | 'Not Eligible' | null>(null);
  
  const [activeGuide, setActiveGuide] = useState<string | null>(null);
  const [isGeneratingGuide, setIsGeneratingGuide] = useState(false);
  const [activeGuideScheme, setActiveGuideScheme] = useState<string | null>(null);

  const [showSafetyHub, setShowSafetyHub] = useState(false);
  const [showAlerts, setShowAlerts] = useState(false);

  const fetchSchemes = async () => {
    setIsLoading(true);
    const data = await getGovSchemes();
    setSchemes(data);
    setIsLoading(false);
  };

  const fetchChecklist = async () => {
    setIsLoadingChecklist(true);
    const data = await getDocumentChecklist();
    setChecklist(data);
    setIsLoadingChecklist(false);
  };

  useEffect(() => {
    fetchSchemes();
    fetchChecklist();
  }, []);

  const handleSimplify = async (idx: number, scheme: GovScheme) => {
    if (simplifiedTexts[idx]) {
      const newTexts = { ...simplifiedTexts };
      delete newTexts[idx];
      setSimplifiedTexts(newTexts);
      return;
    }

    setSimplifyingId(idx);
    const text = await simplifySchemeText(scheme);
    setSimplifiedTexts({ ...simplifiedTexts, [idx]: text });
    setSimplifyingId(null);
  };

  const handleShowGuide = async (scheme: GovScheme) => {
    setIsGeneratingGuide(true);
    setActiveGuideScheme(scheme.name);
    const guide = await generateApplicationGuide(scheme);
    setActiveGuide(guide);
    setIsGeneratingGuide(false);
  };

  const filteredSchemes = schemes.filter(s => 
    s.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
    s.ministry.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="bg-[#fdfcf8] min-h-screen py-12 px-4 pb-32">
      <div className="max-w-6xl mx-auto">
        {/* Back Link */}
        <button 
          onClick={onBack}
          className="flex items-center gap-2 text-gray-500 hover:text-gray-900 transition-colors mb-8"
        >
          <ArrowLeft size={16} />
          <span className="text-sm font-medium">Back to AI Features</span>
        </button>

        {/* Banner */}
        <div className="bg-[#f4f4f5] rounded-3xl p-8 mb-8 flex flex-col md:flex-row md:items-center justify-between gap-6 border border-stone-200">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 bg-emerald-50 rounded-2xl flex items-center justify-center text-emerald-600 shadow-sm">
              <FileText size={28} />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-[#312E81]">Artisan Government Portal</h1>
              <p className="text-gray-500 text-sm italic">Smart navigation for the modern Karigar</p>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <button 
              onClick={() => setShowAlerts(true)}
              className="p-3 bg-white border border-stone-200 rounded-xl text-stone-600 hover:bg-stone-50 transition-all shadow-sm relative"
            >
              <Bell size={20} />
              <span className="absolute top-2 right-2 w-2 h-2 bg-rose-500 rounded-full border-2 border-white"></span>
            </button>
            <button 
              onClick={() => setShowSafetyHub(true)}
              className="p-3 bg-rose-50 border border-rose-100 rounded-xl text-rose-600 hover:bg-rose-100 transition-all shadow-sm"
            >
              <ShieldAlert size={20} />
            </button>
            <button 
              onClick={() => { setShowQuiz(true); setQuizResult(null); }}
              className="flex items-center gap-2 px-6 py-3 bg-indigo-600 text-white rounded-xl text-sm font-bold hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-200"
            >
              <ListChecks size={16} /> Check Eligibility
            </button>
          </div>
        </div>

        {/* Safety Hub Modal */}
        {showSafetyHub && (
          <div className="fixed inset-0 z-[120] bg-stone-900/70 backdrop-blur-md flex items-center justify-center p-4">
            <div className="bg-white w-full max-w-2xl rounded-[3rem] p-10 md:p-14 shadow-2xl relative overflow-y-auto max-h-[90vh]">
              <button onClick={() => setShowSafetyHub(false)} className="absolute top-8 right-8 p-2 bg-stone-100 rounded-full text-stone-500 hover:bg-stone-200 transition-colors">
                <X size={24} />
              </button>
              
              <div className="flex items-center gap-4 mb-10">
                <div className="w-16 h-16 bg-rose-100 rounded-2xl flex items-center justify-center text-rose-600">
                  <ShieldAlert size={32} />
                </div>
                <div>
                  <h2 className="text-3xl font-bold text-gray-900 leading-tight">Safety Hub</h2>
                  <p className="text-rose-600 font-bold uppercase tracking-widest text-xs">Don't Get Scammed</p>
                </div>
              </div>

              <div className="space-y-8">
                <section>
                  <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
                    <AlertTriangle size={20} className="text-rose-500" /> Common Scams
                  </h3>
                  <div className="space-y-3">
                    <div className="p-4 bg-stone-50 rounded-2xl border border-stone-100">
                      <p className="font-bold text-sm text-gray-800 mb-1">Charging for ID Cards</p>
                      <p className="text-xs text-gray-500 leading-relaxed">No official ever asks for money to give you a Pehchan Card or Artisan ID. These are FREE.</p>
                    </div>
                    <div className="p-4 bg-stone-50 rounded-2xl border border-stone-100">
                      <p className="font-bold text-sm text-gray-800 mb-1">Fake "Selection" Phone Calls</p>
                      <p className="text-xs text-gray-500 leading-relaxed">Beware of callers saying you are selected for a loan but need to pay an "advance fee" or "file charge".</p>
                    </div>
                  </div>
                </section>

                <section>
                  <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
                    <Lock size={20} className="text-emerald-500" /> 5 Safety Tips
                  </h3>
                  <ul className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    <li className="flex items-start gap-3 p-3 bg-emerald-50/50 rounded-xl border border-emerald-100/50">
                      <CheckCircle2 size={16} className="text-emerald-600 mt-0.5 flex-shrink-0" />
                      <span className="text-xs font-bold text-emerald-900 leading-relaxed">Never share your OTP with anyone over the phone.</span>
                    </li>
                    <li className="flex items-start gap-3 p-3 bg-emerald-50/50 rounded-xl border border-emerald-100/50">
                      <CheckCircle2 size={16} className="text-emerald-600 mt-0.5 flex-shrink-0" />
                      <span className="text-xs font-bold text-emerald-900 leading-relaxed">Official schemes do not have "hidden registration fees".</span>
                    </li>
                    <li className="flex items-start gap-3 p-3 bg-emerald-50/50 rounded-xl border border-emerald-100/50">
                      <CheckCircle2 size={16} className="text-emerald-600 mt-0.5 flex-shrink-0" />
                      <span className="text-xs font-bold text-emerald-900 leading-relaxed">Always check the website link—it must end in .gov.in</span>
                    </li>
                    <li className="flex items-start gap-3 p-3 bg-emerald-50/50 rounded-xl border border-emerald-100/50">
                      <CheckCircle2 size={16} className="text-emerald-600 mt-0.5 flex-shrink-0" />
                      <span className="text-xs font-bold text-emerald-900 leading-relaxed">Visit only verified CSC (Common Service Centers).</span>
                    </li>
                    <li className="flex items-start gap-3 p-3 bg-emerald-50/50 rounded-xl border border-emerald-100/50">
                      <CheckCircle2 size={16} className="text-emerald-600 mt-0.5 flex-shrink-0" />
                      <span className="text-xs font-bold text-emerald-900 leading-relaxed">Ask any "visiting agent" to show their official ID card.</span>
                    </li>
                  </ul>
                </section>

                <div className="pt-6 border-t border-stone-100 flex items-center justify-between">
                  <div className="flex items-center gap-2 text-xs font-bold text-gray-400">
                    <PhoneOff size={14} /> Report Fraud: 1930
                  </div>
                  <button onClick={() => setShowSafetyHub(false)} className="px-8 py-3 bg-gray-900 text-white rounded-xl font-bold text-sm hover:bg-black transition-all">
                    I Will Stay Alert
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Alerts Center Modal */}
        {showAlerts && (
          <div className="fixed inset-0 z-[120] bg-stone-900/70 backdrop-blur-md flex items-center justify-center p-4">
            <div className="bg-white w-full max-w-lg rounded-[2.5rem] p-10 shadow-2xl relative overflow-y-auto max-h-[80vh]">
              <button onClick={() => setShowAlerts(false)} className="absolute top-8 right-8 p-2 bg-stone-100 rounded-full text-stone-500 hover:bg-stone-200 transition-colors">
                <X size={20} />
              </button>

              <div className="flex items-center gap-4 mb-10">
                <div className="w-14 h-14 bg-indigo-50 rounded-2xl flex items-center justify-center text-indigo-600">
                  <Bell size={28} />
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-gray-900">Alert Center</h2>
                  <p className="text-stone-400 font-medium text-xs">Your personalized updates</p>
                </div>
              </div>

              <div className="space-y-4">
                <div className="p-5 bg-indigo-50 border border-indigo-100 rounded-2xl flex gap-4">
                  <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-indigo-600 flex-shrink-0 shadow-sm">
                    {/* Added missing Sparkles icon to the import list */}
                    <Sparkles size={18} />
                  </div>
                  <div>
                    <p className="text-[10px] font-bold text-indigo-400 uppercase tracking-widest mb-1">New Launch</p>
                    <p className="text-sm font-bold text-indigo-900 leading-snug">🌟 Exciting news! A new grant for woodworkers is now available. Check it out today!</p>
                  </div>
                </div>

                <div className="p-5 bg-amber-50 border border-amber-100 rounded-2xl flex gap-4">
                  <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-amber-600 flex-shrink-0 shadow-sm">
                    <Bell size={18} />
                  </div>
                  <div>
                    <p className="text-[10px] font-bold text-amber-400 uppercase tracking-widest mb-1">Deadline Reminder</p>
                    <p className="text-sm font-bold text-amber-900 leading-snug">⏰ Don't miss out! The deadline for the Handloom Subsidy is this Friday. Apply soon!</p>
                  </div>
                </div>

                <div className="p-5 bg-emerald-50 border border-emerald-100 rounded-2xl flex gap-4 opacity-75">
                  <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-emerald-600 flex-shrink-0 shadow-sm">
                    <CheckCircle2 size={18} />
                  </div>
                  <div>
                    <p className="text-[10px] font-bold text-emerald-400 uppercase tracking-widest mb-1">Application Status</p>
                    <p className="text-sm font-bold text-emerald-900 leading-snug">✅ Great news! Your application for the ID card has been approved. Welcome!</p>
                  </div>
                </div>

                <div className="p-5 bg-stone-50 border border-stone-100 rounded-2xl flex gap-4">
                  <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-stone-400 flex-shrink-0 shadow-sm">
                    <ClipboardList size={18} />
                  </div>
                  <div>
                    <p className="text-[10px] font-bold text-stone-400 uppercase tracking-widest mb-1">Action Needed</p>
                    <p className="text-sm font-bold text-stone-700 leading-snug">📎 Almost there! We just need a clear photo of your Aadhar card to finish your application.</p>
                  </div>
                </div>
              </div>

              <button onClick={() => setShowAlerts(false)} className="w-full mt-10 py-4 bg-gray-900 text-white rounded-2xl font-bold hover:bg-black transition-all">
                Mark All as Read
              </button>
            </div>
          </div>
        )}

        {/* Application Guide Drawer */}
        {activeGuide && (
          <div className="fixed inset-0 z-[110] bg-stone-900/60 backdrop-blur-sm flex items-end sm:items-center justify-center p-4">
            <div className="bg-white w-full max-w-2xl rounded-t-[2.5rem] sm:rounded-[2.5rem] p-8 md:p-12 shadow-2xl relative overflow-y-auto max-h-[90vh]">
              <button 
                onClick={() => setActiveGuide(null)}
                className="absolute top-6 right-6 p-2 bg-stone-100 rounded-full text-stone-500 hover:bg-stone-200 transition-colors"
              >
                <X size={20} />
              </button>
              
              <div className="flex items-center gap-3 mb-8">
                <div className="w-12 h-12 bg-amber-50 rounded-xl flex items-center justify-center text-amber-600">
                  <ClipboardList size={24} />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-gray-900 leading-tight">How to Apply</h3>
                  <p className="text-stone-500 font-medium">Step-by-step for {activeGuideScheme}</p>
                </div>
              </div>

              <div className="prose prose-stone max-w-none text-stone-700 bg-stone-50/50 rounded-3xl p-8 border border-stone-100">
                <div className="whitespace-pre-line leading-relaxed text-base">
                  {activeGuide}
                </div>
              </div>
              
              <button 
                onClick={() => setActiveGuide(null)}
                className="w-full mt-8 py-4 bg-gray-900 text-white rounded-2xl font-bold hover:bg-black transition-all"
              >
                Got it, Thank you!
              </button>
            </div>
          </div>
        )}

        {/* Eligibility Modal Overlay */}
        {showQuiz && (
          <div className="fixed inset-0 z-[100] bg-stone-900/60 backdrop-blur-sm flex items-center justify-center p-4">
            <div className="relative w-full max-w-lg">
              <button 
                onClick={() => setShowQuiz(false)}
                className="absolute -top-12 right-0 text-white hover:text-stone-300 transition-colors font-bold flex items-center gap-2"
              >
                <X size={20} /> Close Window
              </button>
              
              {!quizResult ? (
                <EligibilityQuiz onFinish={setQuizResult} />
              ) : (
                <div className="bg-white p-10 rounded-[2.5rem] text-center animate-in zoom-in duration-300 shadow-2xl">
                  <div className={`w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6 ${
                    quizResult === 'Eligible' ? 'bg-emerald-100 text-emerald-600' :
                    quizResult === 'Possibly Eligible' ? 'bg-amber-100 text-amber-600' :
                    'bg-rose-100 text-rose-600'
                  }`}>
                    {quizResult === 'Eligible' ? <CheckCircle2 size={40} /> : 
                     quizResult === 'Possibly Eligible' ? <Info size={40} /> : <XCircle size={40} />}
                  </div>
                  <h3 className="text-3xl font-bold text-gray-900 mb-2">{quizResult}</h3>
                  <p className="text-gray-500 mb-8 leading-relaxed">
                    {quizResult === 'Eligible' && "Based on your answers, you are highly likely to be eligible for most artisan schemes. Browse the list below!"}
                    {quizResult === 'Possibly Eligible' && "You might be eligible for specific schemes. We recommend checking individual criteria or visiting a local CSC center."}
                    {quizResult === 'Not Eligible' && "It seems you may not meet the basic criteria for these specific artisan schemes at this time."}
                  </p>
                  <button 
                    onClick={() => setShowQuiz(false)}
                    className="w-full py-4 bg-gray-900 text-white rounded-2xl font-bold hover:bg-black transition-all"
                  >
                    View Available Schemes
                  </button>
                </div>
              )}
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Main List */}
          <div className="lg:col-span-2">
            <div className="relative mb-12">
              <Search className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-400" size={24} />
              <input 
                type="text"
                placeholder="Search schemes by name or ministry..."
                className="w-full pl-14 pr-6 py-5 bg-white border border-stone-200 rounded-[2rem] outline-none focus:ring-2 focus:ring-emerald-100 shadow-sm text-lg"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>

            {isLoading ? (
              <div className="flex flex-col items-center justify-center py-24 text-center">
                <Loader2 size={56} className="text-emerald-500 animate-spin mb-6" />
                <p className="text-gray-500 font-medium text-lg italic">AI Researching policies and schemes...</p>
              </div>
            ) : (
              <div className="space-y-8">
                {filteredSchemes.map((scheme, idx) => (
                  <div key={idx} className="group bg-white rounded-[2.5rem] p-8 md:p-10 border border-stone-200 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col relative overflow-hidden">
                    {simplifiedTexts[idx] && (
                      <div className="absolute top-0 right-0 bg-amber-500 text-white px-4 py-1 text-[10px] font-bold uppercase tracking-widest rounded-bl-xl shadow-sm">
                        Simple Guide Active
                      </div>
                    )}

                    <div className="flex flex-wrap justify-between items-start gap-4 mb-6">
                      <div className="px-4 py-1.5 bg-emerald-50 text-emerald-700 rounded-full text-[10px] font-bold uppercase tracking-widest border border-emerald-100 flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
                        {scheme.mode}
                      </div>
                      <div className="flex items-center gap-2">
                        <button 
                          onClick={() => handleSimplify(idx, scheme)}
                          disabled={simplifyingId === idx}
                          className={`p-2 px-3 rounded-xl transition-all flex items-center gap-2 border ${simplifiedTexts[idx] ? 'bg-amber-100 text-amber-700 border-amber-200' : 'bg-stone-50 text-stone-400 border-stone-200 hover:text-amber-600 hover:bg-amber-50 hover:border-amber-100'}`}
                        >
                          {simplifyingId === idx ? <Loader2 size={16} className="animate-spin" /> : <BookOpen size={16} />}
                          <span className="text-xs font-bold uppercase tracking-wider">{simplifiedTexts[idx] ? "Show Full Details" : "Simple Guide"}</span>
                        </button>
                        <button 
                          onClick={() => handleShowGuide(scheme)}
                          disabled={isGeneratingGuide && activeGuideScheme === scheme.name}
                          className="p-2 px-3 rounded-xl transition-all flex items-center gap-2 border bg-indigo-50 text-indigo-700 border-indigo-100 hover:bg-indigo-100"
                        >
                          {isGeneratingGuide && activeGuideScheme === scheme.name ? <Loader2 size={16} className="animate-spin" /> : <ClipboardList size={16} />}
                          <span className="text-xs font-bold uppercase tracking-wider">How to Apply</span>
                        </button>
                      </div>
                    </div>
                    
                    <h3 className="text-2xl font-bold text-[#312E81] mb-2 leading-tight">{scheme.name}</h3>
                    <p className="text-sm font-bold text-emerald-600 mb-8 uppercase tracking-wider">{scheme.ministry}</p>
                    
                    <div className="space-y-6 mb-10 flex-1">
                      {simplifiedTexts[idx] ? (
                        <div className="bg-amber-50/50 p-6 rounded-2xl border border-amber-100/50 animate-in fade-in slide-in-from-top-2 duration-300">
                          <p className="text-gray-800 text-base leading-relaxed whitespace-pre-line font-medium">
                            {simplifiedTexts[idx]}
                          </p>
                        </div>
                      ) : (
                        <>
                          <div>
                            <h4 className="text-[10px] font-bold text-stone-400 uppercase tracking-widest mb-2 flex items-center gap-2">
                              <ChevronRight size={10} className="text-emerald-500" /> What you get
                            </h4>
                            <p className="text-gray-700 text-sm leading-relaxed font-medium">{scheme.benefits}</p>
                          </div>
                          <div>
                            <h4 className="text-[10px] font-bold text-stone-400 uppercase tracking-widest mb-2 flex items-center gap-2">
                              <ChevronRight size={10} className="text-emerald-500" /> Who is it for
                            </h4>
                            <p className="text-gray-700 text-sm leading-relaxed font-medium">{scheme.beneficiaries}</p>
                          </div>
                        </>
                      )}
                    </div>

                    <div className="pt-8 border-t border-stone-100 flex items-center justify-between">
                      <div className="flex items-center gap-2 text-xs text-gray-400 font-medium">
                        <ShieldCheck size={16} className="text-emerald-500" /> Verified Scheme
                      </div>
                      {scheme.website && scheme.website !== "N/A" && (
                        <a 
                          href={scheme.website.startsWith('http') ? scheme.website : `https://${scheme.website}`} 
                          target="_blank" 
                          className="group/link px-6 py-2.5 bg-gray-900 text-white rounded-xl text-sm font-bold flex items-center gap-2 hover:bg-emerald-600 transition-all shadow-md"
                        >
                          Visit Website <ExternalLink size={14} className="group-hover/link:translate-x-0.5 transition-transform" />
                        </a>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Sidebar - Document Checklist */}
          <div className="lg:col-span-1 space-y-8">
            <div className="bg-[#FAF9F6] border border-stone-200 rounded-[2.5rem] p-8 md:p-10 sticky top-32 shadow-sm">
              <div className="flex items-center gap-3 mb-8">
                <div className="w-12 h-12 bg-amber-50 rounded-2xl flex items-center justify-center text-amber-600 shadow-sm">
                  <ClipboardList size={24} />
                </div>
                <div>
                  <h2 className="text-xl font-bold text-gray-800">Document Hub</h2>
                  <p className="text-xs text-gray-400">Essential papers for artisans</p>
                </div>
              </div>

              {isLoadingChecklist ? (
                <div className="flex flex-col items-center justify-center py-12 text-center">
                  <Loader2 size={32} className="text-amber-500 animate-spin mb-4" />
                  <p className="text-sm text-gray-400 italic">Preparing checklist...</p>
                </div>
              ) : (
                <div className="space-y-6">
                  {checklist.map((item, idx) => (
                    <div key={idx} className="group/item flex items-start gap-4">
                      <div className="mt-1 flex-shrink-0">
                        {item.mandatory ? (
                          <div className="w-5 h-5 rounded-md border-2 border-emerald-500 bg-emerald-50 flex items-center justify-center">
                            <CheckCircle2 size={12} className="text-emerald-600" />
                          </div>
                        ) : (
                          <div className="w-5 h-5 rounded-md border-2 border-stone-200 bg-stone-50"></div>
                        )}
                      </div>
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <p className="text-sm font-bold text-gray-800">{item.document}</p>
                          {item.mandatory && (
                            <span className="text-[8px] font-bold uppercase text-emerald-600 bg-emerald-50 px-1.5 py-0.5 rounded border border-emerald-100">Mandatory</span>
                          )}
                        </div>
                        <p className="text-xs text-stone-500 leading-relaxed">{item.reason}</p>
                      </div>
                    </div>
                  ))}
                  <div className="pt-6 mt-6 border-t border-stone-200">
                    <button className="w-full py-4 bg-white border border-stone-200 rounded-2xl text-xs font-bold text-stone-600 hover:bg-stone-50 transition-all shadow-sm flex items-center justify-center gap-2">
                      <Info size={14} /> Guide to DigiLocker
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* Support Info */}
            <div className="p-8 bg-indigo-50 border border-indigo-100 rounded-[2.5rem]">
              <h3 className="text-sm font-bold text-indigo-900 mb-3 flex items-center gap-2">
                <HelpCircle size={16} className="text-indigo-600" /> Need Help?
              </h3>
              <p className="text-xs text-indigo-700 leading-relaxed mb-6">
                Most schemes can be applied for at your local Common Service Center (CSC). They will help you scan and upload these documents.
              </p>
              <button className="w-full py-3 bg-white text-indigo-700 rounded-xl text-xs font-bold border border-indigo-200 hover:bg-indigo-100 transition-all flex items-center justify-center gap-2">
                <ExternalLink size={14} /> Find Nearest CSC
              </button>
            </div>
          </div>
        </div>

        {/* Footer Disclaimer */}
        <div className="mt-20 p-10 bg-amber-50 rounded-[3rem] border border-amber-100 shadow-sm shadow-amber-100/50">
          <div className="flex flex-col md:flex-row items-start gap-8">
            <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center text-amber-600 shadow-sm flex-shrink-0">
              <ShieldCheck size={32} />
            </div>
            <div>
              <p className="text-lg font-bold text-amber-900 mb-3 font-serif">Official Karigari Support</p>
              <p className="text-sm text-amber-700 leading-relaxed mb-4">
                Our team verifies these listings weekly. For 1-on-1 assistance with your application, please visit our digital kiosk or chat with an AI assistant.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="flex items-center gap-3 text-xs text-amber-800 font-bold">
                  <span className="w-1.5 h-1.5 rounded-full bg-amber-400"></span>
                  Verify with official portals before applying
                </div>
                <div className="flex items-center gap-3 text-xs text-amber-800 font-bold">
                  <span className="w-1.5 h-1.5 rounded-full bg-amber-400"></span>
                  Keep scanned copies of all documents ready
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default GovSchemesDemo;
