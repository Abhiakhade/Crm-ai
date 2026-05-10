import { useSelector } from "react-redux";
import { ClipboardIcon } from "@heroicons/react/24/outline";

const sentimentBadge = (val) => {
  const map = { Positive: "success", Neutral: "warning", Negative: "danger" };
  return map[val] || "info";
};

export default function InteractionForm() {
  const data = useSelector((state) => state.interaction);

  return (
    <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-700 p-7 shadow-sm">
      {/* Header */}
      <div className="flex items-center gap-3 pb-5 mb-5 border-b border-gray-100 dark:border-gray-800">
        <div className="w-10 h-10 rounded-xl bg-blue-50 dark:bg-blue-900/30 flex items-center justify-center shrink-0">
          <ClipboardIcon className="w-5 h-5 text-blue-600 dark:text-blue-400" />
        </div>
        <div>
          <h2 className="text-base font-semibold text-gray-900 dark:text-white">
            Interaction Record
          </h2>
          <p className="text-xs text-gray-500">
            Healthcare Professional engagement log
          </p>
        </div>
        <div className="ml-auto flex gap-2">
          <span className="text-xs font-medium bg-green-50 text-green-700 px-3 py-1 rounded-full">
            Logged
          </span>
          <span className="text-xs font-medium bg-blue-50 text-blue-700 px-3 py-1 rounded-full">
            Read only
          </span>
        </div>
      </div>

      {/* Fields */}
      <div className="grid grid-cols-2 gap-4">
        <Field label="HCP Name" value={data.hcp_name} />
        <Field label="Interaction Type" value={data.interaction_type} />
        <Field label="Date" value={data.date} />
        <Field label="Product Discussed" value={data.product_discussed} />
        <div className="col-span-2">
          <Field
            label="Discussion Notes"
            value={data.discussion_notes}
            multiline
          />
        </div>
        <Field label="Sentiment" value={data.sentiment} />
        <Field label="Follow Up" value={data.follow_up} />
      </div>

      {/* Footer */}
      <div className="flex items-center justify-between mt-5 pt-5 border-t border-gray-100 dark:border-gray-800">
        <span className="text-xs font-medium bg-amber-50 text-amber-700 px-3 py-1 rounded-full">
          Follow-up pending
        </span>
        <div className="flex gap-2">
          <button className="text-sm px-4 py-2 rounded-lg border border-gray-200 hover:bg-gray-50 transition-colors">
            Edit
          </button>
          <button className="text-sm px-4 py-2 rounded-lg bg-blue-600 text-white hover:bg-blue-700 transition-colors">
            Export
          </button>
        </div>
      </div>
    </div>
  );
}

function Field({ label, value, multiline = false }) {
  const base =
    "w-full bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl px-3 py-2.5 text-sm text-gray-800 dark:text-gray-100";
  return (
    <div className="flex flex-col gap-1.5">
      <label className="text-xs font-medium text-gray-500 uppercase tracking-wide">
        {label}
      </label>
      {multiline ? (
        <textarea
          value={value}
          readOnly
          className={`${base} h-24 resize-none`}
        />
      ) : (
        <input value={value} readOnly className={base} />
      )}
    </div>
  );
}
