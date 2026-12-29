<script setup lang="ts">
import { computed, onMounted, ref } from "vue";
import { getProjectSlug, type Project } from "../../data/projects";

const props = defineProps<{
  projects: Project[];
  username: string;
  heading: string;
  description: string;
}>();

const query = ref("");
const activeTab = ref("All");

onMounted(() => {
  const params = new URLSearchParams(window.location.search);
  const categoryParam = params.get("category");
  const tagParam = params.get("tag");
  if (categoryParam) {
    activeTab.value = categoryParam;
  }
  if (tagParam) {
    query.value = tagParam;
  }
});

const normalizeType = (type?: string): string => {
  if (!type) return "Other";
  if (type.includes("Fullstack")) return "Fullstack";
  if (type.includes("Backend")) return "Backend";
  if (type.includes("Frontend") || type.includes("Website")) return "Frontend";
  if (type.includes("Web Application")) return "Web App";
  if (type.includes("IoT") || type.includes("AI") || type.includes("Developer"))
    return "IoT & AI";
  if (type.includes("Mobile")) return "Mobile";
  if (type.includes("Game")) return "Game Dev";
  return type;
};

const tabs = computed(() => {
  const counts = new Map<string, number>();
  for (const p of props.projects) {
    const label = normalizeType(p.type);
    counts.set(label, (counts.get(label) ?? 0) + 1);
  }
  const sorted = [...counts.entries()]
    .sort((a, b) => b[1] - a[1])
    .slice(0, 6)
    .map(([label]) => label);
  return ["All", ...sorted];
});

const hasActiveFilter = computed(
  () => query.value.trim().length > 0 || activeTab.value !== "All",
);

const resetFilters = () => {
  query.value = "";
  activeTab.value = "All";
  if (window.location.search) {
    window.history.replaceState({}, "", window.location.pathname);
  }
};

const filteredProjects = computed(() => {
  const q = query.value.trim().toLowerCase();
  return props.projects.filter((project) => {
    const label = normalizeType(project.type);
    const matchesTab = activeTab.value === "All" || label === activeTab.value;
    if (!matchesTab) return false;
    if (!q) return true;
    return (
      project.name.toLowerCase().includes(q) ||
      project.description.toLowerCase().includes(q) ||
      (project.type ?? "").toLowerCase().includes(q) ||
      project.tech.some((t) => t.toLowerCase().includes(q))
    );
  });
});
</script>

<template>
  <div class="project-feed">
    <section class="card feed-header">
      <span class="eyebrow">Portfolio · @{{ username }}</span>
      <h2>{{ heading }}</h2>
      <p class="feed-subtitle">
        {{ projects.length }} proyek pilihan. {{ description }}
      </p>
      <div class="search-row">
        <div class="search-box">
          <span
            class="search-icon icon-[lucide--search]"
            aria-hidden="true"
          />
          <input
            v-model="query"
            type="search"
            placeholder="Cari berdasarkan nama, tipe, atau teknologi..."
            aria-label="Cari proyek"
          />
        </div>
        <button
          v-if="hasActiveFilter"
          type="button"
          class="reset-btn"
          @click="resetFilters"
        >
          Reset filter
        </button>
      </div>
    </section>

    <nav class="feed-tabs" aria-label="Filter projects by category">
      <button
        v-for="tab in tabs"
        :key="tab"
        type="button"
        class="tab-btn"
        :class="{ active: activeTab === tab }"
        @click="activeTab = tab"
      >
        <span>{{ tab === "All" ? "Semua proyek" : tab }}</span>
        <span v-if="tab === 'All'" class="tab-count">{{
          projects.length
        }}</span>
      </button>
    </nav>

    <div v-if="filteredProjects.length === 0" class="card empty-state">
      Tidak ada proyek yang cocok dengan "{{ query }}".
    </div>

    <div v-else class="feed-scroll">
      <div class="feed-list">
        <a
          v-for="project in filteredProjects"
          :key="project.name"
          class="card project-row"
          :href="`/projects/${getProjectSlug(project.name)}/`"
        >
          <div class="row-thumb" aria-hidden="true">
            <img
              v-if="project.image"
              :src="project.image"
              :alt="project.name"
              loading="lazy"
              decoding="async"
            />
            <div v-else class="row-thumb-fallback">
              <span class="row-thumb-icon" :class="project.icon" />
            </div>
          </div>

          <div class="row-content">
            <div class="row-meta">
              <span class="row-lang">{{ project.type || "Project" }}</span>
            </div>
            <h3 class="row-title">{{ project.name }}</h3>
            <p class="row-desc">{{ project.description }}</p>
            <div class="row-footer">
              <ul class="row-tags" aria-hidden="true">
                <li v-for="item in project.tech.slice(0, 4)" :key="item">
                  # {{ item }}
                </li>
              </ul>
              <span class="row-link">
                Details
                <span class="icon-[lucide--arrow-right]" aria-hidden="true" />
              </span>
            </div>
          </div>
        </a>
      </div>
    </div>
  </div>
