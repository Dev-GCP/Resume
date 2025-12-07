
import React, { useState } from 'react';
import { PERSONAL_INFO } from '../data';
import { PhoneIcon, MailIcon, LinkedinIcon, CheckCircleIcon } from './Icons';
import FadeIn from './FadeIn';

const Contact: React.FC = () => {
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isSuccess, setIsSuccess] = useState(false);
    
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        subject: '',
        message: ''
    });

    const [errors, setErrors] = useState({
        name: '',
        email: '',
        subject: '',
        message: ''
    });

    const [touched, setTouched] = useState({
        name: false,
        email: false,
        subject: false,
        message: false
    });

    const validate = (field: string, value: string) => {
        switch (field) {
            case 'name':
                return !value.trim() ? 'Name is required' : '';
            case 'email':
                if (!value.trim()) return 'Email is required';
                if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) return 'Please enter a valid email address';
                return '';
            case 'subject':
                return !value.trim() ? 'Subject is required' : '';
            case 'message':
                return !value.trim() ? 'Message is required' : '';
            default:
                return '';
        }
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { id, value } = e.target;
        setFormData(prev => ({ ...prev, [id]: value }));
        
        if (touched[id as keyof typeof touched]) {
            setErrors(prev => ({
                ...prev,
                [id]: validate(id, value)
            }));
        }
    };

    const handleBlur = (e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { id, value } = e.target;
        setTouched(prev => ({ ...prev, [id]: true }));
        setErrors(prev => ({
            ...prev,
            [id]: validate(id, value)
        }));
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        
        // Validate all fields
        const newErrors = {
            name: validate('name', formData.name),
            email: validate('email', formData.email),
            subject: validate('subject', formData.subject),
            message: validate('message', formData.message)
        };

        setErrors(newErrors);
        setTouched({
            name: true,
            email: true,
            subject: true,
            message: true
        });

        const hasErrors = Object.values(newErrors).some(error => error !== '');

        if (!hasErrors) {
            setIsSubmitting(true);
            // Simulate network request
            setTimeout(() => {
                setIsSubmitting(false);
                setIsSuccess(true);
                setFormData({ name: '', email: '', subject: '', message: '' });
                setTouched({ name: false, email: false, subject: false, message: false });
                setTimeout(() => setIsSuccess(false), 5000);
            }, 1500);
        }
    };

    const getInputClass = (field: keyof typeof errors) => {
        const baseClass = "w-full px-4 py-3 rounded-lg bg-cyber-black border outline-none transition-all";
        if (touched[field] && errors[field]) {
            return `${baseClass} border-red-500 focus:border-red-500 focus:ring-1 focus:ring-red-500 text-white`;
        }
        return `${baseClass} border-gray-700 text-white focus:border-cyber-blue focus:ring-1 focus:ring-cyber-blue`;
    };

    return (
        <section id="contact" className="py-20 relative">
             <div className="container mx-auto px-4">
                <FadeIn direction="up">
                    <h2 className="text-3xl md:text-4xl font-display font-bold text-center mb-16 text-white">
                        Get In <span className="text-cyber-purple">Touch</span>
                    </h2>
                </FadeIn>

                <div className="grid lg:grid-cols-2 gap-12 max-w-5xl mx-auto">
                    {/* Contact Info */}
                    <FadeIn direction="right" className="space-y-8">
                        <div className="glass-panel p-8 rounded-2xl bg-gradient-to-br from-cyber-dark to-transparent">
                            <h3 className="text-2xl font-bold text-white mb-6">Contact Information</h3>
                            <p className="text-gray-400 mb-8">
                                Open to opportunities in Cloud Security, Identity Management, and AI-driven operations.
                            </p>
                            
                            <div className="space-y-6">
                                <a href={`tel:${PERSONAL_INFO.phone}`} className="flex items-center gap-4 text-gray-300 hover:text-cyber-teal transition-colors group">
                                    <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center border border-white/10 group-hover:border-cyber-teal">
                                        <PhoneIcon className="w-5 h-5" />
                                    </div>
                                    <span className="text-lg">{PERSONAL_INFO.phone}</span>
                                </a>
                                
                                <a href={`mailto:${PERSONAL_INFO.email}`} className="flex items-center gap-4 text-gray-300 hover:text-cyber-teal transition-colors group">
                                    <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center border border-white/10 group-hover:border-cyber-teal">
                                        <MailIcon className="w-5 h-5" />
                                    </div>
                                    <span className="text-lg">{PERSONAL_INFO.email}</span>
                                </a>
                                
                                <a href={PERSONAL_INFO.linkedin} target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 text-gray-300 hover:text-cyber-blue transition-colors group">
                                    <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center border border-white/10 group-hover:border-cyber-blue">
                                        <LinkedinIcon className="w-5 h-5" />
                                    </div>
                                    <span className="text-lg">LinkedIn Profile</span>
                                </a>
                            </div>
                        </div>
                    </FadeIn>

                    {/* Form */}
                    <FadeIn direction="left">
                        <form onSubmit={handleSubmit} className="glass-panel p-8 rounded-2xl space-y-6" noValidate>
                            <div className="grid md:grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <label htmlFor="name" className="text-sm font-medium text-gray-400">Name</label>
                                    <input 
                                        type="text" 
                                        id="name"
                                        value={formData.name}
                                        onChange={handleChange}
                                        onBlur={handleBlur}
                                        className={getInputClass('name')}
                                        placeholder="John Doe"
                                    />
                                    {touched.name && errors.name && (
                                        <p className="text-red-400 text-xs mt-1 animate-pulse">{errors.name}</p>
                                    )}
                                </div>
                                <div className="space-y-2">
                                    <label htmlFor="email" className="text-sm font-medium text-gray-400">Email</label>
                                    <input 
                                        type="email" 
                                        id="email" 
                                        value={formData.email}
                                        onChange={handleChange}
                                        onBlur={handleBlur}
                                        className={getInputClass('email')}
                                        placeholder="john@example.com"
                                    />
                                    {touched.email && errors.email && (
                                        <p className="text-red-400 text-xs mt-1 animate-pulse">{errors.email}</p>
                                    )}
                                </div>
                            </div>
                            
                            <div className="space-y-2">
                                <label htmlFor="subject" className="text-sm font-medium text-gray-400">Subject</label>
                                <input 
                                    type="text" 
                                    id="subject" 
                                    value={formData.subject}
                                    onChange={handleChange}
                                    onBlur={handleBlur}
                                    className={getInputClass('subject')}
                                    placeholder="Project Inquiry"
                                />
                                {touched.subject && errors.subject && (
                                    <p className="text-red-400 text-xs mt-1 animate-pulse">{errors.subject}</p>
                                )}
                            </div>
                            
                            <div className="space-y-2">
                                <label htmlFor="message" className="text-sm font-medium text-gray-400">Message</label>
                                <textarea 
                                    id="message" 
                                    rows={4}
                                    value={formData.message}
                                    onChange={handleChange}
                                    onBlur={handleBlur}
                                    className={`${getInputClass('message')} resize-none`}
                                    placeholder="Tell me about your project..."
                                ></textarea>
                                {touched.message && errors.message && (
                                    <p className="text-red-400 text-xs mt-1 animate-pulse">{errors.message}</p>
                                )}
                            </div>

                             <div className="space-y-2">
                                <label className="text-sm font-medium text-gray-400">Optional: Upload File (PDF)</label>
                                <input 
                                    type="file" 
                                    accept=".pdf,.doc,.docx"
                                    className="w-full text-sm text-gray-400 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-cyber-blue/10 file:text-cyber-blue hover:file:bg-cyber-blue/20 transition-all cursor-pointer"
                                />
                            </div>

                            <button 
                                type="submit" 
                                disabled={isSubmitting}
                                className={`w-full py-4 rounded-lg font-bold text-lg transition-all duration-300 ${isSubmitting ? 'bg-gray-700 text-gray-400 cursor-not-allowed' : 'bg-gradient-to-r from-cyber-blue to-cyber-teal text-black hover:shadow-[0_0_20px_rgba(0,243,255,0.4)]'}`}
                            >
                                {isSubmitting ? 'Sending...' : 'Send Message'}
                            </button>
                        </form>
                    </FadeIn>
                </div>
             </div>

             {/* Success Modal */}
             {isSuccess && (
                 <div className="fixed inset-0 z-50 flex items-center justify-center px-4 bg-black/60 backdrop-blur-sm animate-fade-in">
                     <div className="bg-cyber-dark border border-cyber-teal p-8 rounded-2xl flex flex-col items-center text-center max-w-sm shadow-[0_0_50px_rgba(10,255,230,0.3)]">
                         <div className="w-16 h-16 rounded-full bg-cyber-teal/20 flex items-center justify-center mb-4 text-cyber-teal">
                             <CheckCircleIcon className="w-8 h-8" />
                         </div>
                         <h3 className="text-xl font-bold text-white mb-2">Message Sent!</h3>
                         <p className="text-gray-400">Thank you for reaching out. I'll get back to you shortly.</p>
                     </div>
                 </div>
             )}
        </section>
    );
};

export default Contact;
