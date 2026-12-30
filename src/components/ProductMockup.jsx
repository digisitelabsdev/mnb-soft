import Icon from './ui/icons.jsx'

// Illustrative interface concepts only. These are drawings built with markup,
// not screenshots of live products.

function Chrome({ accent, children, title }) {
  return (
    <div className="overflow-hidden rounded-xl border border-line bg-white shadow-[0_18px_40px_-28px_rgba(17,28,43,0.5)]">
      <div className="flex items-center gap-2 border-b border-line bg-paper px-3 py-2">
        <span className="flex gap-1" aria-hidden="true">
          <span className="h-1.5 w-1.5 rounded-full bg-[#e2e6e3]" />
          <span className="h-1.5 w-1.5 rounded-full bg-[#e2e6e3]" />
          <span className="h-1.5 w-1.5 rounded-full bg-[#e2e6e3]" />
        </span>
        <span className="ml-1 truncate font-mono text-[8px] tracking-wide text-muted/70">{title}</span>
        <span className="ml-auto h-1.5 w-1.5 rounded-full" style={{ backgroundColor: accent }} aria-hidden="true" />
      </div>
      <div className="p-3">{children}</div>
    </div>
  )
}

function TaskFlierMock() {
  const columns = [
    { title: 'To do', items: ['Client onboarding', 'Q3 roadmap'] },
    { title: 'In progress', items: ['Payroll cycle', 'Team review'] },
    { title: 'Done', items: ['Attendance sync'] },
  ]
  return (
    <Chrome accent="#8BC400" title="TaskFlier · Projects">
      <div className="mb-2.5 flex items-center justify-between">
        <p className="text-[10px] font-bold text-ink">Website Revamp</p>
        <span className="rounded-full bg-[#F1F9DE] px-1.5 py-0.5 text-[7px] font-bold text-[#5d8300]">8 tasks</span>
      </div>
      <div className="grid grid-cols-3 gap-1.5">
        {columns.map((column) => (
          <div key={column.title} className="rounded-lg bg-paper/80 p-1.5">
            <p className="mb-1.5 text-[6.5px] font-bold tracking-wide text-muted uppercase">{column.title}</p>
            <div className="space-y-1.5">
              {column.items.map((item) => (
                <div key={item} className="rounded-md border border-line bg-white p-1.5">
                  <p className="text-[7px] leading-tight font-semibold text-ink/80">{item}</p>
                  <div className="mt-1 flex items-center gap-1">
                    <span className="h-2.5 w-2.5 rounded-full bg-[#dbe8c4]" />
                    <span className="h-[3px] w-6 rounded-full bg-line" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
      <div className="mt-2 flex items-center gap-1.5 rounded-lg border border-line px-2 py-1.5">
        <Icon name="ListChecks" className="h-2.5 w-2.5 text-[#8BC400]" />
        <span className="text-[6.5px] text-muted">Attendance, payroll and HRMS in the same workspace</span>
      </div>
    </Chrome>
  )
}

function MParchiMock() {
  return (
    <Chrome accent="#0F8B8D" title="MParchi · Invoice">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-[7px] tracking-wide text-muted uppercase">Invoice</p>
          <p className="text-[10px] font-bold text-ink">#INV-2048</p>
        </div>
        <span className="rounded-full bg-[#E4F4F4] px-1.5 py-0.5 text-[7px] font-bold text-[#0F8B8D]">Paid</span>
      </div>
      <div className="mt-2.5 space-y-1.5">
        {[
          ['Retail billing licence', '12,500'],
          ['Installation support', '3,000'],
        ].map(([label, value]) => (
          <div key={label} className="flex items-center justify-between border-b border-dashed border-line pb-1.5">
            <span className="text-[7.5px] text-muted">{label}</span>
            <span className="font-mono text-[7.5px] font-medium text-ink">{value}</span>
          </div>
        ))}
      </div>
      <div className="mt-2 space-y-1">
        <div className="flex justify-between">
          <span className="text-[7px] text-muted">GST (18%)</span>
          <span className="font-mono text-[7px] text-ink">2,790</span>
        </div>
        <div className="flex items-center justify-between rounded-md bg-[#E4F4F4] px-2 py-1.5">
          <span className="text-[7.5px] font-bold text-[#0F8B8D]">Total</span>
          <span className="font-mono text-[9px] font-bold text-[#0F8B8D]">18,290</span>
        </div>
      </div>
      <div className="mt-2 flex items-center gap-1.5 text-[6.5px] text-muted">
        <Icon name="Receipt" className="h-2.5 w-2.5" />
        Print-ready receipt · multi-user access
      </div>
    </Chrome>
  )
}

function HostGuardiansMock() {
  const servers = [
    { name: 'Cloud node · Mumbai', load: 62, status: 'Online' },
    { name: 'VPS · Production', load: 38, status: 'Online' },
    { name: 'Dedicated server', load: 81, status: 'Online' },
  ]
  return (
    <Chrome accent="#4F63D2" title="Host Guardians · Infrastructure">
      <div className="flex items-center justify-between">
        <p className="text-[9px] font-bold text-ink">Server health</p>
        <span className="flex items-center gap-1 rounded-full bg-[#E9EBFA] px-1.5 py-0.5 text-[6.5px] font-bold text-[#4F63D2]">
          <span className="h-1 w-1 rounded-full bg-[#4F63D2]" /> Live
        </span>
      </div>
      <div className="mt-2 space-y-1.5">
        {servers.map((server) => (
          <div key={server.name} className="rounded-md border border-line px-2 py-1.5">
            <div className="flex items-center justify-between">
              <span className="text-[7px] font-semibold text-ink/80">{server.name}</span>
              <span className="font-mono text-[6.5px] text-[#2f8f4e]">{server.status}</span>
            </div>
            <div className="mt-1 h-[3px] w-full rounded-full bg-line">
              <div className="h-[3px] rounded-full bg-[#4F63D2]" style={{ width: `${server.load}%` }} />
            </div>
          </div>
        ))}
      </div>
      <div className="mt-2 grid grid-cols-2 gap-1.5">
        {['Domain & SSL', 'Control panel'].map((item) => (
          <div key={item} className="flex items-center gap-1 rounded-md bg-paper px-1.5 py-1 text-[6.5px] text-muted">
            <Icon name="Server" className="h-2.5 w-2.5 text-[#4F63D2]" />
            {item}
          </div>
        ))}
      </div>
    </Chrome>
  )
}

function MNBMartMock() {
  const tiles = [
    { name: 'Store A', price: '₹749' },
    { name: 'Store B', price: '₹1,299' },
    { name: 'Store C', price: '₹499' },
    { name: 'Store D', price: '₹2,150' },
  ]
  return (
    <Chrome accent="#D97706" title="MNB Mart · Marketplace">
      <div className="flex items-center justify-between">
        <p className="text-[9px] font-bold text-ink">New arrivals</p>
        <span className="flex items-center gap-1 text-[6.5px] text-muted">
          <Icon name="ShoppingBag" className="h-2.5 w-2.5 text-[#D97706]" /> 4 sellers
        </span>
      </div>
      <div className="mt-2 grid grid-cols-2 gap-1.5">
        {tiles.map((tile) => (
          <div key={tile.name} className="rounded-md border border-line p-1.5">
            <div className="h-7 rounded bg-gradient-to-br from-[#f7f1e4] to-[#efe6d4]" aria-hidden="true" />
            <p className="mt-1 text-[6.5px] font-semibold text-ink/75">{tile.name}</p>
            <p className="font-mono text-[7px] font-bold text-[#a85b00]">{tile.price}</p>
          </div>
        ))}
      </div>
      <div className="mt-2 flex items-center justify-between rounded-md bg-[#FBF0DF] px-2 py-1.5">
        <span className="text-[6.5px] font-bold text-[#a85b00]">Order #MN-1180</span>
        <span className="text-[6.5px] text-[#a85b00]">Digital receipt sent</span>
      </div>
    </Chrome>
  )
}

export default function ProductMockup({ variant }) {
  const map = {
    taskflier: <TaskFlierMock />,
    mparchi: <MParchiMock />,
    hostguardians: <HostGuardiansMock />,
    mnbmart: <MNBMartMock />,
  }
  return map[variant] || null
}
