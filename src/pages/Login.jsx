import {useRef, useState} from "react";
import {useNavigate} from "react-router-dom";
import {useAuth} from "../context/AuthContext.js";

const inputClass = "block w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-slate-900 shadow-xs outline-none placeholder:text-slate-400 focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/20 dark:border-zinc-700 dark:bg-zinc-950 dark:text-white dark:focus:border-emerald-400";

//Login handler
export default function Login() {
    const nameRef = useRef();
    const passRef = useRef();
    const [name, setName] = useState("User");

    const {setIsLoggedIn} = useAuth();
    const navigate = useNavigate();

    function handleSubmit(e) {
        e.preventDefault();
        const name = nameRef.current.value;
        const pass = passRef.current.value;

        if (name && pass) {
            setIsLoggedIn(true);
            navigate("/dashboard", {replace: true});
        }
    }

    return(
        <main className="flex flex-1 items-center justify-center px-4 py-16">
            <div className="w-full max-w-sm rounded-2xl border border-slate-200 bg-white p-8 shadow-lg dark:border-zinc-800 dark:bg-zinc-900 dark:shadow-black/40">
                <h1 className="mb-6 text-center text-2xl font-bold tracking-tight text-slate-900 dark:text-white">Hello {name}</h1>
                <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                    <div className="flex flex-col gap-1.5">
                        <label htmlFor="name" className="text-sm font-medium text-slate-700 dark:text-zinc-300">Username</label>
                        <input ref={nameRef} type={"text"} id="name" className={inputClass} onChange={(e)=>{setName(e.target.value)}} value={name}/>
                    </div>
                    <div className="flex flex-col gap-1.5">
                        <label htmlFor="password" className="text-sm font-medium text-slate-700 dark:text-zinc-300">Password</label>
                        <input ref={passRef} type="password" id="password" className={inputClass} />
                    </div>
                    <input
                        type="submit"
                        value="Login"
                        className="mt-2 cursor-pointer rounded-full bg-linear-to-r from-emerald-600 to-teal-500 px-4 py-3 font-semibold tracking-wide text-white shadow-lg shadow-emerald-600/30 ring-1 ring-white/20 ring-inset hover:from-emerald-500 hover:to-teal-400 hover:shadow-xl hover:shadow-emerald-500/40 focus-visible:ring-4 focus-visible:ring-emerald-500/40 focus-visible:outline-none active:scale-[0.98] active:shadow-md motion-safe:transition-all motion-safe:duration-200 motion-safe:hover:-translate-y-0.5 dark:shadow-emerald-500/20"
                    />
                </form>
            </div>
        </main>
    );
}
