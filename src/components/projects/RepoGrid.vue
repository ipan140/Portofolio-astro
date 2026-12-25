<script setup lang="ts">
import { computed, ref } from "vue";
import type { Project } from "../../data/projects";

const props = defineProps<{
  repos: Project[];
  username: string;
}>();

const searchQuery = ref("");

const filteredRepos = computed(() => {
  const q = searchQuery.value.trim().toLowerCase();
  if (!q) return props.repos;
  return props.repos.filter(
    (repo) =>
      repo.name.toLowerCase().includes(q) ||
      repo.description.toLowerCase().includes(q) ||
      (repo.language ?? "").toLowerCase().includes(q),
  );
});
</script>

<template>
  <section class="card repo-section">
    <header class="repo-header">
      <div class="repo-title-group">
        <span class="repo-badge" aria-hidden="true">
          <span class="icon-[simple-icons--github]" />
        </span>
        <div>
          <h2>Github Projects</h2>
          <p>{{ repos.length }} Public Repositories · @{{ username }}</p>
        </div>
      </div>

      <div class="repo-search">
        <span
          class="repo-search-icon icon-[lucide--search]"
          aria-hidden="true"
        />
        <input
          v-model="searchQuery"
          type="search"
          placeholder="Search repository..."
          aria-label="Search repository"
        />
      </div>
    </header>

    <div v-if="filteredRepos.length === 0" class="repo-empty">
      No repositories match "{{ searchQuery }}".
    </div>

    <div v-else class="repo-scroll">
      <div class="repo-grid">
        <a
          v-for="repo in filteredRepos"
          :key="repo.url"
          class="repo-card"
          :href="repo.url"
          target="_blank"
          rel="noopener noreferrer"
        >
          <div class="repo-card-top">
            <span class="repo-card-name">
              <span
                class="repo-file-icon icon-[lucide--book-marked]"
                aria-hidden="true"
              />
              <span>{{ repo.name }}</span>
            </span>
            <span
              class="repo-ext-icon icon-[lucide--external-link]"
              aria-hidden="true"
            />
          </div>

          <p class="repo-card-desc">
            {{
              repo.description === "Open source repository on GitHub."
                ? "Project description not provided."
                : repo.description
            }}
          </p>

          <div class="repo-card-bottom">
            <span class="repo-stats">
              <span class="repo-star" aria-hidden="true">★</span>
              {{ repo.stars ?? 0 }}
            </span>
            <span v-if="repo.language" class="repo-lang">
              <span
                class="repo-lang-icon"
                :class="repo.icon"
                aria-hidden="true"
              />
              {{ repo.language }}
            </span>
          </div>
        </a>
      </div>
    </div>
  </section>
</template>

<style scoped>
.repo-section {
  padding: 20px 22px;
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.repo-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  flex-wrap: wrap;
}

.repo-title-group {
  display: flex;
  align-items: center;
  gap: 12px;
}

.repo-badge {
  width: 38px;
  height: 38px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border-radius: 10px;
  font-size: 19px;
  color: var(--accent);
  background: color-mix(in srgb, var(--accent) 12%, var(--card));
}

.repo-title-group h2 {
  margin: 0;
  font-size: 18px;
  font-weight: 700;
  line-height: 1.2;
}

.repo-title-group p {
  margin: 3px 0 0;
  font-size: 13px;
  color: var(--muted);
}

.repo-search {
  position: relative;
  display: flex;
  align-items: center;
  min-width: 220px;
}

.repo-search-icon {
  position: absolute;
  left: 11px;
  font-size: 14px;
  color: var(--muted);
  pointer-events: none;
}

.repo-search input {
  width: 100%;
  height: 36px;
  padding: 0 12px 0 32px;
  border: 1px solid var(--line);
  border-radius: 8px;
  background: var(--bg, var(--card));
  color: var(--text, inherit);
  font-size: 13px;
  outline: none;
}

.repo-search input:focus {
  border-color: var(--accent);
}

.repo-scroll {
  max-height: 620px;
  overflow-y: auto;
  padding-right: 6px;
}

.repo-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 12px;
}

@media (min-width: 980px) {
  .repo-grid {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
}

.repo-card {
  display: flex;
  flex-direction: column;
  padding: 14px;
  border: 1px solid var(--line);
  border-radius: 10px;
  background: var(--card);
  min-width: 0;
  transition:
    border-color 0.15s ease,
    box-shadow 0.15s ease;
}

.repo-card:hover {
  border-color: var(--accent);
  box-shadow: 0 0 0 1px color-mix(in srgb, var(--accent) 30%, transparent);
}

.repo-card-top {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 8px;
  margin-bottom: 8px;
}

.repo-card-name {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 13.5px;
  font-weight: 600;
  color: #2563eb;
  min-width: 0;
  word-break: break-word;
}

.repo-card:hover .repo-card-name span:last-child {
  text-decoration: underline;
}

.repo-file-icon {
  flex-shrink: 0;
  font-size: 14px;
  opacity: 0.85;
}

.repo-ext-icon {
  flex-shrink: 0;
  margin-top: 2px;
  font-size: 13px;
  color: var(--muted);
}

.repo-card:hover .repo-ext-icon {
  color: var(--accent);
}

.repo-card-desc {
  margin: 0 0 14px;
  font-size: 12px;
  line-height: 1.45;
  color: var(--muted);
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.repo-card-bottom {
  margin-top: auto;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  font-size: 11.5px;
  color: var(--muted);
}

.repo-stats {
  display: inline-flex;
  align-items: center;
  gap: 4px;
}

.repo-star {
  color: #f59e0b;
}

.repo-lang {
  display: inline-flex;
  align-items: center;
  gap: 5px;
}

.repo-lang-icon {
  font-size: 13px;
}

.repo-empty {
  padding: 28px;
  text-align: center;
  font-size: 13px;
  color: var(--muted);
}

@media (max-width: 600px) {
  .repo-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 10px;
  }

  .repo-card {
    padding: 12px;
  }

  .repo-card-name {
    font-size: 12px;
  }

  .repo-card-desc {
    font-size: 11px;
    margin-bottom: 10px;
  }

  .repo-card-bottom {
    font-size: 10.5px;
    gap: 4px;
  }

  .repo-search {
    width: 100%;
  }
}
</style>
