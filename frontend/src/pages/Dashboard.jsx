import InteractionForm from "../components/InteractionForm";
import ChatPanel from "../components/ChatPanel";

export default function Dashboard() {
  return (
    <div className="min-h-screen bg-gray-100 p-4">
      <h1 className="text-3xl font-bold mb-6 text-center">AI CRM HCP Module</h1>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <InteractionForm />
        <ChatPanel />
      </div>
    </div>
  );
}
