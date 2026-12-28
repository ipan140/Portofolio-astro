<script setup lang="ts">
import { ref, computed, onMounted } from "vue";

interface ContributionDay {
  date: string;
  count: number;
  level: number;
}

const props = defineProps<{
  username: string;
}>();

const loading = ref(true);
const error = ref(false);

const currentYear = new Date().getFullYear();
const selectedYear = ref<string>(String(currentYear));

const contributions = ref<ContributionDay[]>([]);
const totals = ref<Record<string, number>>({});

const availableYears = computed(() => {
  const fromApi = Object.keys(totals.value)
    .map(Number)
    .filter((n) => !Number.isNaN(n));
  if (fromApi.length === 0) {
    return [String(currentYear), "2025", "2024", "2023"];
  }
  const highestYear = Math.max(...fromApi);
  const lowestYear = Math.min(...fromApi);
  const years: string[] = [];
  for (let y = highestYear; y >= lowestYear; y--) {
    years.push(String(y));
  }
  return years;
});

const displayCount = computed(() => {
  if (totals.value[selectedYear.value] !== undefined) {
    return totals.value[selectedYear.value];
  }
  return contributions.value
    .filter((d) => d.date.startsWith(selectedYear.value))
    .reduce((sum, d) => sum + d.count, 0);
});

const activeDays = computed(() => {
  const yearDays = contributions.value.filter((d) =>
    d.date.startsWith(selectedYear.value),
  );
  if (yearDays.length === 0) return [];

  const sortedDays = [...yearDays].sort((a, b) => a.date.localeCompare(b.date));
  const firstDate = new Date(sortedDays[0].date + "T00:00:00");
  const dayOfWeek = firstDate.getDay();
  const paddedDays: ContributionDay[] = [];
  for (let i = dayOfWeek; i > 0; i--) {
    const padD = new Date(firstDate);
    padD.setDate(padD.getDate() - i);
    paddedDays.push({
      date: padD.toISOString().split("T")[0] ?? "",
      count: 0,
      level: 0,
    });
  }
  return [...paddedDays, ...sortedDays];
});

const activeWeeks = computed(() => {
  const list: ContributionDay[][] = [];
  const days = activeDays.value;
  for (let i = 0; i < days.length; i += 7) {
    list.push(days.slice(i, i + 7));
  }
  return list;
});

const months = computed(() => {
  const labels: { name: string; x: number }[] = [];
  let lastMonth = "";
  activeWeeks.value.forEach((week, wIdx) => {
    const validDay =
      week.find((d) => d.date.startsWith(selectedYear.value)) || week[0];
    if (validDay) {
      const d = new Date(validDay.date + "T00:00:00");
      const m = d.toLocaleString("en-US", { month: "short" });
      if (m !== lastMonth) {
        labels.push({
          name: m,
          x: 24 + wIdx * 13,
        });
        lastMonth = m;
      }
    }
  });
  return labels;
});

const tooltip = ref({
  visible: false,
  x: 0,
  y: 0,
  count: 0,
  formattedDate: "",
});

const formatDate = (dateStr: string) => {
  if (!dateStr) return "";
  const d = new Date(dateStr + "T00:00:00");
  return d.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
};

const handleMouseEnter = (event: MouseEvent, day: ContributionDay) => {
  const target = event.target as SVGRectElement;
  const rect = target.getBoundingClientRect();
  tooltip.value = {
    visible: true,
    x: rect.left + rect.width / 2,
    y: rect.top,
    count: day.count,
    formattedDate: formatDate(day.date),
  };
};

const handleMouseLeave = () => {
  tooltip.value.visible = false;
};

const fetchContributions = async () => {
  loading.value = true;
  error.value = false;
  try {
    const res = await fetch(
      `https://github-contributions-api.jogruber.de/v4/${encodeURIComponent(props.username)}`,
    );
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = await res.json();
    if (data.contributions) {
      contributions.value = data.contributions;
    }
    if (data.total) {
      totals.value = data.total;
      const years = Object.keys(data.total)
        .map(Number)
        .filter((n) => !Number.isNaN(n));
      if (years.length > 0) {
        selectedYear.value = String(Math.max(...years));
      }
    }

    // Override active year with real-time GitHub GraphQL API when running on Vercel
    try {
      const liveRes = await fetch(
        `/api/contributions?username=${encodeURIComponent(props.username)}&year=${encodeURIComponent(selectedYear.value)}`,
      );
      if (liveRes.ok) {
        const liveData = await liveRes.json();
        if (liveData && !liveData.fallback && Array.isArray(liveData.contributions)) {
          const pYear = String(liveData.year || selectedYear.value);
          totals.value = {
            ...totals.value,
            [pYear]: liveData.totalContributions,
          };
          const otherYears = contributions.value.filter(
            (d) => !d.date.startsWith(pYear),
          );
          contributions.value = [...liveData.contributions, ...otherYears];
        }
      }
    } catch {
      // Ignore when /api/contributions is unavailable (e.g., local dev server)
    }
  } catch (err) {
    console.error("Error fetching contributions:", err);
    error.value = true;
  } finally {
    loading.value = false;
  }
};

