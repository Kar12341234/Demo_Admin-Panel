"use client";

import {
  Activity,
  BarChart3,
  Bell,
  Boxes,
  CheckCircle2,
  ChevronDown,
  CircleDollarSign,
  ClipboardList,
  Gauge,
  LayoutDashboard,
  LockKeyhole,
  Mail,
  Menu,
  MessageSquareText,
  PanelLeftClose,
  Search,
  Settings,
  ShieldCheck,
  ShoppingBag,
  SlidersHorizontal,
  TrendingUp,
  Users,
  X,
} from "lucide-react";
import { useState } from "react";
import clsx from "clsx";

type NavItem = {
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  href: string;
};

type Metric = {
  label: string;
  value: string;
  change: string;
  tone: "green" | "blue" | "amber" | "rose" | "slate";
  icon: React.ComponentType<{ className?: string }>;
};

const navigation: NavItem[] = [
  { label: "Overview", icon: LayoutDashboard, href: "#overview" },
  { label: "Users", icon: Users, href: "#users" },
  { label: "Orders", icon: ShoppingBag, href: "#orders" },
  { label: "Products", icon: Boxes, href: "#products" },
  { label: "Analytics", icon: BarChart3, href: "#analytics" },
  { label: "Messages", icon: MessageSquareText, href: "#messages" },
  { label: "Settings", icon: Settings, href: "#settings" },
];

const metrics: Metric[] = [
  {
    label: "Total Users",
    value: "24,892",
    change: "+12.4%",
    tone: "blue",
    icon: Users,
  },
  {
    label: "Orders",
    value: "8,461",
    change: "+8.2%",
    tone: "green",
    icon: ClipboardList,
  },
  {
    label: "Revenue",
    value: "$186.4K",
    change: "+18.7%",
    tone: "slate",
    icon: CircleDollarSign,
  },
  {
    label: "Conversion Rate",
    value: "7.84%",
    change: "+2.1%",
    tone: "amber",
    icon: Activity,
  },
  {
    label: "Support Tickets",
    value: "126",
    change: "-6.8%",
    tone: "rose",
    icon: Mail,
  },
];

const users = [
  {
    name: "Sophia Chen",
    email: "sophia.chen@example.com",
    role: "Admin",
    status: "Active",
    lastLogin: "Today, 09:42",
  },
  {
    name: "Marcus Reed",
    email: "marcus.reed@example.com",
    role: "Manager",
    status: "Active",
    lastLogin: "Today, 08:16",
  },
  {
    name: "Priya Nair",
    email: "priya.nair@example.com",
    role: "Support",
    status: "Pending",
    lastLogin: "Yesterday, 17:08",
  },
  {
    name: "Daniel Brooks",
    email: "daniel.brooks@example.com",
    role: "Analyst",
    status: "Active",
    lastLogin: "May 18, 2026",
  },
  {
    name: "Emma Johnson",
    email: "emma.johnson@example.com",
    role: "Viewer",
    status: "Suspended",
    lastLogin: "May 14, 2026",
  },
];

const orders = [
  { id: "#ORD-9382", customer: "Northline Studio", value: "$4,820", status: "Paid" },
  { id: "#ORD-9381", customer: "Atlas Supply Co.", value: "$2,150", status: "Processing" },
  { id: "#ORD-9379", customer: "BrightDesk Inc.", value: "$7,490", status: "Paid" },
  { id: "#ORD-9374", customer: "Market Loop", value: "$940", status: "Review" },
];

const products = [
  { name: "Operations Suite", category: "SaaS License", stock: 92, status: "Healthy" },
  { name: "Analytics Add-on", category: "Extension", stock: 41, status: "Medium" },
  { name: "Priority Support", category: "Service", stock: 16, status: "Low" },
  { name: "White Label Setup", category: "Implementation", stock: 8, status: "Low" },
];

