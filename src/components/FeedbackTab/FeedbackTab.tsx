import React, { useEffect, useState } from 'react';
import { CheckCircle2, MessageSquare, X } from 'lucide-react';
import { useUI } from '../../context/UIContext';

const FEEDBACK_CATEGORIES = [
  'Part Availability Enquiry',
  'Website Experience',
  'Vehicle Fitment Suggestion',
  'Customer Service Feedback',
  'Other',
];

export function FeedbackTab() {
  const { feedbackModalOpen, setFeedbackModalOpen, pushToast } = useUI();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [category, setCategory] = useState(FEEDBACK_CATEGORIES[0]);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (!feedbackModalOpen) return;
    const onEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setFeedbackModalOpen(false);
    };
    window.addEventListener('keydown', onEsc);
    return () => window.removeEventListener('keydown', onEsc);
  }, [feedbackModalOpen, setFeedbackModalOpen]);

  const handleOpen = () => {
    setError('');
    setSubmitted(false);
    setFeedbackModalOpen(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setError('Please enter your name.');
      return;
    }
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }
    if (message.trim().length < 10) {
      setError('Please enter a message of at least 10 characters.');
      return;
    }
    setError('');
    setSubmitted(true);
    pushToast({
      title: 'Feedback Recorded Locally (Demo)',
      description: 'In demo mode, submissions are not sent to Kriss Auto Ventures servers.',
      tone: 'info',
    });
  };

  return (
    <>
      <button
        type="button"
        onClick={handleOpen}
        aria-label="Open site feedback form"
        className="fixed right-0 top-[76%] sm:top-1/2 -translate-y-1/2 z-30 bg-[#950740] hover:bg-[#6F0530] text-white px-2 py-3 sm:px-2.5 sm:py-4 rounded-l-lg shadow-lg transition-colors cursor-pointer flex items-center gap-1.5"
        style={{ writingMode: 'vertical-rl' }}
      >
        <MessageSquare className="w-3.5 h-3.5 rotate-90 shrink-0" aria-hidden="true" />
        <span className="text-[11px] sm:text-xs font-semibold tracking-wide">Feedback</span>
      </button>

      {feedbackModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#1A1A2E]/60 backdrop-blur-[2px] animate-fade-in"
          role="dialog"
          aria-modal="true"
          aria-labelledby="feedback-modal-title"
          onClick={() => setFeedbackModalOpen(false)}
        >
          <div
            className="bg-white rounded-2xl max-w-md w-full shadow-2xl overflow-hidden border border-neutral-200 animate-fade-slide-up"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-6 py-4 bg-[#950740] text-white flex items-center justify-between">
              <div>
                <h2 id="feedback-modal-title" className="text-base font-bold">
                  Share Your Feedback
                </h2>
                <p className="text-xs text-white/80 mt-0.5">
                  Help us improve the Kriss Auto Ventures experience
                </p>
              </div>
              <button
                type="button"
                onClick={() => setFeedbackModalOpen(false)}
                aria-label="Close feedback modal"
                className="p-1.5 text-white/80 hover:text-white rounded-full cursor-pointer"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            {submitted ? (
              <div className="p-6 text-center space-y-3">
                <CheckCircle2 className="w-10 h-10 text-[#950740] mx-auto" aria-hidden="true" />
                <h3 className="text-base font-bold text-[#1A1A2E]">
                  Demo Submission Captured
                </h3>
                <p className="text-xs text-[#555555] leading-relaxed">
                  Thank you, <strong>{name}</strong>. Because this storefront is running in local
                  demonstration mode, this form was validated locally and has <strong>not</strong>{' '}
                  been transmitted to Kriss Auto Ventures. For urgent Ford parts enquiries, please
                  contact 0803 851 5680 on WhatsApp.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setName('');
                    setEmail('');
                    setMessage('');
                    setSubmitted(false);
                    setFeedbackModalOpen(false);
                  }}
                  className="mt-2 px-6 py-2.5 rounded-full bg-[#1A1A2E] text-white text-xs font-semibold hover:bg-[#950740] transition-colors cursor-pointer"
                >
                  Done
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="p-6 space-y-4">
                {error && (
                  <p
                    role="alert"
                    className="p-2.5 rounded-lg bg-[#FDF2F6] text-xs font-medium text-[#950740]"
                  >
                    {error}
                  </p>
                )}

                <div>
                  <label htmlFor="fb-name" className="block text-xs font-semibold text-[#1A1A2E] mb-1">
                    Name
                  </label>
                  <input
                    id="fb-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your full name"
                    className="w-full px-3.5 py-2 rounded-lg border border-neutral-300 text-sm focus:outline-none focus:border-[#950740]"
                  />
                </div>

                <div>
                  <label htmlFor="fb-email" className="block text-xs font-semibold text-[#1A1A2E] mb-1">
                    Email
                  </label>
                  <input
                    id="fb-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full px-3.5 py-2 rounded-lg border border-neutral-300 text-sm focus:outline-none focus:border-[#950740]"
                  />
                </div>

                <div>
                  <label htmlFor="fb-category" className="block text-xs font-semibold text-[#1A1A2E] mb-1">
                    Feedback Category
                  </label>
                  <select
                    id="fb-category"
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="w-full px-3.5 py-2 rounded-lg border border-neutral-300 text-sm bg-white focus:outline-none focus:border-[#950740]"
                  >
                    {FEEDBACK_CATEGORIES.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="fb-message" className="block text-xs font-semibold text-[#1A1A2E] mb-1">
                    Message
                  </label>
                  <textarea
                    id="fb-message"
                    rows={3}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Tell us what you liked or what Ford component you need..."
                    className="w-full px-3.5 py-2 rounded-lg border border-neutral-300 text-sm focus:outline-none focus:border-[#950740]"
                  />
                </div>

                <p className="text-[11px] text-[#777777]">
                  Demo notice: Form validation runs locally and is not delivered to a live server.
                </p>

                <button
                  type="submit"
                  className="w-full py-2.5 px-5 rounded-full bg-[#950740] hover:bg-[#6F0530] text-white text-xs font-semibold transition-colors cursor-pointer"
                >
                  Submit Feedback
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </>
  );
}
