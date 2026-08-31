import { useState, useEffect, useRef } from 'react';

export default function LoginPage() {
    const [formErrors, setFormErrors] = useState({});
    const emailField = useRef();
    const passwordField = useRef();

    useEffect(() => {
        emailField.current.focus();
    }, []);

    const onSubmit = async (ev) => {
        ev.preventDefault();
        const email = emailField.current.value;
        const password = passwordField.current.value;
        
        const errors = {};
        if (!email) {
            errors.email = 'Email must not be empty.';
        }
        if (!password) {
            errors.password = 'Password must not be empty.';
        }
        
        setFormErrors(errors);
        if (Object.keys(errors).length > 0) {
            return;
        }

        // TODO: Implement login logic here (e.g., API call to authenticate user)
    };

    return (
        <div className="bg-base-200 min-h-screen">
            <div className="mx-auto grid min-h-screen max-w-6xl grid-cols-1 items-center gap-8 px-6 py-10 lg:grid-cols-2">
                <div className="hidden flex-col justify-center lg:flex">
                    <div className="flex items-center gap-3">
                        <div className="bg-primary grid h-12 w-12 place-items-center rounded-xl">
                            <span className="text-xl font-black text-white">i</span>
                        </div>
                        <div>
                            <div className="text-2xl font-bold leading-none">ingram</div>
                            <div className="text-base-content/60 text-sm">Medical Equipment Operations</div>
                        </div>
                    </div>
                    <h1 className="mt-10 text-4xl font-bold leading-tight">
                        Track every installation, service and asset — with clarity.
                    </h1>
                    <p className="text-base-content/70 mt-4 max-w-md">
                        Sign in to manage equipment, hospitals, field engineers and installation
                        timelines from a single operational hub.
                    </p>
                    <ul className="text-base-content/70 mt-6 space-y-2 text-sm">
                        <li>• Real-time installation status across partner hospitals</li>
                        <li>• Service history and maintenance timelines per equipment</li>
                        <li>• Role-based team management</li>
                    </ul>
                </div>

                <div className="card bg-base-100 border-base-300 border shadow-lg">
                    <form className="card-body p-8" onSubmit={onSubmit}>
                        <div className="mb-2 flex items-center gap-3 lg:hidden">
                            <div className="bg-primary grid h-10 w-10 place-items-center rounded-xl">
                                <span className="text-lg font-black text-white">i</span>
                            </div>
                            <div className="text-xl font-bold">ingram</div>
                        </div>
                        <h2 className="text-2xl font-bold">Welcome back</h2>
                        <p className="text-base-content/60 text-sm">Sign in to your ingram account.</p>

                        <label className="form-control mt-4 w-full">
                            <div className="label"><span className="label-text">Email</span></div>
                            <input
                                type="email"
                                required
                                className="input input-bordered w-full"
                                placeholder="you@ingram.co"
                                ref={emailField}
                            />
                        </label>
                        <label className="form-control mt-2 w-full">
                            <div className="label">
                                <span className="label-text">Password</span>
                                <a className="label-text-alt link link-hover">Forgot?</a>
                            </div>
                            <input
                                type="password"
                                required
                                className="input input-bordered w-full"
                                placeholder="••••••••"
                                ref={passwordField}
                            />
                        </label>

                        <button type="submit" className="btn btn-primary mt-4 w-full">
                            Sign in
                        </button>

                        <p className="text-base-content/50 mt-4 text-center text-xs">
                            Accounts are created by an administrator. Contact your team admin for access.
                        </p>
                    </form>
                </div>
            </div>
        </div>
    );
}