const revenueTrend = [44, 58, 51, 72, 68, 83, 77, 92, 88, 104, 98, 118];
const userGrowth = [18, 24, 29, 38, 46, 54, 63, 72, 86, 96, 108, 124];
const categories = [
  { label: "Subscriptions", value: 42, color: "bg-teal-500" },
  { label: "Services", value: 28, color: "bg-indigo-500" },
  { label: "Add-ons", value: 18, color: "bg-amber-500" },
  { label: "Support", value: 12, color: "bg-rose-500" },
];

const messages = [
  {
    sender: "Client Success",
    text: "Enterprise onboarding call scheduled for tomorrow.",
    time: "12 min",
  },
  {
    sender: "Billing Team",
    text: "Three invoices need approval before month close.",
    time: "34 min",
  },
  {
    sender: "Product Ops",
    text: "Inventory threshold updated for service packages.",
    time: "1 hr",
  },
];

const toneClasses = {
  green: "bg-emerald-50 text-emerald-700 ring-emerald-100",
  blue: "bg-sky-50 text-sky-700 ring-sky-100",
  amber: "bg-amber-50 text-amber-700 ring-amber-100",
  rose: "bg-rose-50 text-rose-700 ring-rose-100",
  slate: "bg-slate-100 text-slate-700 ring-slate-200",
};

function StatusBadge({ status }: { status: string }) {
  const className =
    status === "Active" || status === "Paid" || status === "Healthy"
      ? "bg-emerald-50 text-emerald-700 ring-emerald-100"
      : status === "Pending" || status === "Processing" || status === "Medium"
        ? "bg-amber-50 text-amber-700 ring-amber-100"
        : "bg-rose-50 text-rose-700 ring-rose-100";

  return (
    <span className={clsx("inline-flex rounded-full px-2.5 py-1 text-xs font-semibold ring-1", className)}>
      {status}
    </span>
  );
}

