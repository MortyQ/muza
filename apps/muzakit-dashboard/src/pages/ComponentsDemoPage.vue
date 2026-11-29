<script lang="ts" setup>
import { computed, ref } from "vue";

import {
  DragNDrop,
  NavigationGuardModal,
  VAccordion,
  VAvatar,
  VButton,
  VCard,
  VChip,
  VCount,
  VEmptyState,
  VFileUpload,
  VFloating,
  VInfoNotice,
  VListEditor,
  VLoader,
  VProgressBar,
  VScrollPanel,
  VSkeleton,
  VStat,
  VTag,
  VWorkspaceContext,
  type AccordionItem,
  type ListEditorItem,
  type WorkspaceContextSection,
} from "@muzakit/ui";
import { formatCurrency } from "@muzakit/utils";

import ActionMenuDemo from "./components-demo/ActionMenuDemo.vue";
import BulkActionBarDemo from "./components-demo/BulkActionBarDemo.vue";
import FieldAdditionsDemo from "./components-demo/FieldAdditionsDemo.vue";
import FileCardDemo from "./components-demo/FileCardDemo.vue";
import FilterBulkCopyDemo from "./components-demo/FilterBulkCopyDemo.vue";
import LightboxDemo from "./components-demo/LightboxDemo.vue";
import PageLoaderDemo from "./components-demo/PageLoaderDemo.vue";
import SideDockDemo from "./components-demo/SideDockDemo.vue";
import StepperDemo from "./components-demo/StepperDemo.vue";
import TabDemo from "./components-demo/TabDemo.vue";
import UnsavedChangesModalDemo from "./components-demo/UnsavedChangesModalDemo.vue";

// ── VChip ────────────────────────────────────────────────────────────────
const selectedChip = ref<string | null>("design");
const selectedTags = ref<string[]>(["vue"]);

// ── VAccordion ───────────────────────────────────────────────────────────
const openPanels = ref<(string | number)[]>(["shipping"]);
const accordionItems: AccordionItem[] = [
  {
    id: "shipping",
    title: "Shipping",
    subtitle: "Delivery windows and carriers",
    icon: "lucide:truck",
    content: "Orders placed before 14:00 ship the same day.",
  },
  {
    id: "returns",
    title: "Returns",
    subtitle: "30-day window",
    icon: "lucide:rotate-ccw",
    content: "Unopened items can be returned within 30 days of delivery.",
  },
  {
    id: "warranty",
    title: "Warranty",
    icon: "lucide:shield-check",
    content: "All hardware carries a two-year limited warranty.",
    disabled: true,
  },
];

// ── Figures: VStat · VCount · VSkeleton · VEmptyState ───────────────────
const revenue = ref(12_400);
const revenueLabel = computed<string>(() => formatCurrency(revenue.value, { decimals: 2 }));
const isStatLoading = ref(false);
const showEmpty = ref(true);

function nudgeRevenue(): void {
  revenue.value = Math.max(0, revenue.value + Math.round((Math.random() - 0.4) * 2_000));
}

function jumpRevenue(): void {
  revenue.value = revenue.value < 100_000 ? revenue.value * 12 : 840;
}

// ── VProgressBar ─────────────────────────────────────────────────────────
const progress = ref(42);

// ── VListEditor ──────────────────────────────────────────────────────────
const wins = ref<ListEditorItem[]>([
  { text: "Cut cold-start latency in half" },
  { text: "Shipped the new onboarding" },
]);

// ── Uploads ──────────────────────────────────────────────────────────────
const uploaded = ref<File[]>([]);
const uploadError = ref("");

// ── NavigationGuardModal ─────────────────────────────────────────────────
const hasUnsavedChanges = ref(false);

// ── VWorkspaceContext ────────────────────────────────────────────────────
const WORKSPACE_SECTIONS: WorkspaceContextSection[] = [
  {
    id: "partnership",
    heading: "Switch partnership",
    caption: "Partnership",
    variant: "switch",
    primary: true,
    items: [
      { id: "seller", label: "Seller Central" },
      { id: "vendor", label: "Vendor Central" },
    ],
  },
  {
    id: "admin",
    heading: "Admin",
    caption: "Admin tools",
    variant: "link",
    permission: "admin",
    items: [
      { id: "users", label: "Users and roles" },
      { id: "billing", label: "Billing", permission: "billing" },
    ],
  },
];

