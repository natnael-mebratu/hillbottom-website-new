import React, { useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  api,
  getAdminToken,
  setAdminToken,
  clearAdminToken,
  type ProgressUpdate,
  type SiteMedia,
  type ProjectStatus,
  type PricingPlan,
  type BlogPost,
  type MarketingPost,
  type TeamMember,
  type Testimonial,
  type SisterCompany,
  type Job,
} from "@/lib/apiClient";
import { VideoEmbed, isVideoUrl } from "@/components/VideoEmbed";
import { ImageUrlField } from "@/components/ImageUrlField";
import { RichTextEditor } from "@/components/RichTextEditor";
import { Field } from "@/components/Field";

const sections = [
  { id: "dashboard", label: "Dashboard" },
  { id: "projects", label: "Construction Status" },
  { id: "progress", label: "Progress Updates" },
  { id: "pricing", label: "Pricing & Plans" },
  { id: "team", label: "Team" },
  { id: "jobs", label: "Careers" },
  { id: "testimonials", label: "Testimonials" },
  { id: "blog", label: "Blog" },
  { id: "marketing", label: "Marketing Feed" },
  { id: "media", label: "Site Media & Promo" },
  { id: "leads", label: "Leads" },
  { id: "publish", label: "Publish" },
] as const;

type SectionId = (typeof sections)[number]["id"];

function useAuthedQuery<T>(
  key: (string | number | null)[],
  fn: () => Promise<T>,
  enabled = true,
) {
  return useQuery({ queryKey: key, queryFn: fn, enabled, retry: false });
}

function LoginForm({ onSuccess }: { onSuccess: () => void }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const login = useMutation({
    mutationFn: () => api.login(email, password),
    onSuccess: (data) => {
      setAdminToken(data.token);
      setError("");
      onSuccess();
    },
    onError: () => setError("Incorrect email or password."),
  });

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#07111f] px-6 text-white">
      <form
        onSubmit={(e) => {
          e.preventDefault();
          login.mutate();
        }}
        className="w-full max-w-md border border-white/10 bg-[#0d1b2d] p-8"
      >
        <p className="text-xs uppercase tracking-[0.3em] text-[#c09a60]">Hill Bottom</p>
        <h1 className="mt-3 text-3xl font-semibold">Admin sign in</h1>
        <p className="mt-2 text-sm text-white/45">
          Manage projects, construction updates, media, promo, and leads.
        </p>
        <div className="mt-7 space-y-4">
          <Field label="Email">
            <input
              required
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="admin-input"
              autoComplete="username"
            />
          </Field>
          <Field label="Password">
            <div className="relative">
              <input
                required
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="admin-input pr-16"
                autoComplete="current-password"
              />
              <button
                type="button"
                onClick={() => setShowPassword((s) => !s)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-white/40 hover:text-white"
              >
                {showPassword ? "Hide" : "Show"}
              </button>
            </div>
          </Field>
          <button
            disabled={login.isPending}
            className="w-full bg-[#c09a60] px-4 py-3 text-sm font-semibold text-[#07111f] hover:bg-[#d2b277] disabled:opacity-60"
          >
            {login.isPending ? "Signing in..." : "Sign in"}
          </button>
          {error && <p className="text-sm text-red-300">{error}</p>}
        </div>
        <a href="/" className="mt-6 block text-center text-sm text-white/45 hover:text-white">
          Back to website
        </a>
      </form>
    </main>
  );
}

function DashboardSection() {
  const projects = useAuthedQuery(["admin-projects"], () => api.listProjects());
  const leads = useAuthedQuery(["admin-leads"], api.listLeads);
  const team = useAuthedQuery(["admin-team"], api.listTeam);
  const testimonials = useAuthedQuery(["admin-testimonials"], api.listTestimonials);
  const sisterCompanies = useAuthedQuery(["admin-sister-companies"], api.listSisterCompanies);

  const stats = [
    { label: "Projects", value: projects.data?.length ?? "—" },
    { label: "Leads captured", value: leads.data?.length ?? "—" },
    { label: "Team members", value: team.data?.length ?? "—" },
    { label: "Testimonials", value: testimonials.data?.length ?? "—" },
    { label: "Sister companies", value: sisterCompanies.data?.length ?? "—" },
  ];

  return (
    <div className="grid gap-5 sm:grid-cols-2">
      {stats.map((stat) => (
        <div key={stat.label} className="border border-white/10 bg-[#0d1b2d] p-6">
          <p className="text-xs uppercase tracking-[0.25em] text-white/40">{stat.label}</p>
          <p className="mt-3 text-4xl font-semibold text-[#c09a60]">{stat.value}</p>
        </div>
      ))}
    </div>
  );
}

const emptyDraft = {
  type: "actual" as "dream" | "actual",
  mediaUrl: "",
  caption: "",
  milestoneLabel: "",
};