function SectionHeader({
  eyebrow,
  title,
  action,
}: {
  eyebrow?: string;
  title: string;
  action?: React.ReactNode;
}) {
  return (
    <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <div>
        {eyebrow ? <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">{eyebrow}</p> : null}
        <h2 className="mt-1 text-lg font-semibold text-slate-950">{title}</h2>
      </div>
      {action}
    </div>
  );
}

function MiniBarChart({ values, tone = "bg-teal-500" }: { values: number[]; tone?: string }) {
  const maxValue = Math.max(...values);

  return (
    <div className="flex h-36 items-end gap-2 rounded-lg bg-slate-50 p-4">
      {values.map((value, index) => (
        <div key={`${value}-${index}`} className="flex h-full flex-1 items-end">
          <div
            className={clsx("w-full rounded-t-sm", tone)}
            style={{ height: `${Math.max((value / maxValue) * 100, 18)}%` }}
            title={`${value}`}
          />
        </div>
      ))}
    </div>
  );
}

function ProgressRow({ label, value, color }: { label: string; value: number; color: string }) {
  return (
    <div>
      <div className="mb-2 flex items-center justify-between text-sm">
        <span className="font-medium text-slate-700">{label}</span>
        <span className="text-slate-500">{value}%</span>
      </div>
      <div className="h-2 overflow-hidden rounded-full bg-slate-100">
        <div className={clsx("h-full rounded-full", color)} style={{ width: `${value}%` }} />
      </div>
    </div>
  );
}

export default function Home() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <main className="min-h-screen bg-[#f6f8fb] text-slate-900">
      <div className="lg:flex">
        <aside
          className={clsx(
            "fixed inset-y-0 left-0 z-40 w-72 border-r border-slate-200 bg-white transition-transform duration-300 lg:sticky lg:top-0 lg:h-screen lg:translate-x-0",
            sidebarOpen ? "translate-x-0" : "-translate-x-full",
          )}
        >
          <div className="flex h-full flex-col px-5 py-5">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="grid size-10 place-items-center rounded-lg bg-slate-950 text-white">
                  <Gauge className="size-5" />
                </div>
                <div>
                  <p className="text-sm font-bold text-slate-950">AdminPro</p>
                  <p className="text-xs text-slate-500">Business Control</p>
                </div>
              </div>
              <button
                aria-label="Close sidebar"
                className="grid size-9 place-items-center rounded-lg text-slate-500 hover:bg-slate-100 lg:hidden"
                onClick={() => setSidebarOpen(false)}
              >
                <X className="size-5" />
              </button>
            </div>

            <nav className="mt-8 flex flex-1 flex-col gap-1">
              {navigation.map((item, index) => {
                const Icon = item.icon;
                return (
                  <a
                    key={item.label}
                    href={item.href}
                    className={clsx(
                      "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition",
                      index === 0
                        ? "bg-slate-950 text-white shadow-sm"
                        : "text-slate-600 hover:bg-slate-100 hover:text-slate-950",
                    )}
                    onClick={() => setSidebarOpen(false)}
                  >
                    <Icon className="size-4" />
                    {item.label}
                  </a>
                );
              })}
            </nav>

            <div className="rounded-lg border border-slate-200 bg-slate-50 p-4">
              <div className="flex items-center gap-3">
                <div className="grid size-10 place-items-center rounded-full bg-teal-100 text-teal-700">
                  <ShieldCheck className="size-5" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-slate-900">System health</p>
                  <p className="text-xs text-slate-500">99.98% uptime</p>
                </div>
              </div>
            </div>
          </div>
        </aside>

        {sidebarOpen ? (
          <button
            aria-label="Close navigation overlay"
            className="fixed inset-0 z-30 bg-slate-950/30 lg:hidden"
            onClick={() => setSidebarOpen(false)}
          />
        ) : null}

        <div className="min-w-0 flex-1">
          <header className="sticky top-0 z-20 border-b border-slate-200 bg-white/90 backdrop-blur">
            <div className="flex min-h-16 items-center gap-3 px-4 sm:px-6 lg:px-8">
              <button
                aria-label="Open sidebar"
                className="grid size-10 place-items-center rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-50 lg:hidden"
                onClick={() => setSidebarOpen(true)}
              >
                <Menu className="size-5" />
              </button>
              <button
                aria-label="Collapse sidebar"
                className="hidden size-10 place-items-center rounded-lg border border-slate-200 text-slate-500 hover:bg-slate-50 lg:grid"
              >
                <PanelLeftClose className="size-5" />
              </button>
              <div className="relative hidden flex-1 sm:block">
                <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-slate-400" />
                <input
                  aria-label="Search"
                  className="h-10 w-full max-w-md rounded-lg border border-slate-200 bg-slate-50 pl-9 pr-4 text-sm outline-none transition focus:border-teal-500 focus:bg-white focus:ring-4 focus:ring-teal-100"
                  placeholder="Search users, orders, products"
                />
              </div>
              <div className="ml-auto flex items-center gap-2">
                <button
                  aria-label="Notifications"
                  className="grid size-10 place-items-center rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-50"
                >
                  <Bell className="size-5" />
                </button>
                <button className="flex h-10 items-center gap-2 rounded-lg border border-slate-200 bg-white px-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50">
                  <span className="grid size-7 place-items-center rounded-full bg-slate-900 text-xs text-white">VC</span>
                  <span className="hidden sm:inline">Vivian</span>
                  <ChevronDown className="hidden size-4 text-slate-400 sm:block" />
                </button>
              </div>
            </div>
          </header>

          <div className="px-4 py-6 sm:px-6 lg:px-8">
            <section id="overview" className="mb-6">
              <div className="mb-5 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
                <div>
                  <p className="text-sm font-medium text-slate-500">Modern Admin Panel Demo</p>
                  <h1 className="mt-1 text-2xl font-bold text-slate-950 sm:text-3xl">Operations Dashboard</h1>
                </div>
                <div className="flex flex-wrap gap-2">
                  <button className="inline-flex h-10 items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 text-sm font-semibold text-slate-700 hover:bg-slate-50">
                    <SlidersHorizontal className="size-4" />
                    Filters
                  </button>
                  <button className="inline-flex h-10 items-center gap-2 rounded-lg bg-slate-950 px-3 text-sm font-semibold text-white hover:bg-slate-800">
                    <TrendingUp className="size-4" />
                    Export Report
                  </button>
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-5">
                {metrics.map((metric) => {
                  const Icon = metric.icon;
                  return (
                    <article key={metric.label} className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
                      <div className="flex items-center justify-between">
                        <span
                          className={clsx(
                            "grid size-10 place-items-center rounded-lg ring-1",
                            toneClasses[metric.tone],
                          )}
                        >
                          <Icon className="size-5" />
                        </span>
                        <span className="text-xs font-semibold text-emerald-600">{metric.change}</span>
                      </div>
                      <p className="mt-5 text-sm text-slate-500">{metric.label}</p>
                      <p className="mt-1 text-2xl font-bold text-slate-950">{metric.value}</p>
                    </article>
                  );
                })}
              </div>
            </section>

            <section className="grid gap-6 xl:grid-cols-[1.4fr_0.8fr]" id="analytics">
              <article className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
                <SectionHeader
                  eyebrow="Analytics"
                  title="Revenue Trend"
                  action={<span className="text-sm font-medium text-slate-500">Last 12 months</span>}
                />
                <MiniBarChart values={revenueTrend} tone="bg-teal-500" />
              </article>

              <article className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
                <SectionHeader eyebrow="Growth" title="User Growth" />
                <MiniBarChart values={userGrowth} tone="bg-indigo-500" />
              </article>
            </section>

            <section className="mt-6 grid gap-6 xl:grid-cols-[1.35fr_0.85fr]" id="users">
              <article className="overflow-hidden rounded-lg border border-slate-200 bg-white shadow-sm">
                <div className="p-5">
                  <SectionHeader
                    eyebrow="Users"
                    title="User Management"
                    action={<button className="rounded-lg bg-slate-950 px-3 py-2 text-sm font-semibold text-white">Add User</button>}
                  />
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full min-w-[720px] border-t border-slate-200 text-left text-sm">
                    <thead className="bg-slate-50 text-xs uppercase text-slate-500">
                      <tr>
                        <th className="px-5 py-3 font-semibold">Name</th>
                        <th className="px-5 py-3 font-semibold">Email</th>
                        <th className="px-5 py-3 font-semibold">Role</th>
                        <th className="px-5 py-3 font-semibold">Status</th>
                        <th className="px-5 py-3 font-semibold">Last login</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {users.map((user) => (
                        <tr key={user.email} className="hover:bg-slate-50">
                          <td className="px-5 py-4 font-semibold text-slate-900">{user.name}</td>
                          <td className="px-5 py-4 text-slate-500">{user.email}</td>
                          <td className="px-5 py-4 text-slate-600">{user.role}</td>
                          <td className="px-5 py-4">
                            <StatusBadge status={user.status} />
                          </td>
                          <td className="px-5 py-4 text-slate-500">{user.lastLogin}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </article>

              <article className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
                <SectionHeader eyebrow="Segments" title="Category Breakdown" />
                <div className="space-y-5">
                  {categories.map((category) => (
                    <ProgressRow key={category.label} {...category} />
                  ))}
                </div>
                <div className="mt-6 rounded-lg bg-slate-50 p-4">
                  <div className="flex items-center gap-3">
                    <CheckCircle2 className="size-5 text-emerald-600" />
                    <p className="text-sm font-medium text-slate-700">Best performing channel: Subscriptions</p>
                  </div>
                </div>
              </article>
            </section>

            <section className="mt-6 grid gap-6 xl:grid-cols-2">
              <article id="orders" className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
                <SectionHeader eyebrow="Orders" title="Recent Orders" />
                <div className="space-y-3">
                  {orders.map((order) => (
                    <div key={order.id} className="flex items-center justify-between gap-4 rounded-lg border border-slate-100 p-3">
                      <div>
                        <p className="font-semibold text-slate-900">{order.id}</p>
                        <p className="text-sm text-slate-500">{order.customer}</p>
                      </div>
                      <div className="text-right">
                        <p className="font-semibold text-slate-900">{order.value}</p>
                        <StatusBadge status={order.status} />
                      </div>
                    </div>
                  ))}
                </div>
              </article>

              <article id="products" className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
                <SectionHeader eyebrow="Products" title="Product List & Inventory" />
                <div className="space-y-4">
                  {products.map((product) => (
                    <div key={product.name}>
                      <div className="mb-2 flex items-center justify-between gap-3">
                        <div>
                          <p className="font-semibold text-slate-900">{product.name}</p>
                          <p className="text-sm text-slate-500">{product.category}</p>
                        </div>
                        <StatusBadge status={product.status} />
                      </div>
                      <div className="h-2 overflow-hidden rounded-full bg-slate-100">
                        <div
                          className={clsx(
                            "h-full rounded-full",
                            product.stock > 60 ? "bg-emerald-500" : product.stock > 20 ? "bg-amber-500" : "bg-rose-500",
                          )}
                          style={{ width: `${product.stock}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </article>
            </section>

            <section className="mt-6 grid gap-6 xl:grid-cols-[0.85fr_1.15fr]">
              <article id="messages" className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
                <SectionHeader eyebrow="Inbox" title="Messages" />
                <div className="space-y-3">
                  {messages.map((message) => (
                    <div key={message.sender} className="rounded-lg border border-slate-100 p-3">
                      <div className="flex items-center justify-between gap-3">
                        <p className="font-semibold text-slate-900">{message.sender}</p>
                        <span className="text-xs text-slate-400">{message.time}</span>
                      </div>
                      <p className="mt-1 text-sm leading-6 text-slate-500">{message.text}</p>
                    </div>
                  ))}
                </div>
              </article>

              <article id="settings" className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
                <SectionHeader eyebrow="Settings" title="Workspace Settings" />
                <div className="grid gap-4 md:grid-cols-3">
                  <div className="rounded-lg border border-slate-100 p-4">
                    <div className="grid size-10 place-items-center rounded-lg bg-sky-50 text-sky-700">
                      <Users className="size-5" />
                    </div>
                    <h3 className="mt-4 font-semibold text-slate-950">Profile settings</h3>
                    <p className="mt-2 text-sm leading-6 text-slate-500">Company profile, team roles, billing contacts, and account ownership.</p>
                  </div>
                  <div className="rounded-lg border border-slate-100 p-4">
                    <div className="grid size-10 place-items-center rounded-lg bg-amber-50 text-amber-700">
                      <Bell className="size-5" />
                    </div>
                    <h3 className="mt-4 font-semibold text-slate-950">Notification settings</h3>
                    <p className="mt-2 text-sm leading-6 text-slate-500">Email alerts, approval reminders, digest frequency, and escalation rules.</p>
                  </div>
                  <div className="rounded-lg border border-slate-100 p-4">
                    <div className="grid size-10 place-items-center rounded-lg bg-emerald-50 text-emerald-700">
                      <LockKeyhole className="size-5" />
                    </div>
                    <h3 className="mt-4 font-semibold text-slate-950">Security settings</h3>
                    <p className="mt-2 text-sm leading-6 text-slate-500">Two-factor authentication, password policy, sessions, and audit logs.</p>
                  </div>
                </div>
              </article>
            </section>
          </div>
        </div>
      </div>
    </main>
  );
}
