import { useForm } from 'react-hook-form';
import { useState } from 'react';
import '../assets/styles/ContactForm.css'

interface FormData {
    name: string;
    email: string;
    message: string;
}

export function ContactForm() {
    const { register, handleSubmit, formState: { errors }, reset } = useForm<FormData>();
    const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');

    async function onSubmit(data: FormData) {
        setStatus('loading');

        try {
            const response = await fetch('https://api.staticforms.dev/submit', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    apiKey: 'sf_72ae06b8a514b2c3e248f6a1',
                    ...data,
                }),
            });

            const result = await response.json();

            if (result.success) {
                setStatus('success');
                reset();
            } else {
                setStatus('error');
            }
            // eslint-disable-next-line @typescript-eslint/no-unused-vars
        } catch (error) {
            setStatus('error');
        }
    }

    return (
        <form onSubmit={handleSubmit(onSubmit)} className="form-container">
            <div className="form-row">
                <div className="form-group">
                    <label htmlFor="name">Name</label>
                    <input
                        {...register('name', {
                            required: 'Name is required',
                            minLength: { value: 2, message: 'Name must be at least 2 characters' }
                        })}
                        className="form-input"
                    />
                    {errors.name && (
                        <p className="text-red-600 text-sm mt-1">{errors.name.message}</p>
                    )}
                </div>

                <div className="form-group">
                    <label htmlFor="email">Email</label>
                    <input
                        type="email"
                        {...register('email', {
                            required: 'Email is required',
                            pattern: {
                                value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                                message: 'Invalid email address'
                            }
                        })}
                        className="form-input"
                    />
                    {errors.email && (
                        <p className="text-red-600 text-sm mt-1">{errors.email.message}</p>
                    )}
                </div>
            </div>
            <div className="form-group">
                <label htmlFor="message">Message</label>
                <textarea
                    {...register('message', {
                        required: 'Message is required',
                        minLength: { value: 10, message: 'Message must be at least 10 characters' }
                    })}
                    rows={4}
                    className="form-input"
                />
                {errors.message && (
                    <p className="text-red-600 text-sm mt-1">{errors.message.message}</p>
                )}
            </div>

            <button
                type="submit"
                disabled={status === 'loading'}
                className="form-submit-button"
            >
                {status === 'loading' ? 'Sending...' : 'Send Message'}
            </button>

            {status === 'success' && (
                <div className="p-4 bg-green-50 text-green-800 rounded">
                    Thank you for leaving a message! I'll (ideally) respond within 24 hours.
                </div>
            )}

            {status === 'error' && (
                <div className="p-4 bg-red-50 text-red-800 rounded">
                    Something went wrong. Please try again.
                </div>
            )}
        </form>
    );
}

export default ContactForm