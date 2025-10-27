import { useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { ProfileInformation } from "../../components/setting/ProfileInformation";
import { NotificationSettings } from "../../components/setting/NotificationSettings";
import { SecuritySettings } from "../../components/setting/SecuritySettings";
import { TeamManagement } from "../../components/setting/TeamManagement";
import { SystemSettings } from "../../components/setting/SystemSettings";

export function SettingsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const section = searchParams.get("section") || "profile";


  const handleTabChange = (id: string) => {
    setSearchParams({ section: id });
  };

  const tabs = [
    { id: "profile", label: "Profile" },
    { id: "notifications", label: "Notifications" },
    { id: "security", label: "Security" },
    { id: "team", label: "Team" },
    { id: "system", label: "System" },
  ];

  const renderContent = () => {
    switch (section) {
      case "profile":
        return <ProfileInformation />;
      case "notifications":
        return <NotificationSettings />;
      case "security":
        return <SecuritySettings />;
      case "team":
        return <TeamManagement />;
      case "system":
        return <SystemSettings />;
      default:
        return <ProfileInformation />; // fallback
    }
  };

  useEffect(() => {
    if (!searchParams.get("section")) {
      setSearchParams({ section: "profile" });
    }
  }, [searchParams, setSearchParams]);

  return (
    <div className="space-y-8">
      <section>
        <h3 className="text-lg font-semibold text-slate-900">
          System settings
        </h3>
        <p className="text-sm text-slate-500">
          Adjust firm details, notifications, user permissions, and connected
          services.
        </p>
      </section>

      {/* Tabs */}
      <div>
        <div className="flex gap-2 border-b border-slate-200">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => handleTabChange(tab.id)}
              className={`px-4 py-2 text-sm font-medium rounded-t-lg transition-all ${
                section === tab.id
                  ? "bg-blue-50 border-b-2 border-blue-500 text-blue-600"
                  : "text-slate-500 hover:text-slate-700"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="p-6 mt-2 bg-white rounded-2xl shadow-sm">
          {renderContent()}
        </div>
      </div>
    </div>
  );
}