onMounted(() => {
  fetchContributions();
});
</script>

<template>
  <section class="card activity-card">
    <header class="activity-header">
      <div class="activity-title-group">
        <span class="activity-badge" aria-hidden="true">
          <span class="icon-[lucide--trending-up]" />
        </span>
        <div>
          <h2>Repository Activity</h2>
          <p>GitHub Contributions &amp; Activity Calendar</p>
        </div>
      </div>

      <a
        class="activity-user"
        :href="`https://github.com/${username}`"
        target="_blank"
        rel="noopener noreferrer"
      >
        <span class="icon-[simple-icons--github]" aria-hidden="true" />
        <span>@{{ username }}</span>
        <span class="icon-[lucide--external-link]" aria-hidden="true" />
      </a>
    </header>

    <div class="activity-body">
      <div class="activity-main">
        <div class="activity-subheader">
          <h3>
            <span v-if="loading">Loading contributions from GitHub...</span>
            <span v-else-if="error" class="error-text"
              >Failed to load GitHub activity</span
            >
            <span v-else
              >{{ displayCount }} contributions in {{ selectedYear }}</span
            >
          </h3>
        </div>

        <div class="calendar-box">
          <div v-if="loading" class="skeleton">
            <div class="skeleton-bar short" />
            <div class="skeleton-grid" />
          </div>

          <div v-else-if="error" class="calendar-error">
            <p>Tidak dapat mengambil data kontribusi dari GitHub saat ini.</p>
            <button type="button" @click="fetchContributions">Coba Lagi</button>
          </div>

          <template v-else>
            <div class="calendar-scroll">
              <div class="calendar-svg-wrap">
                <svg
                  viewBox="0 0 745 112"
                  class="calendar-svg"
                  preserveAspectRatio="xMidYMid meet"
                >
                  <text
                    v-for="(m, idx) in months"
                    :key="idx"
                    :x="m.x"
                    y="9"
                    class="svg-label"
                    font-size="10"
                  >
                    {{ m.name }}
                  </text>

                  <text x="2" y="37" class="svg-label" font-size="9">Mon</text>
                  <text x="2" y="63" class="svg-label" font-size="9">Wed</text>
                  <text x="2" y="89" class="svg-label" font-size="9">Fri</text>

                  <g v-for="(week, wIdx) in activeWeeks" :key="wIdx">
                    <rect
                      v-for="(day, dIdx) in week"
                      :key="day.date"
                      :x="24 + wIdx * 13"
                      :y="16 + dIdx * 13"
                      width="10"
                      height="10"
                      rx="2"
                      ry="2"
                      :class="['calendar-cell', `level-${day.level}`]"
                      @mouseenter="handleMouseEnter($event, day)"
                      @mouseleave="handleMouseLeave"
                    />
                  </g>
                </svg>
              </div>
            </div>

            <div class="calendar-footer">
              <a
                href="https://docs.github.com/en/account-and-profile/setting-up-and-managing-your-github-profile/managing-contribution-settings-on-your-profile/why-are-my-contributions-not-showing-up-on-my-profile"
                target="_blank"
                rel="noopener noreferrer"
              >
                Learn how we count contributions
              </a>
              <div class="legend">
                <span>Less</span>
                <span class="legend-cell level-0" />
                <span class="legend-cell level-1" />
                <span class="legend-cell level-2" />
                <span class="legend-cell level-3" />
                <span class="legend-cell level-4" />
                <span>More</span>
              </div>
            </div>
          </template>
        </div>
      </div>

      <div class="year-list" role="tablist" aria-label="Select year">
        <button
          v-for="year in availableYears"
          :key="year"
          type="button"
          class="year-btn"
          :class="{ active: selectedYear === year }"
          @click="selectedYear = year"
        >
          {{ year }}
        </button>
      </div>
    </div>

    <div
      v-if="tooltip.visible"
      class="calendar-tooltip"
      :style="{ left: `${tooltip.x}px`, top: `${tooltip.y - 8}px` }"
    >
      <strong>
        {{ tooltip.count === 0 ? "No" : tooltip.count }}
        {{ tooltip.count === 1 ? "contribution" : "contributions" }}
      </strong>
      <span> on {{ tooltip.formattedDate }}</span>
    </div>
  </section>
</template>

<style scoped>
.activity-card {
  padding: 20px 22px;
  display: flex;
  flex-direction: column;
  gap: 16px;
  max-width: 100%;
  overflow: hidden;
  box-sizing: border-box;
}

.activity-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  flex-wrap: wrap;
}

.activity-title-group {
  display: flex;
  align-items: center;
  gap: 12px;
}

.activity-badge {
  width: 38px;
  height: 38px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border-radius: 10px;
  font-size: 18px;
  color: var(--accent);
  background: color-mix(in srgb, var(--accent) 12%, var(--card));
}

.activity-title-group h2 {
  margin: 0;
  font-size: 16px;
  font-weight: 700;
  line-height: 1.2;
}

.activity-title-group p {
  margin: 3px 0 0;
  font-size: 12.5px;
  color: var(--muted);
}

