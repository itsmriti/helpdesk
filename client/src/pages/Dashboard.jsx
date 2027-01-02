import { Link } from "react-router";
import { Headset, LogOut, CircleCheck } from "lucide-react";
import CreateTicket from "../components/tickets/CreateTicket";
import { useState } from "react";
import MyTickets from "../components/tickets/MyTickets";

// This first dashboard view shows only the profile returned by GET /api/auth/me.
export default function Dashboard({ user, token, onSignOut }) {
  const [ticketVersion, setTicketVersion] = useState(0);
  return (
    <div className="min-h-screen bg-background text-slate-900 dark:bg-darkbg dark:text-white">
      <header className="border-b border-slate-200 bg-white dark:bg-darkcard dark:border-slate-700">
        <div className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-5 py-4">
          <Link to="/" className="flex items-center gap-2 font-bold text-lg">
            <span className="rounded-xl bg-linear-to-r from-primary to-secondary p-2.5 text-white">
              <Headset size={21} aria-hidden="true" />
            </span>
            SmartDesk
          </Link>
          <button
            type="button"
            onClick={onSignOut}
            className="flex items-center gap-2 rounded-lg px-3 py-2 font-medium text-sm
            hover:bg-violet-50 dark:hover:bg-slate-700 cursor-pointer"
          >
            <LogOut size={17} aria-hidden="true" /> Sign out
          </button>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-5 py-12 sm:py-16">
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl wrap-anywhere">
          Welcome, {user.fullName}!
        </h1>
        <section
          className="mt-8 max-w-xl rounded-2xl bg-white p-6 shadow-sm border border-slate-200
          dark:bg-darkcard dark:border-slate-700"
        >
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="font-semibold text-lg">Your profile</h2>
            <span className="inline-flex items-center gap-1.5 text-sm text-emerald-700 dark:text-emerald-300">
              <CircleCheck size={16} aria-hidden="true" /> Signed in
            </span>
          </div>
          <dl className="mt-5 space-y-4">
            <div>
              <dt className="text-sm text-slate-600 dark:text-slate-300">
                Email
              </dt>
              <dd className="mt-1 wrap-anywhere">{user.email}</dd>
            </div>
            <div>
              <dt className="text-sm text-slate-600 dark:text-slate-300">
                Role
              </dt>
              <dd className="mt-1 capitalize">{user.role}</dd>
            </div>
          </dl>
        </section>
        <CreateTicket
          token={token}
          onCreated={() => setTicketVersion((prev) => prev + 1)}
        />

        <MyTickets key={ticketVersion} token={token} />
      </main>
    </div>
  );
}