const workspaceActiveId = ref<string>("seller");
const workspaceCollapsed = ref(false);
const workspaceIsAdmin = ref(true);
const workspaceLog = ref("Nothing chosen yet");

const canAccessWorkspace = (permission: string): boolean =>
  permission === "admin" && workspaceIsAdmin.value;

const logWorkspace = (event: string): void => {
  workspaceLog.value = event;
  console.info(`[VWorkspaceContext] ${event}`);
};

const onWorkspaceSelect = (sectionId: string, itemId: string): void => {
  if (sectionId === "partnership") workspaceActiveId.value = itemId;
  logWorkspace(`select: ${sectionId} / ${itemId}`);
};
</script>

<template>
  <div class="components-demo">
    <NavigationGuardModal :when="hasUnsavedChanges" />

    <!-- ── VAvatar ── -->
    <section class="components-demo__section">
      <h2 class="components-demo__title">
        VAvatar
      </h2>
      <p class="components-demo__desc">
        Sizes, shapes, the online dot, and the deterministic tone derived from the
        name — the same name always lands on the same colour.
      </p>
      <div class="components-demo__row">
        <VAvatar
          name="Alice Johnson"
          size="xs"
        />
        <VAvatar
          name="Bob Martinez"
          size="sm"
        />
        <VAvatar
          name="Clara Kim"
          size="md"
          online
        />
        <VAvatar
          name="David Chen"
          size="lg"
        />
        <VAvatar
          name="Elena Vasquez"
          shape="square"
          size="xl"
        />
        <VAvatar size="lg" />
      </div>
    </section>

    <!-- ── VChip ── -->
    <section class="components-demo__section">
      <h2 class="components-demo__title">
        VChip
      </h2>
      <p class="components-demo__desc">
        Three variants across the tone scale, plus single- and multi-select via v-model.
      </p>

      <div class="components-demo__row">
        <VChip
          color="primary"
          label="Filled"
          variant="filled"
        />
        <VChip
          color="success"
          label="Soft"
          variant="soft"
        />
        <VChip
          color="danger"
          label="Outlined"
          variant="outlined"
        />
        <VChip
          color="warning"
          icon="lucide:zap"
          label="With icon"
        />
        <VChip
          badge="New"
          color="info"
          label="With badge"
        />
        <VChip
          closable
          label="Closable"
        />
        <VChip
          disabled
          label="Disabled"
        />
      </div>

      <p class="components-demo__hint">
        Single select — model: <code>{{ selectedChip ?? "null" }}</code>
      </p>
      <div class="components-demo__row">
        <VChip
          v-model="selectedChip"
          label="Design"
          value="design"
        />
        <VChip
          v-model="selectedChip"
          label="Engineering"
          value="engineering"
        />
        <VChip
          v-model="selectedChip"
          label="Research"
          value="research"
        />
      </div>

      <p class="components-demo__hint">
        Multi select — model: <code>{{ selectedTags.join(", ") || "empty" }}</code>
      </p>
      <div class="components-demo__row">
        <VChip
          v-model="selectedTags"
          label="Vue"
          multiple
          value="vue"
        />
        <VChip
          v-model="selectedTags"
          label="TypeScript"
          multiple
          value="ts"
        />
        <VChip
          v-model="selectedTags"
          label="Vite"
          multiple
          value="vite"
        />
      </div>
    </section>

    <!-- ── VTag customColor ── -->
    <section class="components-demo__section">
      <h2 class="components-demo__title">
        VTag · customColor
      </h2>
      <p class="components-demo__desc">
        Any design-system token can drive a tag, beyond the built-in colour set.
      </p>
      <div class="components-demo__row">
        <VTag
          color="primary"
          label="Built-in"
        />
        <VTag
          custom-color="--ui-info"
          label="--ui-info"
          variant="solid"
        />
        <VTag
          custom-color="--ui-success"
          label="--ui-success"
          variant="soft"
        />
        <VTag
          custom-color="--ui-warning"
          label="--ui-warning"
          variant="outline"
        />
        <VTag
          icon="lucide:arrow-right"
          icon-position="right"
          label="Icon right"
        />
      </div>
    </section>

    <!-- ── Figures ── -->
    <section class="components-demo__section">
      <h2 class="components-demo__title">
        VStat · VCount · VSkeleton · VEmptyState
      </h2>
      <p class="components-demo__desc">
        One figure per block. Changed digits roll, last digit first; a length change eases the
        width. Loading keeps the figure's own line boxes. Check under reduced motion too.
      </p>
      <div class="components-demo__grid">
        <VCard title="Revenue">
          <div class="components-demo__stack">
            <div
              v-if="isStatLoading"
              aria-label="Loading revenue"
              class="components-demo__stat-skeleton"
              role="status"
            >
              <VSkeleton
                size="sm"
                width="4rem"
              />
              <VSkeleton
                size="2xl"
                width="9rem"
              />
              <VSkeleton
                size="sm"
                width="6rem"
              />
            </div>
            <VStat
              v-else
              hint="vs. last month"
              label="This month"
            >
              <VCount :value="revenueLabel" />
              <template #chip>
                <VTag
                  color="success"
                  label="+8.2%"
                  rounded
                />
              </template>
            </VStat>
            <div class="components-demo__row">
              <VButton
                size="sm"
                @click="nudgeRevenue"
              >
                Nudge
              </VButton>
              <VButton
                size="sm"
                variant="secondary"
                @click="jumpRevenue"
              >
                Change length
              </VButton>
              <VButton
                size="sm"
                variant="link"
                @click="isStatLoading = !isStatLoading"
              >
                {{ isStatLoading ? "Show figure" : "Show skeleton" }}
              </VButton>
            </div>
          </div>
        </VCard>

        <VCard title="Overdue invoices">
          <VEmptyState
            v-if="showEmpty"
            text="Nothing overdue in this period"
          >
            <template #action>
              <VButton
                size="sm"
                variant="link"
                @click="showEmpty = false"
              >
                Show a figure
              </VButton>
            </template>
          </VEmptyState>
          <VStat
            v-else
            label="Overdue"
            size="lg"
            tone="danger"
            value="$3,180.00"
          />
        </VCard>
      </div>
    </section>

    <!-- ── VProgressBar ── -->
    <section class="components-demo__section">
      <h2 class="components-demo__title">
        VProgressBar
      </h2>
      <p class="components-demo__desc">
        A bare bar: it draws no card of its own, so it sits in whatever holds it.
        It moves only when the value changes, and turns green with a tick at 100%.
      </p>
      <div class="components-demo__stack">
        <VCard title="Catalog sync">
          <div class="components-demo__stack">
            <VProgressBar
              :percentage="progress"
              step="Uploading listings"
            />
            <VProgressBar
              :percentage="100"
              step="Images"
              size="sm"
            />
            <VProgressBar
              :percentage="progress / 2"
              :show-percentage="false"
              size="lg"
            />
          </div>
        </VCard>
        <div class="components-demo__row">
          <VButton
            text="-10"
            variant="secondary"
            @click="progress = Math.max(0, progress - 10)"
          />
          <VButton
            text="+10"
            @click="progress = Math.min(100, progress + 10)"
          />
        </div>
      </div>
    </section>

    <!-- ── VAccordion ── -->
    <section class="components-demo__section">
      <h2 class="components-demo__title">
        VAccordion
      </h2>
      <p class="components-demo__desc">
        Single-open by default; pass <code>multiple</code> to keep several panels open.
      </p>
      <VAccordion
        v-model="openPanels"
        :items="accordionItems"
        variant="outlined"
      />
    </section>

    <!-- ── VInfoNotice ── -->
    <section class="components-demo__section">
      <h2 class="components-demo__title">
        VInfoNotice
      </h2>
      <div class="components-demo__stack">
        <VInfoNotice
          subtitle="Rows you cannot see are still exported."
          title="Hidden columns are included"
          tone="info"
        />
        <VInfoNotice
          :features="[
            { icon: 'lucide:zap', title: 'Fast', description: 'Virtualized', tone: 'primary' },
            { icon: 'lucide:lock', title: 'Safe', description: 'Typed', tone: 'success' },
            { icon: 'lucide:layers', title: 'Grouped', description: 'Headers', tone: 'info' },
            { icon: 'lucide:pin', title: 'Pinned', description: 'Cross', tone: 'warning' },
          ]"
          hint="Every capability is opt-in via props."
          subtitle="What the table ships with"
          title="Feature grid layout"
        />
      </div>
    </section>

    <!-- ── VCard ── -->
    <section class="components-demo__section">
      <h2 class="components-demo__title">
        VCard · header props
      </h2>
      <p class="components-demo__desc">
        title, subtitle, description and icon render a header without touching slots.
      </p>
      <div class="components-demo__grid">
        <VCard
          description="Everything below the header still comes from the default slot."
          icon="lucide:box"
          size="md"
          subtitle="With icon and description"
          title="Inventory"
          variant="elevated"
        >
          Body content.
        </VCard>
        <VCard
          clickable
          icon="lucide:mouse-pointer-click"
          size="md"
          subtitle="Emits click"
          title="Interactive"
          variant="outlined"
        >
          Hover me.
        </VCard>
      </div>
    </section>

    <!-- ── VFloating openOnHover ── -->
    <section class="components-demo__section">
      <h2 class="components-demo__title">
        VFloating · openOnHover
      </h2>
      <p class="components-demo__desc">
        Opens on hover after a delay and stays open while the pointer travels to the
        content. Click-to-toggle still works; touch devices fall back to click only.
      </p>
      <div class="components-demo__row">
        <VFloating
          :hover-delay="150"
          open-on-hover
        >
          <template #trigger>
            <VButton
              text="Hover me"
              variant="secondary"
            />
          </template>
          <template #content>
            <div class="components-demo__popover">
              Opened on hover.
            </div>
          </template>
        </VFloating>

        <VFloating>
          <template #trigger>
            <VButton text="Click me" />
          </template>
          <template #content>
            <div class="components-demo__popover">
              Click-only, as before.
            </div>
          </template>
        </VFloating>
      </div>
    </section>

    <!-- ── VLoader variants ── -->
    <section class="components-demo__section">
      <h2 class="components-demo__title">
        VLoader · variants
      </h2>
      <div class="components-demo__row">
        <VLoader variant="primary" />
        <VLoader variant="success" />
        <VLoader variant="warning" />
        <VLoader variant="danger" />
        <VLoader variant="info" />
      </div>
    </section>

    <!-- ── Uploads ── -->
    <section class="components-demo__section">
      <h2 class="components-demo__title">
        DragNDrop · VFileUpload
      </h2>
      <p
        v-if="uploadError"
        class="components-demo__error"
      >
        {{ uploadError }}
      </p>
      <div class="components-demo__grid">
        <DragNDrop
          :max-size="2 * 1024 * 1024"
          accept="image/*,.pdf"
          button
          multiple
          @error="uploadError = $event"
        />
        <div class="components-demo__stack">
          <VFileUpload
            v-model="uploaded"
            accept="image/*"
            multiple
            @error="uploadError = $event"
          />
          <VFileUpload
            sub-label="Compact variant"
            variant="compact"
          />
        </div>
      </div>
    </section>

    <!-- ── VListEditor ── -->
    <section class="components-demo__section">
      <h2 class="components-demo__title">
        VListEditor
      </h2>
      <p class="components-demo__desc">
        Manual rows or bulk paste — bulk mode detects the separator and re-matches
        existing entries by text so server ids survive the edit.
      </p>
      <VListEditor
        v-model="wins"
        :max-items="8"
        item-label="Win"
        label="Wins"
        marker="success"
      />
    </section>

    <!-- ── VScrollPanel ── -->
    <section class="components-demo__section">
      <h2 class="components-demo__title">
        VScrollPanel
      </h2>
      <div class="grid gap-4 md:grid-cols-2">
        <VCard title="Inside a card">
          <VScrollPanel max-height="140px">
            <p
              v-for="n in 12"
              :key="n"
              class="components-demo__desc"
            >
              Scrollable line {{ n }}
            </p>
          </VScrollPanel>
        </VCard>
        <VScrollPanel max-height="188px">
          <p
            v-for="n in 12"
            :key="n"
            class="components-demo__desc"
          >
            Scrollable line {{ n }} · on the page
          </p>
        </VScrollPanel>
      </div>
    </section>

    <!-- ── VWorkspaceContext ── -->
    <section class="components-demo__section">
      <h2 class="components-demo__title">
        VWorkspaceContext
      </h2>
      <p class="components-demo__desc">
        The sidebar's workspace and account menu, in the sectioned format: a switch section,
        an admin link section gated by <code>canAccess</code> (its "Billing" entry needs a
        permission the check never grants), a clickable head, and a menu that opens upwards.
      </p>
      <div class="components-demo__row">
        <VButton
          :text="workspaceCollapsed ? 'Collapsed rail' : 'Expanded'"
          variant="secondary"
          @click="workspaceCollapsed = !workspaceCollapsed"
        />
        <VButton
          :text="workspaceIsAdmin ? 'Admin: granted' : 'Admin: denied'"
          variant="secondary"
          @click="workspaceIsAdmin = !workspaceIsAdmin"
        />
      </div>
      <div
        :class="{ 'components-demo__workspace--collapsed': workspaceCollapsed }"
        class="components-demo__workspace"
      >
        <VWorkspaceContext
          :active-id="workspaceActiveId"
          :can-access="canAccessWorkspace"
          :collapsed="workspaceCollapsed"
          :sections="WORKSPACE_SECTIONS"
          :user="{ name: 'Ada Lovelace', email: 'ada@example.com', role: 'Admin' }"
          caption="Workspace"
          head-clickable
          placement="top-left"
          @head-click="logWorkspace('head-click')"
          @logout="logWorkspace('logout')"
          @profile="logWorkspace('profile')"
          @select="onWorkspaceSelect"
          @switch="(id) => logWorkspace(`switch: ${id}`)"
        />
      </div>
      <p class="components-demo__hint">
        Last event: {{ workspaceLog }}
      </p>
    </section>

    <!-- ── Sidebar route matching ── -->
    <section class="components-demo__section">
      <h2 class="components-demo__title">
        Sidebar route matching
      </h2>
      <p class="components-demo__desc">
        A nav item can stay lit on routes it does not point at. <code>matchNested</code> keeps
        it active on any route nested under its named route (a details page or a tab);
        <code>activeOn</code> names extra routes, such as a sibling details page. An exact match
        wins, then <code>matchNested</code>, then <code>activeOn</code>. This dashboard builds its
        menu from route meta and has no nested route, so there is nothing to show live here; the
        rules are the <code>ui-sidebar-navigation</code> OpenSpec capability.
      </p>
    </section>

    <!-- ── NavigationGuardModal ── -->
    <section class="components-demo__section">
      <h2 class="components-demo__title">
        NavigationGuardModal
      </h2>
      <p class="components-demo__desc">
        Turn the guard on, then use the sidebar to navigate away — the prompt blocks
        the route change until you resolve it.
      </p>
      <div class="components-demo__row">
        <VButton
          :text="hasUnsavedChanges ? 'Guard is ON' : 'Guard is OFF'"
          :variant="hasUnsavedChanges ? 'negative' : 'secondary'"
          @click="hasUnsavedChanges = !hasUnsavedChanges"
        />
      </div>
    </section>

    <!-- ── FieldAdditionsDemo ── -->
    <section class="components-demo__section">
      <h2 class="components-demo__title">
        Field additions
      </h2>
      <p class="components-demo__desc">
        Required markers, wrapping segments, accordion actions,
        the drawer subheader, the modal description and avatar tones.
      </p>
      <FieldAdditionsDemo />
    </section>

    <!-- ── TabDemo ── -->
    <section class="components-demo__section">
      <h2 class="components-demo__title">
        VTab — counts, route mode and keyboard
      </h2>
      <p class="components-demo__desc">
        Arrow keys move focus; Enter or Space selects. Counts, late tabs and reset.
      </p>
      <TabDemo />
    </section>

    <!-- ── PageLoaderDemo ── -->
    <section class="components-demo__section">
      <h2 class="components-demo__title">
        VPageLoader
      </h2>
      <p class="components-demo__desc">
        A whole-page or in-box wait that holds back 150ms and hands its animation over.
      </p>
      <PageLoaderDemo />
    </section>

    <!-- ── StepperDemo ── -->
    <section class="components-demo__section">
      <h2 class="components-demo__title">
        VStepper
      </h2>
      <p class="components-demo__desc">
        Display mode, and navigation mode with v-model and a beforeNext guard.
      </p>
      <StepperDemo />
    </section>

    <!-- ── FilterBulkCopyDemo ── -->
    <section class="components-demo__section">
      <h2 class="components-demo__title">
        VFilterPopover, VBulkInput, VCopyButton
      </h2>
      <p class="components-demo__desc">
        Segmented filter groups, a single-or-list identifier field, and a copy button.
      </p>
      <FilterBulkCopyDemo />
    </section>

    <!-- ── ActionMenuDemo ── -->
    <section class="components-demo__section">
      <h2 class="components-demo__title">
        VActionMenu
      </h2>
      <p class="components-demo__desc">
        A keyboard-navigable action menu.
      </p>
      <ActionMenuDemo />
    </section>

    <!-- ── LightboxDemo ── -->
    <section class="components-demo__section">
      <h2 class="components-demo__title">
        VLightbox
      </h2>
      <p class="components-demo__desc">
        A full-size image or video preview.
      </p>
      <LightboxDemo />
    </section>

    <!-- ── BulkActionBarDemo ── -->
    <section class="components-demo__section">
      <h2 class="components-demo__title">
        VBulkActionBar
      </h2>
      <p class="components-demo__desc">
        A floating bar for a table selection.
      </p>
      <BulkActionBarDemo />
    </section>

    <!-- ── UnsavedChangesModalDemo ── -->
    <section class="components-demo__section">
      <h2 class="components-demo__title">
        VUnsavedChangesModal
      </h2>
      <p class="components-demo__desc">
        The controlled discard-changes dialog.
      </p>
      <UnsavedChangesModalDemo />
    </section>

    <!-- ── FileCardDemo ── -->
    <section class="components-demo__section">
      <h2 class="components-demo__title">
        VFileCard and VFileTypeIcon
      </h2>
      <p class="components-demo__desc">
        File and media tiles with previews, overlay actions, selection and a menu.
      </p>
      <FileCardDemo />
    </section>

    <!-- ── SideDockDemo ── -->
    <section class="components-demo__section">
      <h2 class="components-demo__title">
        VSideDock
      </h2>
      <p class="components-demo__desc">
        A non-modal panel docked to the right edge, collapsed to a strip.
      </p>
      <SideDockDemo />
    </section>
  </div>