.activity-user {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 6px 12px;
  border-radius: 8px;
  border: 1px solid var(--line);
  background: var(--bg, var(--card));
  font-size: 12.5px;
  color: var(--muted);
  transition:
    color 0.15s ease,
    border-color 0.15s ease;
}

.activity-user:hover {
  color: var(--accent);
  border-color: var(--accent);
}

.activity-body {
  display: flex;
  align-items: flex-start;
  gap: 14px;
}

.activity-main {
  flex: 1;
  min-width: 0;
  width: 100%;
  max-width: 100%;
}

.activity-subheader {
  margin-bottom: 10px;
}

.activity-subheader h3 {
  margin: 0;
  font-size: 14px;
  font-weight: 600;
}

.error-text {
  color: #ef4444;
}

.calendar-box {
  border: 1px solid var(--line);
  border-radius: 10px;
  padding: 14px;
  background: color-mix(in srgb, var(--bg, var(--card)) 50%, var(--card));
  overflow: hidden;
  width: 100%;
  max-width: 100%;
  box-sizing: border-box;
}

.calendar-scroll {
  width: 100%;
  max-width: 100%;
  overflow-x: auto;
  -webkit-overflow-scrolling: touch;
  padding-bottom: 4px;
}

.calendar-svg-wrap {
  width: 100%;
  min-width: 680px;
}

.calendar-svg {
  width: 100%;
  height: auto;
  display: block;
  user-select: none;
  overflow: visible;
}

.svg-label {
  fill: var(--muted);
}

.calendar-cell {
  transition: filter 0.15s ease;
}

.calendar-cell:hover {
  filter: brightness(1.2);
  cursor: pointer;
}

.level-0 {
  fill: color-mix(in srgb, var(--muted) 18%, var(--card));
  background-color: color-mix(in srgb, var(--muted) 18%, var(--card));
}

.level-1 {
  fill: color-mix(in srgb, var(--accent) 28%, var(--card));
  background-color: color-mix(in srgb, var(--accent) 28%, var(--card));
}

.level-2 {
  fill: color-mix(in srgb, var(--accent) 52%, var(--card));
  background-color: color-mix(in srgb, var(--accent) 52%, var(--card));
}

.level-3 {
  fill: color-mix(in srgb, var(--accent) 76%, var(--card));
  background-color: color-mix(in srgb, var(--accent) 76%, var(--card));
}

.level-4 {
  fill: var(--accent);
  background-color: var(--accent);
}

.calendar-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 8px 12px;
  margin-top: 10px;
  padding-top: 10px;
  border-top: 1px solid var(--line);
  font-size: 11px;
  color: var(--muted);
}

.calendar-footer a:hover {
  color: var(--accent);
}

.legend {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  flex-shrink: 0;
}

.legend-cell {
  width: 10px;
  height: 10px;
  border-radius: 2px;
  display: inline-block;
}

.year-list {
  display: flex;
  flex-direction: column;
  gap: 6px;
  width: 72px;
  flex-shrink: 0;
  padding-top: 28px;
}

.year-btn {
  width: 100%;
  padding: 6px 10px;
  border: 0;
  border-radius: 6px;
  background: transparent;
  color: var(--muted);
  font-size: 12.5px;
  font-weight: 600;
  cursor: pointer;
  transition:
    background-color 0.15s ease,
    color 0.15s ease;
}

.year-btn:hover {
  color: var(--text, inherit);
  background: color-mix(in srgb, var(--muted) 15%, transparent);
}

.year-btn.active {
  background: var(--accent);
  color: #fff;
}

.skeleton {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.skeleton-bar {
  height: 14px;
  border-radius: 4px;
  background: color-mix(in srgb, var(--muted) 18%, var(--card));
}

.skeleton-bar.short {
  width: 30%;
}

.skeleton-grid {
  height: 100px;
  border-radius: 6px;
  background: color-mix(in srgb, var(--muted) 15%, var(--card));
}

.calendar-error {
  padding: 28px 12px;
  text-align: center;
  font-size: 13px;
  color: var(--muted);
}

.calendar-error button {
  margin-top: 10px;
  padding: 6px 14px;
  border: 0;
  border-radius: 6px;
  background: var(--accent);
  color: #fff;
  font-size: 12px;
  cursor: pointer;
}

.calendar-tooltip {
  position: fixed;
  z-index: 50;
  pointer-events: none;
  transform: translate(-50%, -100%);
  padding: 6px 10px;
  border-radius: 6px;
  background: #111827;
  color: #f9fafb;
  font-size: 11px;
  white-space: nowrap;
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.3);
}

.calendar-tooltip strong {
  color: var(--accent);
}

@media (max-width: 720px) {
  .activity-card {
    padding: 16px;
  }

  .activity-body {
    flex-direction: column;
    align-items: stretch;
  }

  .activity-main {
    width: 100%;
    max-width: 100%;
    flex: none;
  }

  .calendar-box {
    padding: 12px;
  }

  .year-list {
    flex-direction: row;
    width: 100%;
    padding-top: 0;
    overflow-x: auto;
  }

  .year-btn {
    width: auto;
    flex-shrink: 0;
  }
}
</style>
