import {NavLink} from 'react-router-dom';
import ThemeToggle from './ThemeToggle.jsx';

const linkClass = ({isActive}) =>
    `rounded-lg px-3 py-2 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600 ${
        isActive
            ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300'
            : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-zinc-100'
    }`;

export default  function Header(){

    return(
        <header className="sticky top-0 z-10 border-b border-slate-200 bg-white/80 backdrop-blur dark:border-zinc-800 dark:bg-zinc-900/80">
            <nav className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6">
                <span className="text-lg font-bold tracking-tight text-slate-900 dark:text-white">
                    E<span className="text-emerald-600 dark:text-emerald-400">Com</span>
                </span>
                <div className="flex flex-wrap items-center gap-3">
                    <div className="flex flex-wrap items-center gap-1">
                        <NavLink to='/' className={linkClass}>Home</NavLink>
                        <NavLink to='/dashboard' className={linkClass}>Dashboard</NavLink>
                        <NavLink to='/login' className={linkClass}>Login</NavLink>
                        <NavLink to='/items' className={linkClass}>Items</NavLink>
                        <NavLink to='/Profile' className={linkClass}>Profile</NavLink>
                    </div>
                    <ThemeToggle />
                </div>
            </nav>
        </header>
    );
}