function ProgressSection() {
  const queryClient = useQueryClient();
  const projects = useAuthedQuery(["admin-projects"], () => api.listProjects());
  const [projectId, setProjectId] = useState<number | null>(null);
  const activeProjectId = projectId ?? projects.data?.[0]?.id ?? null;

  const updates = useAuthedQuery(
    ["admin-progress", activeProjectId],
    () => api.listProgress(activeProjectId!),
    activeProjectId != null,
  );

  const [draft, setDraft] = useState(emptyDraft);
  const [saved, setSaved] = useState(false);

  const createUpdate = useMutation({
    mutationFn: (input: Omit<ProgressUpdate, "id" | "postedAt">) => api.createProgress(input),
    onSuccess: () => {
      setDraft(emptyDraft);
      setSaved(true);
      window.setTimeout(() => setSaved(false), 2500);
      queryClient.invalidateQueries({ queryKey: ["admin-progress", activeProjectId] });
      queryClient.invalidateQueries({ queryKey: ["progress", activeProjectId] });
    },
  });

  const deleteUpdate = useMutation({
    mutationFn: (id: number) => api.deleteProgress(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admin-progress", activeProjectId] });
      queryClient.invalidateQueries({ queryKey: ["progress", activeProjectId] });
    },
  });

  function submit(event: React.FormEvent) {
    event.preventDefault();
    if (!activeProjectId || !draft.mediaUrl.trim()) return;
    // Per-update completion % was a dead field (nothing on the site ever
    // read it — only the project-level one from Construction Status does),
    // so the form no longer collects it; always null going forward.
    createUpdate.mutate({ ...draft, completionPercent: null, projectId: activeProjectId });
  }

  return (
    <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_380px]">
      <section>
        <div className="mb-5 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs uppercase tracking-[0.25em] text-white/40">
              Construction status
            </p>
            <h2 className="mt-2 text-3xl font-semibold">Published updates</h2>
          </div>
          <select
            value={activeProjectId ?? ""}
            onChange={(e) => setProjectId(Number(e.target.value))}
            className="admin-input w-auto"
          >
            {projects.data?.map((project) => (
              <option key={project.id} value={project.id}>
                {project.name}
              </option>
            ))}
          </select>
        </div>
        <div className="space-y-3">
          {updates.data?.length === 0 && (
            <div className="border border-white/10 bg-[#0d1b2d] p-8 text-white/45">
              No updates yet for this project.
            </div>
          )}
          {updates.data?.map((update) => (
            <article key={update.id} className="border border-white/10 bg-[#0d1b2d] p-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <p className="text-xs uppercase tracking-wider text-[#c09a60]">
                  {update.type === "dream" ? "Dream" : "Actual"}
                  {update.milestoneLabel ? ` · ${update.milestoneLabel}` : ""}
                </p>
              </div>
              {update.caption && (
                <p className="mt-3 text-sm leading-relaxed text-white/55">{update.caption}</p>
              )}
              <div className="mt-4 max-w-sm">
                {isVideoUrl(update.mediaUrl) ? (
                  <VideoEmbed url={update.mediaUrl} title="Update media" />
                ) : (
                  <img src={update.mediaUrl} alt="" className="w-full h-auto" />
                )}
              </div>
              <div className="mt-4 flex flex-wrap items-center gap-4 text-xs text-white/35">
                <span>{new Date(update.postedAt).toLocaleDateString()}</span>
                <button
                  onClick={() => { if (window.confirm("Delete this progress update? This can't be undone.")) deleteUpdate.mutate(update.id); }}
                  className="text-red-300/70 hover:text-red-300"
                >
                  Delete
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>

      <aside>
        <form onSubmit={submit} className="border border-white/10 bg-[#0d1b2d] p-6">
          <p className="text-xs uppercase tracking-[0.25em] text-[#c09a60]">New milestone</p>
          <h2 className="mt-2 text-xl font-semibold">Publish status update</h2>
          <div className="mt-5 space-y-4">
            <select
              value={draft.type}
              onChange={(e) =>
                setDraft((d) => ({ ...d, type: e.target.value as "dream" | "actual" }))
              }
              className="admin-input"
            >
              <option value="dream">Dream (original render/visual)</option>
              <option value="actual">Actual (live site photo/video)</option>
            </select>
            <Field label="Media">
              <ImageUrlField
                value={draft.mediaUrl}
                onChange={(url) => setDraft((d) => ({ ...d, mediaUrl: url }))}
                placeholder="Image or video URL (YouTube, Vimeo, or direct file)"
              />
            </Field>
            {draft.mediaUrl && isVideoUrl(draft.mediaUrl) && (
              <div className="border border-white/10 p-1">
                <VideoEmbed url={draft.mediaUrl} title="Preview" />
              </div>
            )}
            <Field label="Milestone label">
              <input
                value={draft.milestoneLabel}
                onChange={(e) => setDraft((d) => ({ ...d, milestoneLabel: e.target.value }))}
                placeholder="e.g. Foundation"
                className="admin-input"
              />
            </Field>
            <Field label="Caption">
              <textarea
                value={draft.caption}
                onChange={(e) => setDraft((d) => ({ ...d, caption: e.target.value }))}
                rows={3}
                className="admin-input resize-none"
              />
            </Field>
            <button
              type="submit"
              disabled={createUpdate.isPending}
              className="w-full bg-[#c09a60] px-4 py-3 text-sm font-semibold text-[#07111f] hover:bg-[#d2b277] disabled:opacity-60"
            >
              {createUpdate.isPending ? "Publishing..." : "Publish update"}
            </button>
            {saved && (
              <p className="text-center text-xs text-emerald-300">
                Saved. Run Publish to push it live.
              </p>
            )}
          </div>
        </form>
      </aside>
    </div>
  );
}

function MediaSection() {
  const siteMedia = useAuthedQuery(["admin-site-media"], api.getSiteMedia);
  const queryClient = useQueryClient();
  const [form, setForm] = useState<SiteMedia | null>(null);
  const [saved, setSaved] = useState(false);

  const current = form ?? siteMedia.data;

  const save = useMutation({
    mutationFn: (input: Partial<SiteMedia>) => api.updateSiteMedia(input),
    onSuccess: (data) => {
      setForm(data);
      setSaved(true);
      window.setTimeout(() => setSaved(false), 2500);
      queryClient.invalidateQueries({ queryKey: ["site-media"] });
      queryClient.invalidateQueries({ queryKey: ["admin-site-media"] });
    },
  });

  if (!current) {
    return <p className="text-white/45">Loading media settings...</p>;
  }

  function field<K extends keyof SiteMedia>(key: K, value: SiteMedia[K]) {
    setForm({ ...current, [key]: value } as SiteMedia);
  }

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        save.mutate(current);
      }}
      className="max-w-xl space-y-8"
    >
      <div className="border border-white/10 bg-[#0d1b2d] p-6">
        <p className="text-xs uppercase tracking-[0.25em] text-[#c09a60]">Public media</p>
        <h2 className="mt-2 text-xl font-semibold">Home hero video</h2>
        <div className="mt-5 space-y-2">
          <Field label="Video URL">
            <input
              value={current.heroVideoUrl}
              onChange={(e) => field("heroVideoUrl", e.target.value)}
              placeholder="Direct .mp4 or .webm file URL"
              className="admin-input"
            />
          </Field>
          <p className="text-xs text-white/40">Background video on the homepage. Must be a direct video file link, not a YouTube/Vimeo page.</p>
        </div>
      </div>

      <div className="border border-white/10 bg-[#0d1b2d] p-6">
        <p className="text-xs uppercase tracking-[0.25em] text-[#c09a60]">Public media</p>
        <h2 className="mt-2 text-xl font-semibold">Virtual tour</h2>
        <div className="mt-5 space-y-2">
          <Field label="Tour link">
            <input
              value={current.virtualTourUrl}
              onChange={(e) => field("virtualTourUrl", e.target.value)}
              placeholder="e.g. a Panoee tour URL"
              className="admin-input"
            />
          </Field>
          <Field label="Title">
            <input
              value={current.virtualTourTitle}
              onChange={(e) => field("virtualTourTitle", e.target.value)}
              placeholder="e.g. Urban Kaza Virtual Tour"
              className="admin-input"
            />
          </Field>
          <p className="text-xs text-white/40">Shows on the Virtual Tours page. Leave the link blank to hide it.</p>
        </div>
      </div>

      <div className="border border-white/10 bg-[#0d1b2d] p-6">
        <p className="text-xs uppercase tracking-[0.25em] text-[#c09a60]">Billboard QR landing page</p>
        <h2 className="mt-2 text-xl font-semibold">Promo page video &amp; giveaway</h2>
        <p className="mt-2 text-xs leading-relaxed text-white/40">
          Controls the video and Seychelles giveaway card on promo.html —
          the standalone page the billboard QR code points to.
        </p>
        <div className="mt-5 space-y-4">
          <Field label="Video URL">
            <input
              value={current.promoVideoUrl}
              onChange={(e) => field("promoVideoUrl", e.target.value)}
              placeholder="YouTube link"
              className="admin-input"
            />
          </Field>
          {current.promoVideoUrl && (
            <div className="border border-white/10 p-1 max-w-xs">
              <VideoEmbed url={current.promoVideoUrl} title="Promo video preview" />
            </div>
          )}
          <Field label="Giveaway badge text">
            <input
              value={current.promoGiftTitle}
              onChange={(e) => field("promoGiftTitle", e.target.value)}
              placeholder="e.g. Free Flight"
              className="admin-input"
            />
          </Field>
          <Field label="Giveaway description">
            <textarea
              value={current.promoGiftBody}
              onChange={(e) => field("promoGiftBody", e.target.value)}
              rows={3}
              className="admin-input resize-none"
            />
          </Field>
          <Field label="Partner link">
            <input
              value={current.promoPartnerUrl}
              onChange={(e) => field("promoPartnerUrl", e.target.value)}
              placeholder="e.g. Travel Sultan Instagram"
              className="admin-input"
            />
          </Field>
        </div>
      </div>

      <div className="border border-white/10 bg-[#0d1b2d] p-6">
        <p className="text-xs uppercase tracking-[0.25em] text-[#c09a60]">Price Calculator</p>
        <h2 className="mt-2 text-xl font-semibold">Discount campaign banner</h2>
        <p className="mt-2 text-xs leading-relaxed text-white/40">
          Shows a banner at the top of the Price Calculator while a promotional
          discount campaign is running. Stays hidden the rest of the time.
        </p>
        <div className="mt-5 space-y-4">
          <label className="flex items-center gap-2 text-sm text-white/60">
            <input
              type="checkbox"
              checked={current.priceCalcPromoActive}
              onChange={(e) => field("priceCalcPromoActive", e.target.checked)}
            />
            Show banner on the Price Calculator
          </label>
          <Field label="Banner text">
            <input
              value={current.priceCalcPromoText}
              onChange={(e) => field("priceCalcPromoText", e.target.value)}
              placeholder="e.g. Limited-time: extra 2% off this month"
              className="admin-input"
            />
          </Field>
        </div>
      </div>

      <div className="border border-white/10 bg-[#0d1b2d] p-6">
        <p className="text-xs uppercase tracking-[0.25em] text-[#c09a60]">Analytics</p>
        <h2 className="mt-2 text-xl font-semibold">Google Analytics</h2>
        <div className="mt-5 space-y-2">
          <Field label="Measurement ID">
            <input
              value={current.googleAnalyticsId}
              onChange={(e) => field("googleAnalyticsId", e.target.value)}
              placeholder="e.g. G-XXXXXXXXXX"
              className="admin-input"
            />
          </Field>
          <p className="text-xs text-white/40">Tracks every page on the site. Leave blank to turn analytics off entirely.</p>
        </div>
      </div>

      <div className="border border-white/10 bg-[#0d1b2d] p-6">
        <p className="text-xs uppercase tracking-[0.25em] text-[#c09a60]">Analytics</p>
        <h2 className="mt-2 text-xl font-semibold">Google Search Console</h2>
        <p className="mt-2 text-xs leading-relaxed text-white/40">
          A separate Google tool from Analytics above — it reports how the site actually shows up
          in Google search (impressions, clicks, which searches find it) and lets Google know
          about the sitemap directly. In Google Search Console, add this site as a property,
          choose the "HTML tag" verification method, and it will show you a line like{" "}
          <code>&lt;meta name="google-site-verification" content="abc123..." /&gt;</code> — copy
          only the <code>abc123...</code> part into the field below, not the whole tag.
        </p>
        <div className="mt-5 space-y-2">
          <Field label="Verification code">
            <input
              value={current.searchConsoleVerification}
              onChange={(e) => field("searchConsoleVerification", e.target.value)}
              placeholder="e.g. abc123xyz..."
              className="admin-input"
            />
          </Field>
          <p className="text-xs text-white/40">
            Save, Publish, then go back to Search Console and click Verify. Leave blank if you
            haven't set this up yet.
          </p>
        </div>
      </div>

      <div className="border border-white/10 bg-[#0d1b2d] p-6">
        <p className="text-xs uppercase tracking-[0.25em] text-[#c09a60]">Site-wide banner</p>
        <h2 className="mt-2 text-xl font-semibold">Promo bar</h2>
        <p className="mt-2 text-xs leading-relaxed text-white/40">
          A thin banner at the top of every page except Urban Kaza's own page
          (since that's usually where its link sends people). "Ends in X days"
          is calculated automatically from the end date below — it's never
          typed in, so it can't go stale, and the bar disappears on its own
          once the date passes.
        </p>
        <div className="mt-5 space-y-4">
          <label className="flex items-center gap-2 text-sm text-white/60">
            <input
              type="checkbox"
              checked={current.promoBarActive}
              onChange={(e) => field("promoBarActive", e.target.checked)}
            />
            Show the promo bar
          </label>
          <Field label="Ends on">
            <input
              type="date"
              value={current.promoBarEndAt ? current.promoBarEndAt.slice(0, 10) : ""}
              onChange={(e) => field("promoBarEndAt", e.target.value)}
              className="admin-input"
            />
          </Field>
          <Field label="Message">
            <input
              value={current.promoBarText}
              onChange={(e) => field("promoBarText", e.target.value)}
              placeholder="e.g. Christmas and New Year Discount: Up to 15% off"
              className="admin-input"
            />
          </Field>
          <div className="grid grid-cols-2 gap-3">
            <Field label="Link text">
              <input
                value={current.promoBarLinkLabel}
                onChange={(e) => field("promoBarLinkLabel", e.target.value)}
                placeholder="e.g. Check Them Out"
                className="admin-input"
              />
            </Field>
            <Field label="Link URL">
              <input
                value={current.promoBarLinkUrl}
                onChange={(e) => field("promoBarLinkUrl", e.target.value)}
                placeholder="e.g. projects/urban-kaza.html"
                className="admin-input"
              />
            </Field>
          </div>
          <Field label="Background image (optional)">
            <ImageUrlField
              value={current.promoBarBackgroundImage}
              onChange={(url) => field("promoBarBackgroundImage", url)}
              placeholder="Image URL"
            />
          </Field>
          <p className="text-xs text-white/40">
            A seasonal banner (like a Christmas design) behind the bar's text. Leave blank for
            the plain navy bar. Pick something wide and short — it stretches to fill the thin
            strip at the top of every page.
          </p>
        </div>
      </div>

      <div>
        <button
          disabled={save.isPending}
          className="w-full border border-[#c09a60]/50 px-4 py-3 text-sm font-semibold text-[#c09a60] hover:bg-[#c09a60]/10 disabled:opacity-60"
        >
          {save.isPending ? "Saving..." : "Save media & promo settings"}
        </button>
        {saved && (
          <p className="mt-2 text-center text-xs text-emerald-300">
            Saved. Run Publish to push it live.
          </p>
        )}
      </div>
    </form>
  );
}

const projectStatuses: ProjectStatus[] = [
  "upcoming",
  "under_construction",
  "ongoing",
  "completed",
];

const emptyStatusDraft = {
  status: "upcoming" as ProjectStatus,
  completionPercent: 0,
  currentStage: "",
  nextMilestone: "",
};

// Only status/completionPercent/currentStage/nextMilestone actually reach
// the live site (construction.html's status cards, via fetchData.mjs).
// name/location/summary/heroImageUrl exist on the Project record but no
// page template reads them — a real new project always needs its own
// hand-built page anyway, so there's no "add project" form here; new
// projects are a code task, this panel only updates status on existing ones.
function ProjectsSection() {
  const queryClient = useQueryClient();
  const projects = useAuthedQuery(["admin-projects"], () => api.listProjects());
  const [projectId, setProjectId] = useState<number | null>(null);
  const activeProjectId = projectId ?? projects.data?.[0]?.id ?? null;
  const activeProject = projects.data?.find((p) => p.id === activeProjectId);

  const [draft, setDraft] = useState(emptyStatusDraft);
  const [loadedFor, setLoadedFor] = useState<number | null>(null);
  const [saved, setSaved] = useState(false);

  if (activeProject && loadedFor !== activeProject.id) {
    setLoadedFor(activeProject.id);
    setDraft({
      status: activeProject.status,
      completionPercent: activeProject.completionPercent ?? 0,
      currentStage: activeProject.currentStage ?? "",
      nextMilestone: activeProject.nextMilestone ?? "",
    });
  }

  const updateProject = useMutation({
    mutationFn: () => api.updateProject(activeProjectId!, draft),
    onSuccess: () => {
      setSaved(true);
      window.setTimeout(() => setSaved(false), 2500);
      queryClient.invalidateQueries({ queryKey: ["admin-projects"] });
      queryClient.invalidateQueries({ queryKey: ["projects"] });
    },
  });

  function submit(event: React.FormEvent) {
    event.preventDefault();
    if (!activeProjectId) return;
    updateProject.mutate();
  }

  return (
    <div className="max-w-xl">
      <div className="mb-5 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-xs uppercase tracking-[0.25em] text-white/40">Progress page</p>
          <h2 className="mt-2 text-3xl font-semibold">Construction Status</h2>
        </div>
        <select
          value={activeProjectId ?? ""}
          onChange={(e) => setProjectId(Number(e.target.value))}
          className="admin-input w-auto"
        >
          {projects.data?.map((project) => (
            <option key={project.id} value={project.id}>
              {project.name}
            </option>
          ))}
        </select>
      </div>

      <form onSubmit={submit} className="border border-white/10 bg-[#0d1b2d] p-6">
        <p className="text-xs text-white/40">
          Shows on the Progress page's status card for this project. Doesn't change the project's own page — that's edited in code.
        </p>
        <div className="mt-5 space-y-4">
          <Field label="Status">
            <select
              value={draft.status}
              onChange={(e) => setDraft((d) => ({ ...d, status: e.target.value as ProjectStatus }))}
              className="admin-input"
            >
              {projectStatuses.map((status) => (
                <option key={status} value={status}>
                  {status.replace(/_/g, " ")}
                </option>
              ))}
            </select>
          </Field>
          <Field label="Completion %">
            <input
              type="number"
              min={0}
              max={100}
              value={draft.completionPercent}
              onChange={(e) =>
                setDraft((d) => ({ ...d, completionPercent: Number(e.target.value) }))
              }
              placeholder="e.g. 65"
              className="admin-input"
            />
          </Field>
          <Field label="Current stage">
            <input
              value={draft.currentStage}
              onChange={(e) => setDraft((d) => ({ ...d, currentStage: e.target.value }))}
              placeholder="e.g. Foundation Complete"
              className="admin-input"
            />
          </Field>
          <Field label="Next milestone">
            <input
              value={draft.nextMilestone}
              onChange={(e) => setDraft((d) => ({ ...d, nextMilestone: e.target.value }))}
              placeholder="e.g. Block B — Oct 2026"
              className="admin-input"
            />
          </Field>
          <button
            type="submit"
            disabled={updateProject.isPending || !activeProjectId}
            className="w-full bg-[#c09a60] px-4 py-3 text-sm font-semibold text-[#07111f] hover:bg-[#d2b277] disabled:opacity-60"
          >
            {updateProject.isPending ? "Saving..." : "Save changes"}
          </button>
          {saved && <p className="text-center text-xs text-emerald-300">Saved. Run Publish to push it live.</p>}
        </div>
      </form>
    </div>
  );
}

const emptyPricingDraft = {
  unitType: "",
  price: "",
  unitsLeft: "",
  currency: "ETB",
  installmentPlan: [] as Record<string, unknown>[],
  discountRules: [] as Record<string, unknown>[],
};

// Exact unit/floor-band labels price-calculator.html matches against (see
// ukBand()/mergeLivePricing() in _build/data.mjs) — a dropdown instead of
// free text so a typo here can't silently fail to override the static
// sheet price. Only relevant for Urban Kaza; other projects' pricing rows
// aren't looked up by the calculator at all, so unitType there is free text.
const UK_BAND_OPTIONS = [
  "UK 1 4 – 15 Floor", "UK 2 4 – 15 Floor",
  "UK 3 4 – 6 Floor", "UK 3 7 – 10 Floor", "UK 3 11 – 15 Floor",
  "UK 4 4 – 6 Floor", "UK 4 7 – 10 Floor", "UK 4 11 – 15 Floor",
  "UK 5 4 – 6 Floor", "UK 5 7 – 10 Floor", "UK 5 11 – 15 Floor",
  "UK 6 4 – 6 Floor", "UK 6 7 – 10 Floor", "UK 6 11 – 15 Floor",
  "UK 7 7 – 10 Floor", "UK 7 11 – 15 Floor", // UK 7 4–6 Floor sold out, Dec 2026
];

function PricingSection() {
  const queryClient = useQueryClient();
  const allProjects = useAuthedQuery(["admin-projects"], () => api.listProjects());
  // Only Urban Kaza has a Price Calculator on the site — pricing entered for
  // any other project is never read, so it isn't offered as a choice here.
  const projects = { ...allProjects, data: allProjects.data?.filter((p) => p.slug === "urban-kaza") };
  const [projectId, setProjectId] = useState<number | null>(null);
  const activeProjectId = projectId ?? projects.data?.[0]?.id ?? null;
  const activeProject = projects.data?.find((p) => p.id === activeProjectId);
  const isUrbanKaza = activeProject?.slug === "urban-kaza";

  const plans = useAuthedQuery(
    ["admin-pricing", activeProjectId],
    () => api.listPricing(activeProjectId!),
    activeProjectId != null,
  );

  const [draft, setDraft] = useState(emptyPricingDraft);
  const [editingId, setEditingId] = useState<number | null>(null);

  function invalidate() {
    queryClient.invalidateQueries({ queryKey: ["admin-pricing", activeProjectId] });
    queryClient.invalidateQueries({ queryKey: ["pricing", activeProjectId] });
  }

  function toPayload() {
    return {
      unitType: draft.unitType,
      price: draft.price,
      unitsLeft: draft.unitsLeft.trim() === "" ? null : Number(draft.unitsLeft),
      currency: draft.currency,
      installmentPlan: draft.installmentPlan,
      discountRules: draft.discountRules,
    };
  }

  const createPlan = useMutation({
    mutationFn: () => api.createPricing({ ...toPayload(), projectId: activeProjectId! }),
    onSuccess: () => {
      setDraft(emptyPricingDraft);
      invalidate();
    },
  });

  const updatePlan = useMutation({
    mutationFn: (id: number) => api.updatePricing(id, toPayload()),
    onSuccess: () => {
      setDraft(emptyPricingDraft);
      setEditingId(null);
      invalidate();
    },
  });

  const deletePlan = useMutation({
    mutationFn: (id: number) => api.deletePricing(id),
    onSuccess: invalidate,
  });

  function startEdit(plan: PricingPlan) {
    setEditingId(plan.id);
    setDraft({
      unitType: plan.unitType,
      price: plan.price,
      unitsLeft: plan.unitsLeft == null ? "" : String(plan.unitsLeft),
      currency: plan.currency,
      installmentPlan: plan.installmentPlan,
      discountRules: plan.discountRules,
    });
  }

  function submit(event: React.FormEvent) {
    event.preventDefault();
    if (!activeProjectId || !draft.unitType.trim() || !draft.price.trim()) return;
    if (editingId) updatePlan.mutate(editingId);
    else createPlan.mutate();
  }

  return (
    <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_380px]">
      <section>
        <div className="mb-5 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs uppercase tracking-[0.25em] text-white/40">Payment plans</p>
            <h2 className="mt-2 text-3xl font-semibold">Pricing</h2>
          </div>
          <select
            value={activeProjectId ?? ""}
            onChange={(e) => setProjectId(Number(e.target.value))}
            className="admin-input w-auto"
          >
            {projects.data?.map((project) => (
              <option key={project.id} value={project.id}>
                {project.name}
              </option>
            ))}
          </select>
        </div>
        {isUrbanKaza && (
          <p className="mb-4 text-xs text-white/40">
            For Urban Kaza, "Unit" below must be one of the exact unit/floor labels the
            Price Calculator looks for (pick from the dropdown) — a price or units-left
            here overrides that unit's static sheet value; anything else here is ignored
            by the calculator.
          </p>
        )}
        <div className="space-y-3">
          {plans.data?.length === 0 && (
            <div className="border border-white/10 bg-[#0d1b2d] p-8 text-white/45">
              No pricing plans yet for this project.
            </div>
          )}
          {plans.data?.map((plan) => (
            <article key={plan.id} className="border border-white/10 bg-[#0d1b2d] p-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h3 className="text-lg font-semibold">{plan.unitType}</h3>
                  {plan.unitsLeft != null && (
                    <p className="text-xs text-white/45 mt-1">{plan.unitsLeft} units left</p>
                  )}
                </div>
                <span className="text-xl font-semibold text-[#c09a60]">
                  {plan.currency} {plan.price}
                </span>
              </div>
              <div className="mt-4 flex flex-wrap items-center gap-4 text-xs text-white/35">
                <button onClick={() => startEdit(plan)} className="text-white/60 hover:text-white">
                  Edit
                </button>
                <button
                  onClick={() => { if (window.confirm(`Delete pricing for "${plan.unitType}"? This can't be undone.`)) deletePlan.mutate(plan.id); }}
                  className="text-red-300/70 hover:text-red-300"
                >
                  Delete
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>

      <aside>
        <form onSubmit={submit} className="border border-white/10 bg-[#0d1b2d] p-6">
          <p className="text-xs uppercase tracking-[0.25em] text-[#c09a60]">
            {editingId ? "Edit plan" : "New plan"}
          </p>
          <h2 className="mt-2 text-xl font-semibold">{editingId ? "Edit pricing" : "Add pricing"}</h2>
          <div className="mt-5 space-y-4">
            <Field label="Unit / floor band">
              {isUrbanKaza ? (
                <select
                  required
                  value={draft.unitType}
                  onChange={(e) => setDraft((d) => ({ ...d, unitType: e.target.value }))}
                  className="admin-input"
                >
                  <option value="">Select unit / floor band</option>
                  {UK_BAND_OPTIONS.map((opt) => (
                    <option key={opt} value={opt}>{opt}</option>
                  ))}
                </select>
              ) : (
                <input
                  required
                  value={draft.unitType}
                  onChange={(e) => setDraft((d) => ({ ...d, unitType: e.target.value }))}
                  placeholder="e.g. 2BR Apartment"
                  className="admin-input"
                />
              )}
            </Field>
            <div className="grid grid-cols-2 gap-3">
              <Field label="Price">
                <input
                  required
                  value={draft.price}
                  onChange={(e) => setDraft((d) => ({ ...d, price: e.target.value }))}
                  placeholder="e.g. 4200000"
                  className="admin-input"
                />
              </Field>
              <Field label="Currency">
                <input
                  value={draft.currency}
                  onChange={(e) => setDraft((d) => ({ ...d, currency: e.target.value }))}
                  placeholder="e.g. ETB"
                  className="admin-input"
                />
              </Field>
            </div>
            <Field label="Units left">
              <input
                type="number"
                min={0}
                value={draft.unitsLeft}
                onChange={(e) => setDraft((d) => ({ ...d, unitsLeft: e.target.value }))}
                placeholder="optional"
                className="admin-input"
              />
            </Field>
            <button
              type="submit"
              disabled={createPlan.isPending || updatePlan.isPending}
              className="w-full bg-[#c09a60] px-4 py-3 text-sm font-semibold text-[#07111f] hover:bg-[#d2b277] disabled:opacity-60"
            >
              {editingId ? "Save changes" : "Add pricing plan"}
            </button>
            {editingId && (
              <button
                type="button"
                onClick={() => {
                  setEditingId(null);
                  setDraft(emptyPricingDraft);
                }}
                className="w-full border border-white/15 px-4 py-2 text-xs uppercase tracking-widest text-white/50 hover:text-white"
              >
                Cancel edit
              </button>
            )}
          </div>
        </form>
      </aside>
    </div>
  );
}

const emptyTeamDraft = {
  name: "",
  role: "",
  department: "",
  bio: "",
  photoUrl: "",
  sortOrder: 0,
};

function TeamSection() {
  const queryClient = useQueryClient();
  const team = useAuthedQuery(["admin-team"], api.listTeam);
  const [draft, setDraft] = useState(emptyTeamDraft);
  const [editingId, setEditingId] = useState<number | null>(null);

  function invalidate() {
    queryClient.invalidateQueries({ queryKey: ["admin-team"] });
    queryClient.invalidateQueries({ queryKey: ["team"] });
  }

  const createMember = useMutation({
    mutationFn: () => api.createTeamMember(draft),
    onSuccess: () => {
      setDraft(emptyTeamDraft);
      invalidate();
    },
  });

  const updateMember = useMutation({
    mutationFn: (id: number) => api.updateTeamMember(id, draft),
    onSuccess: () => {
      setDraft(emptyTeamDraft);
      setEditingId(null);
      invalidate();
    },
  });

  const deleteMember = useMutation({
    mutationFn: (id: number) => api.deleteTeamMember(id),
    onSuccess: invalidate,
  });

  function startEdit(member: TeamMember) {
    setEditingId(member.id);
    setDraft({
      name: member.name,
      role: member.role,
      department: member.department ?? "",
      bio: member.bio ?? "",
      photoUrl: member.photoUrl ?? "",
      sortOrder: member.sortOrder,
    });
  }

  function submit(event: React.FormEvent) {
    event.preventDefault();
    if (!draft.name.trim() || !draft.role.trim()) return;
    if (editingId) updateMember.mutate(editingId);
    else createMember.mutate();
  }

  return (
    <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_380px]">
      <section>
        <div className="mb-5">
          <p className="text-xs uppercase tracking-[0.25em] text-white/40">People</p>
          <h2 className="mt-2 text-3xl font-semibold">Team</h2>
        </div>
        <div className="space-y-3">
          {team.data?.length === 0 && (
            <div className="border border-white/10 bg-[#0d1b2d] p-8 text-white/45">
              No team members yet.
            </div>
          )}
          {team.data?.map((member) => (
            <article key={member.id} className="border border-white/10 bg-[#0d1b2d] p-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h3 className="text-lg font-semibold">{member.name}</h3>
                  <p className="text-xs text-white/45 mt-1">
                    {member.role}
                    {member.department ? ` · ${member.department}` : ""}
                  </p>
                </div>
              </div>
              <div className="mt-4 flex flex-wrap items-center gap-4 text-xs text-white/35">
                <button onClick={() => startEdit(member)} className="text-white/60 hover:text-white">
                  Edit
                </button>
                <button
                  onClick={() => { if (window.confirm(`Delete "${member.name}" from the team?`)) deleteMember.mutate(member.id); }}
                  className="text-red-300/70 hover:text-red-300"
                >
                  Delete
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>

      <aside>
        <form onSubmit={submit} className="border border-white/10 bg-[#0d1b2d] p-6">
          <p className="text-xs uppercase tracking-[0.25em] text-[#c09a60]">
            {editingId ? "Edit member" : "New member"}
          </p>
          <div className="mt-5 space-y-4">
            <Field label="Full name">
              <input
                required
                value={draft.name}
                onChange={(e) => setDraft((d) => ({ ...d, name: e.target.value }))}
                className="admin-input"
              />
            </Field>
            <Field label="Role / title">
              <input
                required
                value={draft.role}
                onChange={(e) => setDraft((d) => ({ ...d, role: e.target.value }))}
                className="admin-input"
              />
            </Field>
            <Field label="Department">
              <input
                value={draft.department}
                onChange={(e) => setDraft((d) => ({ ...d, department: e.target.value }))}
                className="admin-input"
              />
            </Field>
            <Field label="Short bio">
              <textarea
                value={draft.bio}
                onChange={(e) => setDraft((d) => ({ ...d, bio: e.target.value }))}
                rows={3}
                className="admin-input resize-none"
              />
            </Field>
            <Field label="Photo">
              <ImageUrlField
                value={draft.photoUrl}
                onChange={(url) => setDraft((d) => ({ ...d, photoUrl: url }))}
                placeholder="Photo URL"
              />
            </Field>
            <Field label="Sort order">
              <input
                type="number"
                value={draft.sortOrder}
                onChange={(e) => setDraft((d) => ({ ...d, sortOrder: Number(e.target.value) }))}
                placeholder="lower shows first"
                className="admin-input"
              />
            </Field>
            <button
              type="submit"
              disabled={createMember.isPending || updateMember.isPending}
              className="w-full bg-[#c09a60] px-4 py-3 text-sm font-semibold text-[#07111f] hover:bg-[#d2b277] disabled:opacity-60"
            >
              {editingId ? "Save changes" : "Add member"}
            </button>
            {editingId && (
              <button
                type="button"
                onClick={() => {
                  setEditingId(null);
                  setDraft(emptyTeamDraft);
                }}
                className="w-full border border-white/15 px-4 py-2 text-xs uppercase tracking-widest text-white/50 hover:text-white"
              >
                Cancel edit
              </button>
            )}
          </div>
        </form>
      </aside>
    </div>
  );
}

const emptyJobDraft = {
  title: "",
  department: "",
  location: "",
  employmentType: "",
  description: "",
  isOpen: true,
  sortOrder: 0,
};

function JobsSection() {
  const queryClient = useQueryClient();
  const jobsQuery = useAuthedQuery(["admin-jobs"], api.listJobsAdmin);
  const [draft, setDraft] = useState(emptyJobDraft);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [viewingApplicationsFor, setViewingApplicationsFor] = useState<number | null>(null);
  const applicationsQuery = useAuthedQuery(
    ["admin-job-applications", viewingApplicationsFor],
    () => api.listJobApplications(viewingApplicationsFor ?? undefined),
    viewingApplicationsFor !== null,
  );

  function invalidate() {
    queryClient.invalidateQueries({ queryKey: ["admin-jobs"] });
    queryClient.invalidateQueries({ queryKey: ["jobs"] });
  }

  const createJob = useMutation({
    mutationFn: () => api.createJob(draft),
    onSuccess: () => {
      setDraft(emptyJobDraft);
      invalidate();
    },
  });

  const updateJob = useMutation({
    mutationFn: (id: number) => api.updateJob(id, draft),
    onSuccess: () => {
      setDraft(emptyJobDraft);
      setEditingId(null);
      invalidate();
    },
  });

  const deleteJob = useMutation({
    mutationFn: (id: number) => api.deleteJob(id),
    onSuccess: invalidate,
  });

  const toggleOpen = useMutation({
    mutationFn: (job: Job) => api.updateJob(job.id, { isOpen: !job.isOpen }),
    onSuccess: invalidate,
  });

  function startEdit(job: Job) {
    setEditingId(job.id);
    setDraft({
      title: job.title,
      department: job.department ?? "",
      location: job.location ?? "",
      employmentType: job.employmentType ?? "",
      description: job.description,
      isOpen: job.isOpen,
      sortOrder: job.sortOrder,
    });
  }

  function submit(event: React.FormEvent) {
    event.preventDefault();
    if (!draft.title.trim() || !draft.description.replace(/<[^>]*>/g, "").trim()) return;
    if (editingId) updateJob.mutate(editingId);
    else createJob.mutate();
  }

  return (
    <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_380px]">
      <section>
        <div className="mb-5">
          <p className="text-xs uppercase tracking-[0.25em] text-white/40">Careers</p>
          <h2 className="mt-2 text-3xl font-semibold">Job Postings</h2>
        </div>
        <div className="space-y-3">
          {jobsQuery.data?.length === 0 && (
            <div className="border border-white/10 bg-[#0d1b2d] p-8 text-white/45">
              No job postings yet.
            </div>
          )}
          {jobsQuery.data?.map((job) => (
            <article key={job.id} className="border border-white/10 bg-[#0d1b2d] p-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h3 className="text-lg font-semibold">{job.title}</h3>
                  <p className="text-xs text-white/45 mt-1">
                    {[job.department, job.location, job.employmentType].filter(Boolean).join(" · ")}
                  </p>
                </div>
                <span
                  className={`text-xs uppercase tracking-widest px-2 py-1 border ${
                    job.isOpen ? "border-[#c09a60]/50 text-[#c09a60]" : "border-white/15 text-white/35"
                  }`}
                >
                  {job.isOpen ? "Open" : "Closed"}
                </span>
              </div>
              <div className="mt-4 flex flex-wrap items-center gap-4 text-xs text-white/35">
                <button onClick={() => startEdit(job)} className="text-white/60 hover:text-white">
                  Edit
                </button>
                <button onClick={() => toggleOpen.mutate(job)} className="text-white/60 hover:text-white">
                  {job.isOpen ? "Mark closed" : "Reopen"}
                </button>
                <button
                  onClick={() => setViewingApplicationsFor(job.id)}
                  className="text-white/60 hover:text-white"
                >
                  View applications
                </button>
                <button
                  onClick={() => { if (window.confirm(`Delete the "${job.title}" job posting? This can't be undone.`)) deleteJob.mutate(job.id); }}
                  className="text-red-300/70 hover:text-red-300"
                >
                  Delete
                </button>
              </div>
              {viewingApplicationsFor === job.id && (
                <div className="mt-4 border-t border-white/10 pt-4 space-y-3">
                  {applicationsQuery.data?.length === 0 && (
                    <p className="text-xs text-white/35">No applications yet for this role.</p>
                  )}
                  {applicationsQuery.data?.map((app) => (
                    <div key={app.id} className="text-xs text-white/60">
                      <p className="font-semibold text-white/80">{app.fullName}</p>
                      <p>{app.email}{app.phone ? ` · ${app.phone}` : ""}</p>
                      {app.coverNote && <p className="mt-1 text-white/45">{app.coverNote}</p>}
                      <a
                        href={app.cvUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="mt-1 inline-block text-[#c09a60] hover:underline"
                      >
                        Download CV
                      </a>
                    </div>
                  ))}
                  <button
                    onClick={() => setViewingApplicationsFor(null)}
                    className="text-xs text-white/35 hover:text-white/60"
                  >
                    Close
                  </button>
                </div>
              )}
            </article>
          ))}
        </div>
      </section>

      <aside>
        <form onSubmit={submit} className="border border-white/10 bg-[#0d1b2d] p-6">
          <p className="text-xs uppercase tracking-[0.25em] text-[#c09a60]">
            {editingId ? "Edit job" : "New job"}
          </p>
          <div className="mt-5 space-y-4">
            <Field label="Job title">
              <input
                required
                value={draft.title}
                onChange={(e) => setDraft((d) => ({ ...d, title: e.target.value }))}
                className="admin-input"
              />
            </Field>
            <Field label="Department">
              <input
                value={draft.department}
                onChange={(e) => setDraft((d) => ({ ...d, department: e.target.value }))}
                className="admin-input"
              />
            </Field>
            <Field label="Location">
              <input
                value={draft.location}
                onChange={(e) => setDraft((d) => ({ ...d, location: e.target.value }))}
                className="admin-input"
              />
            </Field>
            <Field label="Employment type">
              <input
                value={draft.employmentType}
                onChange={(e) => setDraft((d) => ({ ...d, employmentType: e.target.value }))}
                placeholder="e.g. Full-time"
                className="admin-input"
              />
            </Field>
            <Field label="Job description">
              <RichTextEditor
                value={draft.description}
                onChange={(html) => setDraft((d) => ({ ...d, description: html }))}
              />
            </Field>
            <label className="flex items-center gap-2 text-sm text-white/60">
              <input
                type="checkbox"
                checked={draft.isOpen}
                onChange={(e) => setDraft((d) => ({ ...d, isOpen: e.target.checked }))}
              />
              Open for applications
            </label>
            <Field label="Sort order">
              <input
                type="number"
                value={draft.sortOrder}
                onChange={(e) => setDraft((d) => ({ ...d, sortOrder: Number(e.target.value) }))}
                placeholder="lower shows first"
                className="admin-input"
              />
            </Field>
            <button
              type="submit"
              disabled={createJob.isPending || updateJob.isPending}
              className="w-full bg-[#c09a60] px-4 py-3 text-sm font-semibold text-[#07111f] hover:bg-[#d2b277] disabled:opacity-60"
            >
              {editingId ? "Save changes" : "Add job"}
            </button>
            {editingId && (
              <button
                type="button"
                onClick={() => {
                  setEditingId(null);
                  setDraft(emptyJobDraft);
                }}
                className="w-full border border-white/15 px-4 py-2 text-xs uppercase tracking-widest text-white/50 hover:text-white"
              >
                Cancel edit
              </button>
            )}
          </div>
        </form>
      </aside>
    </div>
  );
}

const emptyTestimonialDraft = {
  authorName: "",
  location: "",
  quote: "",
  photoUrl: "",
  sortOrder: 0,
};

function TestimonialsSection() {
  const queryClient = useQueryClient();
  const testimonials = useAuthedQuery(["admin-testimonials"], api.listTestimonials);
  const [draft, setDraft] = useState(emptyTestimonialDraft);
  const [editingId, setEditingId] = useState<number | null>(null);

  function invalidate() {
    queryClient.invalidateQueries({ queryKey: ["admin-testimonials"] });
    queryClient.invalidateQueries({ queryKey: ["testimonials"] });
  }

  const createTestimonial = useMutation({
    mutationFn: () => api.createTestimonial(draft),
    onSuccess: () => {
      setDraft(emptyTestimonialDraft);
      invalidate();
    },
  });

  const updateTestimonial = useMutation({
    mutationFn: (id: number) => api.updateTestimonial(id, draft),
    onSuccess: () => {
      setDraft(emptyTestimonialDraft);
      setEditingId(null);
      invalidate();
    },
  });

  const deleteTestimonial = useMutation({
    mutationFn: (id: number) => api.deleteTestimonial(id),
    onSuccess: invalidate,
  });

  function startEdit(testimonial: Testimonial) {
    setEditingId(testimonial.id);
    setDraft({
      authorName: testimonial.authorName,
      location: testimonial.location ?? "",
      quote: testimonial.quote,
      photoUrl: testimonial.photoUrl ?? "",
      sortOrder: testimonial.sortOrder,
    });
  }

  function submit(event: React.FormEvent) {
    event.preventDefault();
    if (!draft.authorName.trim() || !draft.quote.trim()) return;
    if (editingId) updateTestimonial.mutate(editingId);
    else createTestimonial.mutate();
  }

  return (
    <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_380px]">
      <section>
        <div className="mb-5">
          <p className="text-xs uppercase tracking-[0.25em] text-white/40">Social proof</p>
          <h2 className="mt-2 text-3xl font-semibold">Testimonials</h2>
          <p className="mt-1 text-sm text-white/45">Shown in "What Our Residents Say" on the home page.</p>
        </div>
        <div className="space-y-3">
          {testimonials.data?.length === 0 && (
            <div className="border border-white/10 bg-[#0d1b2d] p-8 text-white/45">
              No testimonials yet.
            </div>
          )}
          {testimonials.data?.map((testimonial) => (
            <article key={testimonial.id} className="border border-white/10 bg-[#0d1b2d] p-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h3 className="text-lg font-semibold">{testimonial.authorName}</h3>
                  {testimonial.location && (
                    <p className="text-xs text-white/45 mt-1">{testimonial.location}</p>
                  )}
                </div>
              </div>
              <p className="mt-3 text-sm text-white/70">&ldquo;{testimonial.quote}&rdquo;</p>
              <div className="mt-4 flex flex-wrap items-center gap-4 text-xs text-white/35">
                <button onClick={() => startEdit(testimonial)} className="text-white/60 hover:text-white">
                  Edit
                </button>
                <button
                  onClick={() => { if (window.confirm(`Delete the testimonial from "${testimonial.authorName}"?`)) deleteTestimonial.mutate(testimonial.id); }}
                  className="text-red-300/70 hover:text-red-300"
                >
                  Delete
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>

      <aside>
        <form onSubmit={submit} className="border border-white/10 bg-[#0d1b2d] p-6">
          <p className="text-xs uppercase tracking-[0.25em] text-[#c09a60]">
            {editingId ? "Edit testimonial" : "New testimonial"}
          </p>
          <div className="mt-5 space-y-4">
            <Field label="Author name">
              <input
                required
                value={draft.authorName}
                onChange={(e) => setDraft((d) => ({ ...d, authorName: e.target.value }))}
                className="admin-input"
              />
            </Field>
            <Field label="Location">
              <input
                value={draft.location}
                onChange={(e) => setDraft((d) => ({ ...d, location: e.target.value }))}
                placeholder="e.g. Addis Ababa, or London, UK"
                className="admin-input"
              />
            </Field>
            <Field label="Quote">
              <textarea
                required
                value={draft.quote}
                onChange={(e) => setDraft((d) => ({ ...d, quote: e.target.value }))}
                rows={4}
                className="admin-input resize-none"
              />
            </Field>
            <Field label="Photo">
              <ImageUrlField
                value={draft.photoUrl}
                onChange={(url) => setDraft((d) => ({ ...d, photoUrl: url }))}
                placeholder="Photo URL"
              />
            </Field>
            <Field label="Sort order">
              <input
                type="number"
                value={draft.sortOrder}
                onChange={(e) => setDraft((d) => ({ ...d, sortOrder: Number(e.target.value) }))}
                placeholder="lower shows first"
                className="admin-input"
              />
            </Field>
            <button
              type="submit"
              disabled={createTestimonial.isPending || updateTestimonial.isPending}
              className="w-full bg-[#c09a60] px-4 py-3 text-sm font-semibold text-[#07111f] hover:bg-[#d2b277] disabled:opacity-60"
            >
              {editingId ? "Save changes" : "Add testimonial"}
            </button>
            {editingId && (
              <button
                type="button"
                onClick={() => {
                  setEditingId(null);
                  setDraft(emptyTestimonialDraft);
                }}
                className="w-full border border-white/15 px-4 py-2 text-xs uppercase tracking-widest text-white/50 hover:text-white"
              >
                Cancel edit
              </button>
            )}
          </div>
        </form>
      </aside>
    </div>
  );
}

// Fixed, curated list (unlike Tags, which is free-text) — drives
// news.html's filter chips. Add new ones here as the blog grows.
const BLOG_CATEGORIES = ["Buying Guides", "Market Insights", "Investment", "Company News"];

const emptyBlogDraft = {
  slug: "",
  title: "",
  excerpt: "",
  content: "",
  coverImageUrl: "",
  author: "",
  tags: "",
  category: "",
  published: false,
};

function BlogSection() {
  const queryClient = useQueryClient();
  const posts = useAuthedQuery(["admin-blog"], api.listBlogPostsAdmin);
  const [draft, setDraft] = useState(emptyBlogDraft);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [showPreview, setShowPreview] = useState(false);

  function invalidate() {
    queryClient.invalidateQueries({ queryKey: ["admin-blog"] });
    queryClient.invalidateQueries({ queryKey: ["blog"] });
  }

  const createPost = useMutation({
    mutationFn: () => api.createBlogPost(draft),
    onSuccess: () => {
      setDraft(emptyBlogDraft);
      invalidate();
    },
  });

  const updatePost = useMutation({
    mutationFn: (id: number) => api.updateBlogPost(id, draft),
    onSuccess: () => {
      setDraft(emptyBlogDraft);
      setEditingId(null);
      invalidate();
    },
  });

  const deletePost = useMutation({
    mutationFn: (id: number) => api.deleteBlogPost(id),
    onSuccess: invalidate,
  });

  function startEdit(post: BlogPost) {
    setEditingId(post.id);
    setDraft({
      slug: post.slug,
      title: post.title,
      excerpt: post.excerpt ?? "",
      content: post.content,
      coverImageUrl: post.coverImageUrl ?? "",
      author: post.author ?? "",
      tags: post.tags ?? "",
      category: post.category ?? "",
      published: post.published,
    });
  }

  function submit(event: React.FormEvent) {
    event.preventDefault();
    if (!draft.slug.trim() || !draft.title.trim() || !draft.content.replace(/<[^>]*>/g, "").trim()) return;
    if (editingId) updatePost.mutate(editingId);
    else createPost.mutate();
  }

  return (
    <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_380px]">
      <section>
        <div className="mb-5">
          <p className="text-xs uppercase tracking-[0.25em] text-white/40">Content</p>
          <h2 className="mt-2 text-3xl font-semibold">Blog posts</h2>
        </div>
        <div className="space-y-3">
          {posts.data?.length === 0 && (
            <div className="border border-white/10 bg-[#0d1b2d] p-8 text-white/45">
              No blog posts yet.
            </div>
          )}
          {posts.data?.map((post) => (
            <article key={post.id} className="border border-white/10 bg-[#0d1b2d] p-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h3 className="text-lg font-semibold">{post.title}</h3>
                <span
                  className={`text-xs px-2.5 py-1 rounded-full border ${
                    post.published
                      ? "border-emerald-700/40 text-emerald-400"
                      : "border-white/15 text-white/40"
                  }`}
                >
                  {post.published ? "Published" : "Draft"}
                </span>
              </div>
              <div className="mt-4 flex flex-wrap items-center gap-4 text-xs text-white/35">
                <button onClick={() => startEdit(post)} className="text-white/60 hover:text-white">
                  Edit
                </button>
                <button
                  onClick={() => { if (window.confirm(`Delete the blog post "${post.title}"? This can't be undone.`)) deletePost.mutate(post.id); }}
                  className="text-red-300/70 hover:text-red-300"
                >
                  Delete
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>

      <aside>
        <form onSubmit={submit} className="border border-white/10 bg-[#0d1b2d] p-6">
          <p className="text-xs uppercase tracking-[0.25em] text-[#c09a60]">
            {editingId ? "Edit post" : "New post"}
          </p>
          <div className="mt-5 space-y-4">
            <Field label="Title">
              <input
                required
                value={draft.title}
                onChange={(e) => setDraft((d) => ({ ...d, title: e.target.value }))}
                className="admin-input"
              />
            </Field>
            <Field label="URL slug">
              <input
                required
                value={draft.slug}
                onChange={(e) => setDraft((d) => ({ ...d, slug: e.target.value }))}
                className="admin-input"
              />
            </Field>
            <Field label="Excerpt">
              <textarea
                value={draft.excerpt}
                onChange={(e) => setDraft((d) => ({ ...d, excerpt: e.target.value }))}
                rows={2}
                className="admin-input resize-none"
              />
            </Field>
            <Field label="Full content">
              <RichTextEditor
                value={draft.content}
                onChange={(html) => setDraft((d) => ({ ...d, content: html }))}
              />
            </Field>
            <Field label="Cover image">
              <ImageUrlField
                value={draft.coverImageUrl}
                onChange={(url) => setDraft((d) => ({ ...d, coverImageUrl: url }))}
                placeholder="Cover image URL"
              />
            </Field>
            <Field label="Author">
              <input
                value={draft.author}
                onChange={(e) => setDraft((d) => ({ ...d, author: e.target.value }))}
                className="admin-input"
              />
            </Field>
            <Field label="Category">
              <select
                value={draft.category}
                onChange={(e) => setDraft((d) => ({ ...d, category: e.target.value }))}
                className="admin-input"
              >
                <option value="">No category</option>
                {BLOG_CATEGORIES.map((c) => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </Field>
            <Field label="Tags">
              <input
                value={draft.tags}
                onChange={(e) => setDraft((d) => ({ ...d, tags: e.target.value }))}
                placeholder="comma-separated, e.g. Ayat, Investment"
                className="admin-input"
              />
            </Field>
            <label className="flex items-center gap-2 text-sm text-white/60">
              <input
                type="checkbox"
                checked={draft.published}
                onChange={(e) => setDraft((d) => ({ ...d, published: e.target.checked }))}
              />
              Published (unchecked = draft, not shown on the site)
            </label>
            <button
              type="button"
              onClick={() => setShowPreview(true)}
              className="w-full border border-[#c09a60]/50 px-4 py-3 text-sm font-semibold text-[#c09a60] hover:bg-[#c09a60]/10"
            >
              Preview
            </button>
            <button
              type="submit"
              disabled={createPost.isPending || updatePost.isPending}
              className="w-full bg-[#c09a60] px-4 py-3 text-sm font-semibold text-[#07111f] hover:bg-[#d2b277] disabled:opacity-60"
            >
              {editingId ? "Save changes" : "Add post"}
            </button>
            {editingId && (
              <button
                type="button"
                onClick={() => {
                  setEditingId(null);
                  setDraft(emptyBlogDraft);
                }}
                className="w-full border border-white/15 px-4 py-2 text-xs uppercase tracking-widest text-white/50 hover:text-white"
              >
                Cancel edit
              </button>
            )}
          </div>
        </form>
      </aside>

      {showPreview && (
        <div
          className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-black/70 p-6"
          onClick={() => setShowPreview(false)}
        >
          <div
            className="my-8 w-full max-w-2xl bg-[#0d1b2d] border border-white/10 p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-6 flex items-center justify-between">
              <p className="text-xs uppercase tracking-[0.25em] text-[#c09a60]">Preview — not live</p>
              <button onClick={() => setShowPreview(false)} className="text-white/50 hover:text-white">
                Close
              </button>
            </div>
            {draft.coverImageUrl && (
              <img src={draft.coverImageUrl} alt="" className="mb-6 w-full h-auto" />
            )}
            <h1 className="text-3xl font-semibold text-white">{draft.title || "Untitled post"}</h1>
            {draft.excerpt && <p className="mt-3 text-white/60">{draft.excerpt}</p>}
            <div className="prose-edit mt-8 text-[15px]" dangerouslySetInnerHTML={{ __html: draft.content }} />
          </div>
        </div>
      )}
    </div>
  );
}

const emptyMarketingDraft = { title: "", body: "", mediaUrl: "", campaignTag: "" };

function MarketingSection() {
  const queryClient = useQueryClient();
  const posts = useAuthedQuery(["admin-marketing"], api.listMarketing);
  const [draft, setDraft] = useState(emptyMarketingDraft);

  function invalidate() {
    queryClient.invalidateQueries({ queryKey: ["admin-marketing"] });
    queryClient.invalidateQueries({ queryKey: ["marketing"] });
  }

  const createPost = useMutation({
    mutationFn: (input: Omit<MarketingPost, "id" | "createdAt" | "publishedAt">) =>
      api.createMarketingPost(input),
    onSuccess: () => {
      setDraft(emptyMarketingDraft);
      invalidate();
    },
  });

  const deletePost = useMutation({
    mutationFn: (id: number) => api.deleteMarketingPost(id),
    onSuccess: invalidate,
  });

  function submit(event: React.FormEvent) {
    event.preventDefault();
    if (!draft.title.trim()) return;
    createPost.mutate(draft);
  }

  return (
    <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_380px]">
      <section>
        <div className="mb-5">
          <p className="text-xs uppercase tracking-[0.25em] text-white/40">Campaigns</p>
          <h2 className="mt-2 text-3xl font-semibold">Marketing feed</h2>
        </div>
        <div className="space-y-3">
          {posts.data?.length === 0 && (
            <div className="border border-white/10 bg-[#0d1b2d] p-8 text-white/45">
              No campaign posts yet.
            </div>
          )}
          {posts.data?.map((post) => (
            <article key={post.id} className="border border-white/10 bg-[#0d1b2d] p-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h3 className="text-lg font-semibold">{post.title}</h3>
                {post.campaignTag && (
                  <span className="text-xs px-2.5 py-1 rounded-full border border-[#907B46]/40 text-[#907B46]">
                    {post.campaignTag}
                  </span>
                )}
              </div>
              {post.mediaUrl && isVideoUrl(post.mediaUrl) && (
                <div className="mt-4 max-w-sm">
                  <VideoEmbed url={post.mediaUrl} title={post.title} />
                </div>
              )}
              <button
                onClick={() => { if (window.confirm(`Delete the post "${post.title}"? This can't be undone.`)) deletePost.mutate(post.id); }}
                className="mt-4 text-xs text-red-300/70 hover:text-red-300"
              >
                Delete
              </button>
            </article>
          ))}
        </div>
      </section>

      <aside>
        <form onSubmit={submit} className="border border-white/10 bg-[#0d1b2d] p-6">
          <p className="text-xs uppercase tracking-[0.25em] text-[#c09a60]">New post</p>
          <div className="mt-5 space-y-4">
            <Field label="Title">
              <input
                required
                value={draft.title}
                onChange={(e) => setDraft((d) => ({ ...d, title: e.target.value }))}
                className="admin-input"
              />
            </Field>
            <Field label="Body">
              <textarea
                value={draft.body}
                onChange={(e) => setDraft((d) => ({ ...d, body: e.target.value }))}
                rows={4}
                className="admin-input resize-none"
              />
            </Field>
            <Field label="Media">
              <ImageUrlField
                value={draft.mediaUrl}
                onChange={(url) => setDraft((d) => ({ ...d, mediaUrl: url }))}
                placeholder="Image or video URL"
              />
            </Field>
            {draft.mediaUrl && isVideoUrl(draft.mediaUrl) && (
              <div className="border border-white/10 p-1">
                <VideoEmbed url={draft.mediaUrl} title="Preview" />
              </div>
            )}
            <Field label="Campaign tag">
              <input
                value={draft.campaignTag}
                onChange={(e) => setDraft((d) => ({ ...d, campaignTag: e.target.value }))}
                className="admin-input"
              />
            </Field>
            <button
              type="submit"
              disabled={createPost.isPending}
              className="w-full bg-[#c09a60] px-4 py-3 text-sm font-semibold text-[#07111f] hover:bg-[#d2b277] disabled:opacity-60"
            >
              Publish post
            </button>
          </div>
        </form>
      </aside>
    </div>
  );
}

const emptySisterDraft = { name: "", summary: "", logoUrl: "", websiteUrl: "", sortOrder: 0 };

function SisterCompaniesSection() {
  const queryClient = useQueryClient();
  const companies = useAuthedQuery(["admin-sister-companies"], api.listSisterCompanies);
  const [draft, setDraft] = useState(emptySisterDraft);
  const [editingId, setEditingId] = useState<number | null>(null);

  function invalidate() {
    queryClient.invalidateQueries({ queryKey: ["admin-sister-companies"] });
    queryClient.invalidateQueries({ queryKey: ["sister-companies"] });
  }

  const createCompany = useMutation({
    mutationFn: () => api.createSisterCompany(draft),
    onSuccess: () => {
      setDraft(emptySisterDraft);
      invalidate();
    },
  });

  const updateCompany = useMutation({
    mutationFn: (id: number) => api.updateSisterCompany(id, draft),
    onSuccess: () => {
      setDraft(emptySisterDraft);
      setEditingId(null);
      invalidate();
    },
  });

  const deleteCompany = useMutation({
    mutationFn: (id: number) => api.deleteSisterCompany(id),
    onSuccess: invalidate,
  });

  function startEdit(company: SisterCompany) {
    setEditingId(company.id);
    setDraft({
      name: company.name,
      summary: company.summary ?? "",
      logoUrl: company.logoUrl ?? "",
      websiteUrl: company.websiteUrl ?? "",
      sortOrder: company.sortOrder,
    });
  }

  function submit(event: React.FormEvent) {
    event.preventDefault();
    if (!draft.name.trim()) return;
    if (editingId) updateCompany.mutate(editingId);
    else createCompany.mutate();
  }

  return (
    <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_380px]">
      <section>
        <div className="mb-5">
          <p className="text-xs uppercase tracking-[0.25em] text-white/40">Partners</p>
          <h2 className="mt-2 text-3xl font-semibold">Sister Companies</h2>
        </div>
        <div className="space-y-3">
          {companies.data?.length === 0 && (
            <div className="border border-white/10 bg-[#0d1b2d] p-8 text-white/45">
              No sister companies yet.
            </div>
          )}
          {companies.data?.map((company) => (
            <article key={company.id} className="border border-white/10 bg-[#0d1b2d] p-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h3 className="text-lg font-semibold">{company.name}</h3>
                {company.websiteUrl && (
                  <a
                    href={company.websiteUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="text-xs text-[#c09a60] hover:text-[#d2b277]"
                  >
                    Visit site ↗
                  </a>
                )}
              </div>
              {company.summary && (
                <p className="mt-2 text-sm text-white/55">{company.summary}</p>
              )}
              <div className="mt-4 flex flex-wrap items-center gap-4 text-xs text-white/35">
                <button onClick={() => startEdit(company)} className="text-white/60 hover:text-white">
                  Edit
                </button>
                <button
                  onClick={() => { if (window.confirm(`Delete "${company.name}"? This can't be undone.`)) deleteCompany.mutate(company.id); }}
                  className="text-red-300/70 hover:text-red-300"
                >
                  Delete
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>

      <aside>
        <form onSubmit={submit} className="border border-white/10 bg-[#0d1b2d] p-6">
          <p className="text-xs uppercase tracking-[0.25em] text-[#c09a60]">
            {editingId ? "Edit company" : "New company"}
          </p>
          <div className="mt-5 space-y-4">
            <input
              required
              value={draft.name}
              onChange={(e) => setDraft((d) => ({ ...d, name: e.target.value }))}
              placeholder="Company name"
              className="admin-input"
            />
            <textarea
              value={draft.summary}
              onChange={(e) => setDraft((d) => ({ ...d, summary: e.target.value }))}
              placeholder="Short description"
              rows={3}
              className="admin-input resize-none"
            />
            <ImageUrlField
              value={draft.logoUrl}
              onChange={(url) => setDraft((d) => ({ ...d, logoUrl: url }))}
              placeholder="Logo URL"
            />
            <input
              value={draft.websiteUrl}
              onChange={(e) => setDraft((d) => ({ ...d, websiteUrl: e.target.value }))}
              placeholder="Website URL"
              className="admin-input"
            />
            <input
              type="number"
              value={draft.sortOrder}
              onChange={(e) => setDraft((d) => ({ ...d, sortOrder: Number(e.target.value) }))}
              placeholder="Sort order"
              className="admin-input"
            />
            <button
              type="submit"
              disabled={createCompany.isPending || updateCompany.isPending}
              className="w-full bg-[#c09a60] px-4 py-3 text-sm font-semibold text-[#07111f] hover:bg-[#d2b277] disabled:opacity-60"
            >
              {editingId ? "Save changes" : "Add company"}
            </button>
            {editingId && (
              <button
                type="button"
                onClick={() => {
                  setEditingId(null);
                  setDraft(emptySisterDraft);
                }}
                className="w-full border border-white/15 px-4 py-2 text-xs uppercase tracking-widest text-white/50 hover:text-white"
              >
                Cancel edit
              </button>
            )}
          </div>
        </form>
      </aside>
    </div>
  );
}

function LeadsSection() {
  const leads = useAuthedQuery(["admin-leads"], api.listLeads);

  function exportCsv() {
    if (!leads.data?.length) return;
    const header = ["Name", "Email", "Phone", "Country", "Interested in", "Source", "Campaign", "Date"];
    const rows = leads.data.map((l) => [
      l.fullName,
      l.email,
      l.phone ?? "",
      l.country ?? "",
      l.interestedIn ?? "",
      l.source ?? "",
      [l.utmSource, l.utmMedium, l.utmCampaign].filter(Boolean).join(" / "),
      new Date(l.createdAt).toISOString(),
    ]);
    const csv = [header, ...rows]
      .map((row) => row.map((cell) => `"${String(cell).replace(/"/g, '""')}"`).join(","))
      .join("\n");
    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "hillbottom-leads.csv";
    a.click();
    URL.revokeObjectURL(url);
  }

  return (
    <div>
      <div className="mb-5 flex items-end justify-between">
        <div>
          <p className="text-xs uppercase tracking-[0.25em] text-white/40">Contact &amp; interest</p>
          <h2 className="mt-2 text-3xl font-semibold">Leads</h2>
        </div>
        <button
          onClick={exportCsv}
          className="border border-white/15 px-4 py-2 text-xs uppercase tracking-widest text-white/60 hover:text-white hover:border-white/35"
        >
          Export CSV
        </button>
      </div>
      <div className="overflow-x-auto border border-white/10 bg-[#0d1b2d]">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-white/10 text-left text-xs uppercase tracking-wider text-white/40">
              <th className="p-4">Name</th>
              <th className="p-4">Email</th>
              <th className="p-4">Phone</th>
              <th className="p-4">Interested in</th>
              <th className="p-4">Source</th>
              <th className="p-4">Campaign</th>
              <th className="p-4">CRM</th>
              <th className="p-4">Date</th>
            </tr>
          </thead>
          <tbody>
            {leads.data?.length === 0 && (
              <tr>
                <td colSpan={8} className="p-8 text-center text-white/40">
                  No leads captured yet.
                </td>
              </tr>
            )}
            {leads.data?.map((lead) => (
              <tr key={lead.id} className="border-b border-white/5 text-white/70">
                <td className="p-4">{lead.fullName}</td>
                <td className="p-4">{lead.email}</td>
                <td className="p-4">{lead.phone ?? "—"}</td>
                <td className="p-4">{lead.interestedIn ?? "—"}</td>
                <td className="p-4">{lead.source ?? "—"}</td>
                <td className="p-4">
                  {[lead.utmSource, lead.utmMedium, lead.utmCampaign].filter(Boolean).join(" / ") || "—"}
                </td>
                <td className="p-4">
                  {lead.odooLeadId ? (
                    <span className="text-emerald-400">#{lead.odooLeadId}</span>
                  ) : (
                    <span className="text-white/30">—</span>
                  )}
                </td>
                <td className="p-4">{new Date(lead.createdAt).toLocaleDateString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function PublishSection() {
  const [result, setResult] = useState<{ published: boolean; reason?: string; log?: string[]; error?: string } | null>(null);

  const publish = useMutation({
    mutationFn: () => api.publish(),
    onSuccess: setResult,
    onError: (err: Error) => setResult({ published: false, error: err.message }),
  });

  return (
    <div className="max-w-2xl">
      <p className="text-xs uppercase tracking-[0.25em] text-white/40">Go live</p>
      <h2 className="mt-2 text-3xl font-semibold">Publish</h2>
      <p className="mt-3 text-sm leading-relaxed text-white/50">
        The public site is static HTML — nothing you save above is live until
        you publish. This pulls everything from the database, regenerates the
        site, and pushes it. Vercel picks up the push and redeploys.
      </p>
      <button
        onClick={() => publish.mutate()}
        disabled={publish.isPending}
        className="mt-6 w-full bg-[#c09a60] px-4 py-4 text-sm font-semibold text-[#07111f] hover:bg-[#d2b277] disabled:opacity-60"
      >
        {publish.isPending ? "Publishing — this can take a minute..." : "Publish now"}
      </button>

      {result && (
        <div className="mt-6 border border-white/10 bg-[#0d1b2d] p-5">
          {result.error ? (
            <p className="text-sm text-red-300">Publish failed: {result.error}</p>
          ) : result.published ? (
            <p className="text-sm text-emerald-300">Published. The site is redeploying now.</p>
          ) : (
            <p className="text-sm text-white/50">
              Nothing to publish — {result.reason ?? "no changes since the last publish"}.
            </p>
          )}
          {result.log && (
            <pre className="mt-4 max-h-64 overflow-auto whitespace-pre-wrap text-xs text-white/35">
              {result.log.join("\n\n")}
            </pre>
          )}
        </div>
      )}
    </div>
  );
}

export default function Admin() {
  const [authenticated, setAuthenticated] = useState(() => !!getAdminToken());
  const [section, setSection] = useState<SectionId>("dashboard");

  if (!authenticated) {
    return <LoginForm onSuccess={() => setAuthenticated(true)} />;
  }

  function signOut() {
    clearAdminToken();
    setAuthenticated(false);
  }

  return (
    <main className="min-h-screen bg-[#07111f] text-white">
      <header className="border-b border-white/10 bg-[#0b1629]">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-[#c09a60]">Hill Bottom</p>
            <h1 className="mt-1 text-2xl font-semibold">Content Admin</h1>
          </div>
          <div className="flex items-center gap-5 text-sm">
            <button onClick={signOut} className="text-white/45 hover:text-white">
              Sign out
            </button>
            <a href="/" target="_blank" rel="noreferrer" className="text-white/60 hover:text-white">
              View website →
            </a>
          </div>
        </div>
      </header>

      <div className="mx-auto flex max-w-7xl gap-8 px-6 py-10">
        <nav className="w-52 flex-shrink-0 space-y-1">
          {sections.map((s) => (
            <button
              key={s.id}
              onClick={() => setSection(s.id)}
              className={`block w-full px-4 py-3 text-left text-sm transition-colors ${
                section === s.id
                  ? "bg-[#c09a60]/15 text-[#c09a60]"
                  : "text-white/50 hover:bg-white/5 hover:text-white"
              }`}
            >
              {s.label}
            </button>
          ))}
        </nav>
        <div className="min-w-0 flex-1">
          {section === "dashboard" && <DashboardSection />}
          {section === "projects" && <ProjectsSection />}
          {section === "progress" && <ProgressSection />}
          {section === "pricing" && <PricingSection />}
          {section === "team" && <TeamSection />}
          {section === "jobs" && <JobsSection />}
          {section === "testimonials" && <TestimonialsSection />}
          {section === "blog" && <BlogSection />}
          {section === "marketing" && <MarketingSection />}
          {section === "media" && <MediaSection />}
          {section === "leads" && <LeadsSection />}
          {section === "publish" && <PublishSection />}
        </div>
      </div>
    </main>
  );
}
