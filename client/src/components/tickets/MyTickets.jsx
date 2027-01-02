import { useEffect, useState } from "react";
import { Ticket, RefreshCw } from "lucide-react";

export default function MyTickets({ token }) {
  const [tickets, setTickets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [refresh, setRefresh] = useState(0);
  const [updating, setUpdating] = useState(false);

  // Fetch tickets from backend
  useEffect(() => {
    const controller = new AbortController();

    async function fetchTickets() {
      setLoading(true);
      setError("");

      try {
        const response = await fetch(`/api/tickets?page=${page}`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
          signal: controller.signal,
        });

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message || "Unable to fetch tickets.");
        }

        setTickets(data.tickets);
        setTotalPages(data.totalPages);
      } catch (err) {
        if (err.name !== "AbortError") {
          setError(err.message);
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    fetchTickets();

    return () => controller.abort();
  }, [token, page, refresh]);

  // Update ticket status
  async function updateStatus(ticketId, status) {
    setUpdating(true);
    setError("");

    try {
      const response = await fetch(`/api/tickets/${ticketId}/status`, {
        method: "PATCH",

        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },

        body: JSON.stringify({ status }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Unable to update ticket.");
      }

      // Reload tickets after successful update
      setRefresh((prev) => prev + 1);
    } catch (err) {
      setError(err.message);
    } finally {
      setUpdating(false);
    }
  }

  // Status badge colors
  const statusColors = {
    Open: "bg-blue-100 text-blue-700",
    "In Progress": "bg-yellow-100 text-yellow-700",
    Resolved: "bg-green-100 text-green-700",
    Closed: "bg-gray-200 text-gray-700",
  };

  // Priority badge colors
  const priorityColors = {
    Low: "bg-green-100 text-green-700",
    Medium: "bg-yellow-100 text-yellow-700",
    High: "bg-orange-100 text-orange-700",
    Urgent: "bg-red-100 text-red-700",
  };

  return (
    <section
      className="mt-8 bg-white dark:bg-darkcard
      rounded-2xl shadow-sm border border-slate-200
      dark:border-slate-700 p-6"
    >
      {/* Heading */}
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-bold flex items-center gap-2">
          <Ticket className="text-primary" />
          My Tickets
        </h2>

        <button
          onClick={() => setRefresh((prev) => prev + 1)}
          disabled={loading || updating}
          className="text-primary cursor-pointer"
          aria-label="Refresh tickets"
        >
          <RefreshCw size={20} />
        </button>
      </div>

      {/* Loading */}
      {loading && <p className="text-slate-500">Loading tickets...</p>}

      {/* Error */}
      {error && (
        <p role="alert" className="text-red-500 mb-4">
          {error}
        </p>
      )}

      {/* Empty state */}
      {!loading && !error && tickets.length === 0 && (
        <p className="text-slate-500 text-center py-8">
          No tickets found. Create your first ticket!
        </p>
      )}

      {/* Ticket list */}
      {!loading &&
        tickets.map((ticket) => (
          <div
            key={ticket._id}
            className="border border-slate-200
          dark:border-slate-700 rounded-xl p-5 mb-4
          hover:shadow-md transition-all duration-200"
          >
            <div
              className="flex flex-col sm:flex-row
            justify-between gap-3"
            >
              <h3 className="font-semibold text-lg wrap-anywhere">
                {ticket.subject}
              </h3>

              <div className="flex gap-2 flex-wrap">
                <span
                  className={`px-3 py-1 rounded-full
                text-xs font-semibold
                ${statusColors[ticket.status]}`}
                >
                  {ticket.status}
                </span>

                <span
                  className={`px-3 py-1 rounded-full
                text-xs font-semibold
                ${priorityColors[ticket.priority]}`}
                >
                  {ticket.priority}
                </span>
              </div>
            </div>

            <p
              className="mt-3 text-slate-600
            dark:text-slate-300 wrap-anywhere"
            >
              {ticket.description}
            </p>

            <div
              className="mt-4 flex flex-col sm:flex-row
            justify-between gap-3 sm:items-center"
            >
              <div className="text-sm text-slate-500 dark:text-slate-400">
                <p>Category: {ticket.category}</p>

                <p>
                  Created: {new Date(ticket.createdAt).toLocaleDateString()}
                </p>
              </div>

              {/* Close or reopen ticket */}
              {ticket.status === "Closed" || ticket.status === "Resolved" ? (
                <button
                  onClick={() => updateStatus(ticket._id, "Open")}
                  disabled={updating}
                  className="bg-green-100 text-green-700
                px-4 py-2 rounded-lg text-sm font-medium
                cursor-pointer disabled:opacity-50"
                >
                  Reopen Ticket
                </button>
              ) : (
                <button
                  onClick={() => updateStatus(ticket._id, "Closed")}
                  disabled={updating}
                  className="bg-red-100 text-red-700
                px-4 py-2 rounded-lg text-sm font-medium
                cursor-pointer disabled:opacity-50"
                >
                  Close Ticket
                </button>
              )}
            </div>
          </div>
        ))}

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex justify-between items-center mt-5">
          <button
            disabled={page === 1 || loading || updating}
            onClick={() => setPage(page - 1)}
            className="text-primary disabled:opacity-40
            cursor-pointer"
          >
            Previous
          </button>

          <span className="text-sm">
            Page {page} of {totalPages}
          </span>

          <button
            disabled={page >= totalPages || loading || updating}
            onClick={() => setPage(page + 1)}
            className="text-primary disabled:opacity-40
            cursor-pointer"
          >
            Next
          </button>
        </div>
      )}
    </section>
  );
}
