import { useState } from "react";
import { Send } from "lucide-react";

export default function CreateTicket({ token, onCreated }) {
  const [subject, setSubject] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("Technical");
  const [priority, setPriority] = useState("Medium");

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  async function handleSubmit(event) {
    event.preventDefault();

    if (loading) return;

    setError("");
    setSuccess("");
    setLoading(true);

    try {
      const response = await fetch("/api/tickets", {
        method: "POST",

        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },

        body: JSON.stringify({
          subject,
          description,
          category,
          priority,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Unable to create ticket.");
      }

      setSuccess("Ticket created successfully!");
      onCreated?.();

      // Reset form
      setSubject("");
      setDescription("");
      setCategory("Technical");
      setPriority("Medium");
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  const inputStyle =
    "w-full mt-2 p-3 rounded-xl border border-slate-300 " +
    "dark:border-slate-600 dark:bg-darkbg dark:text-white " +
    "focus:outline-none focus:ring-2 focus:ring-purple-500";

  return (
    <div
      className="mt-8 bg-white dark:bg-darkcard
      rounded-2xl shadow-sm border border-slate-200
      dark:border-slate-700 p-6"
    >
      <h2 className="text-xl font-bold mb-6">Create Support Ticket</h2>

      <form onSubmit={handleSubmit}>
        <fieldset disabled={loading} className="space-y-5">
          {/* Subject */}
          <div>
            <label htmlFor="subject" className="font-medium">
              Subject
            </label>

            <input
              id="subject"
              type="text"
              placeholder="Enter ticket subject"
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              className={inputStyle}
              minLength={3}
              maxLength={140}
              required
            />
          </div>

          {/* Category and Priority */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div>
              <label htmlFor="category" className="font-medium">
                Category
              </label>

              <select
                id="category"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className={inputStyle}
              >
                <option>Technical</option>
                <option>Billing</option>
                <option>Account</option>
                <option>Other</option>
              </select>
            </div>

            <div>
              <label htmlFor="priority" className="font-medium">
                Priority
              </label>

              <select
                id="priority"
                value={priority}
                onChange={(e) => setPriority(e.target.value)}
                className={inputStyle}
              >
                <option>Low</option>
                <option>Medium</option>
                <option>High</option>
                <option>Urgent</option>
              </select>
            </div>
          </div>

          {/* Description */}
          <div>
            <label htmlFor="description" className="font-medium">
              Description
            </label>

            <textarea
              id="description"
              rows={5}
              placeholder="Describe your issue..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className={inputStyle}
              minLength={5}
              maxLength={4000}
              required
            />
          </div>

          {/* Error message */}
          {error && (
            <p role="alert" className="text-red-500">
              {error}
            </p>
          )}

          {/* Success message */}
          {success && (
            <p role="status" className="text-green-600">
              {success}
            </p>
          )}

          {/* Submit button */}
          <button
            type="submit"
            disabled={loading}
            className="flex items-center justify-center gap-2
            bg-linear-to-r from-primary to-secondary
            text-white px-6 py-3 rounded-xl font-semibold
            hover:shadow-lg transition-all duration-300
            cursor-pointer disabled:opacity-50"
          >
            <Send size={18} />

            {loading ? "Submitting..." : "Submit Ticket"}
          </button>
        </fieldset>
      </form>
    </div>
  );
}