</template>

<style scoped>
.components-demo {
  display: flex;
  flex-direction: column;
  gap: 2.5rem;
  padding: 2rem;
  max-width: 1400px;
}

.components-demo__section {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}

.components-demo__title {
  margin: 0;
  font-size: var(--ui-text-lg);
  font-weight: 600;
  color: var(--ui-foreground);
}

.components-demo__desc {
  margin: 0;
  font-size: var(--ui-text-base);
  line-height: 1.5;
  color: var(--ui-foreground-secondary);
}

.components-demo__hint {
  margin: 0;
  font-size: var(--ui-text-xs);
  color: var(--ui-foreground-muted);
}

.components-demo__error {
  margin: 0;
  font-size: var(--ui-text-base);
  color: var(--ui-danger);
}

.components-demo__row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.75rem;
}

.components-demo__stack {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}

.components-demo__grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
  gap: 1rem;
  align-items: start;
}

.components-demo__stat-skeleton {
  display: flex;
  flex-direction: column;
  gap: var(--ui-space-2xs);
}

.components-demo__workspace {
  width: 15rem;
  padding: var(--ui-space-sm);
  border: 1px solid var(--ui-border-subtle);
  border-radius: var(--ui-radius-lg);
  background-color: var(--ui-surface);
}

.components-demo__workspace--collapsed {
  width: auto;
  align-self: flex-start;
}

.components-demo__popover {
  padding: 0.75rem 1rem;
  font-size: var(--ui-text-base);
  color: var(--ui-foreground);
}

code {
  padding: 0.05rem 0.3rem;
  border-radius: var(--ui-radius-xs);
  background-color: var(--ui-surface-hover);
  /* Not inherited: a muted hint on the dark theme's hover surface is 4.0:1. */
  color: var(--ui-foreground-secondary);
  font-size: var(--ui-text-base);
}
</style>