</template>

<style scoped>
.project-feed {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.feed-header {
  padding: 24px 26px;
}

.eyebrow {
  display: block;
  font-size: 13px;
  font-weight: 600;
  color: var(--accent);
  margin-bottom: 6px;
}

.feed-header h2 {
  margin: 0;
  font-size: 28px;
  font-weight: 700;
  line-height: 1.2;
}

.feed-subtitle {
  margin: 8px 0 18px;
  color: var(--muted);
  font-size: 14px;
}

.search-row {
  display: flex;
  align-items: center;
  gap: 10px;
}

.search-box {
  position: relative;
  display: flex;
  align-items: center;
  flex: 1;
}

.reset-btn {
  height: 44px;
  padding: 0 14px;
  border: 1px solid var(--line);
  border-radius: 6px;
  background: transparent;
  color: var(--accent);
  font-size: 13px;
  font-weight: 600;
  white-space: nowrap;
  cursor: pointer;
  transition:
    border-color 0.15s ease,
    background-color 0.15s ease;
}

.reset-btn:hover {
  border-color: var(--accent);
  background: color-mix(in srgb, var(--accent) 10%, transparent);
}

.search-icon {
  position: absolute;
  left: 14px;
  color: var(--muted);
  font-size: 16px;
  pointer-events: none;
}

.search-box input {
  width: 100%;
  height: 44px;
  padding: 0 14px 0 40px;
  border: 1px solid var(--line);
  border-radius: 6px;
  background: var(--bg, var(--card));
  color: var(--text, inherit);
  font-size: 14px;
  outline: none;
}

.search-box input:focus {
  border-color: var(--accent);
}

.feed-tabs {
  display: flex;
  flex-wrap: wrap;
  gap: 18px;
  border-bottom: 1px solid var(--line);
  padding: 0 4px;
}

.tab-btn {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 10px 2px;
  border: 0;
  border-bottom: 2px solid transparent;
  background: transparent;
  color: var(--muted);
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
}

.tab-btn:hover {
  color: var(--text, inherit);
}

.tab-btn.active {
  color: var(--text, inherit);
  font-weight: 600;
  border-bottom-color: var(--accent);
}

.tab-count {
  font-size: 12px;
  color: var(--muted);
  font-weight: 400;
}

.feed-scroll {
  max-height: 680px;
  overflow-y: auto;
  padding: 4px 6px 4px 2px;
}

.feed-list {
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.project-row {
  display: grid;
  grid-template-columns: 190px 1fr;
  gap: 20px;
  padding: 14px;
  align-items: stretch;
  border: 1px solid var(--line);
  border-radius: 8px;
  background: var(--card);
  transition:
    border-color 0.15s ease,
    transform 0.15s ease;
}

a.project-row:hover {
  border-color: var(--accent);
  transform: translateY(-1px);
}

.row-thumb {
  aspect-ratio: 4 / 3;
  width: 100%;
  overflow: hidden;
  border-radius: 6px;
  border: 1px solid var(--line);
  background: color-mix(in srgb, var(--accent) 6%, var(--card));
}

.row-thumb img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

.row-thumb-fallback {
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--accent);
  background: linear-gradient(
    135deg,
    color-mix(in srgb, var(--accent) 12%, var(--card)),
    color-mix(in srgb, var(--accent) 3%, var(--card))
  );
}

.row-thumb-icon {
  font-size: 38px;
  opacity: 0.9;
}

.row-content {
  display: flex;
  flex-direction: column;
  min-width: 0;
  padding: 2px 4px 2px 0;
}

.row-meta {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px;
  font-size: 13px;
  color: var(--muted);
  margin-bottom: 6px;
}

.row-lang {
  color: var(--accent);
  font-weight: 500;
}

.row-title {
  margin: 0;
  font-size: 17px;
  font-weight: 700;
  line-height: 1.3;
  word-break: break-word;
}

.row-desc {
  margin: 6px 0 12px;
  color: var(--muted);
  font-size: 14px;
  line-height: 1.55;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.row-footer {
  margin-top: auto;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
}

.row-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  list-style: none;
  margin: 0;
  padding: 0;
  font-size: 12px;
  color: var(--muted);
}

.row-link {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  flex-shrink: 0;
  font-size: 13px;
  color: var(--muted);
}

.row-private {
  flex-shrink: 0;
  font-size: 12px;
  color: var(--muted);
}

a.project-row:hover .row-link {
  color: var(--accent);
}

.empty-state {
  padding: 32px;
  text-align: center;
  color: var(--muted);
  font-size: 14px;
}

@media (max-width: 640px) {
  .project-row {
    grid-template-columns: 1fr;
    gap: 14px;
  }

  .row-thumb {
    aspect-ratio: 16 / 9;
  }
}
</style>
