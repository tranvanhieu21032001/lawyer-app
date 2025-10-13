import { StatCard } from '../../components/common/StatCard';
import { QuickUploadCard } from '../../components/upload/QuickUploadCard';

const upcomingEvents = [
  {
    id: '1',
    title: 'Pre-trial Conference – GreenLeaf Dispute',
    date: 'Mar 12, 2025',
    owner: 'Alex Nguyen',
    status: 'Brief in review'
  },
  {
    id: '2',
    title: 'Internal Strategy Session – Corporate Client Program',
    date: 'Mar 15, 2025',
    owner: 'Bella Tran',
    status: 'Confirmed'
  }
];

export function DashboardPage() {
  return (
    <div className="space-y-8">
      <section>
        <h3 className="text-sm font-semibold uppercase tracking-wide text-slate-500">
          This week at a glance
        </h3>
        <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <StatCard
            label="Active matters"
            value="32"
            helper="Up 12% versus last month"
            trend={{ label: '+12%', isPositive: true }}
          />
          <StatCard
            label="Documents approved"
            value="18"
            helper="Updated by five attorneys"
            trend={{ label: '+3 new', isPositive: true }}
          />
          <StatCard
            label="Corporate clients"
            value="14"
            helper="Two new clients this week"
            trend={{ label: '+2', isPositive: true }}
          />
          <StatCard
            label="Overdue tasks"
            value="3"
            helper="Monitor closely to maintain deadlines"
            trend={{ label: '-1 this week', isPositive: true }}
          />
        </div>
      </section>

      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="flex items-center justify-between">
          <div>
            <h4 className="text-base font-semibold text-slate-900">Upcoming milestones</h4>
            <p className="text-sm text-slate-500">
              Key activities scheduled this week and the responsible lead.
            </p>
          </div>
          <button className="rounded-lg border border-slate-200 px-3 py-2 text-sm font-medium text-slate-600 transition hover:border-primary-200 hover:text-primary-600">
            View full calendar
          </button>
        </div>
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {upcomingEvents.map((event) => (
            <div key={event.id} className="rounded-xl border border-slate-100 bg-slate-50 p-4">
              <p className="text-sm font-medium text-primary-700">{event.date}</p>
              <p className="mt-1 text-base font-semibold text-slate-900">{event.title}</p>
              <div className="mt-3 flex items-center justify-between text-sm text-slate-500">
                <span>Lead: {event.owner}</span>
                <span className="rounded-full bg-primary-50 px-2 py-1 text-xs font-medium text-primary-600">
                  {event.status}
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>
       <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <QuickUploadCard />
       </section>
    </div>
  );
}
