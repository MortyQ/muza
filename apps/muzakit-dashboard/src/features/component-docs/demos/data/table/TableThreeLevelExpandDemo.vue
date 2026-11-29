<script lang="ts" setup>
import { VTable, type Column, type ExpandableRow } from "@muzakit/ui";

const orgColumns: Column[] = [
  { key: "name", label: "Name", width: "220px" },
  { key: "type", label: "Type", width: "130px" },
  { key: "lead", label: "Lead", width: "160px" },
  { key: "headcount", label: "Headcount", width: "110px", align: "right", format: { number: { type: "default" } } },
  { key: "budget", label: "Budget", width: "150px", align: "right", format: { currency: "USD" } },
  { key: "projects", label: "Projects", width: "100px", align: "right", format: { number: {} } },
  { key: "health", label: "Health", width: "110px", align: "center" },
];

const orgData: ExpandableRow[] = [
  {
    name: "Acme Corp",
    type: "Company",
    lead: "CEO: John Hart",
    headcount: 420,
    budget: 24000000,
    projects: 38,
    health: "Healthy",
    children: [
      {
        name: "Technology Division",
        type: "Division",
        lead: "CTO: Sarah Kim",
        headcount: 180,
        budget: 11000000,
        projects: 18,
        health: "Healthy",
        children: [
          {
            name: "Platform Team",
            type: "Team",
            lead: "Frank O'Brien",
            headcount: 32,
            budget: 2800000,
            projects: 5,
            health: "Healthy",
          },
          {
            name: "Mobile Team",
            type: "Team",
            lead: "Grace Lin",
            headcount: 24,
            budget: 2100000,
            projects: 4,
            health: "At Risk",
          },
          {
            name: "Infrastructure",
            type: "Team",
            lead: "David Chen",
            headcount: 18,
            budget: 1900000,
            projects: 3,
            health: "Healthy",
          },
          {
            name: "Security",
            type: "Team",
            lead: "Alice Johnson",
            headcount: 12,
            budget: 1200000,
            projects: 2,
            health: "Healthy",
          },
        ],
      },
      {
        name: "Product Division",
        type: "Division",
        lead: "CPO: Clara Kim",
        headcount: 90,
        budget: 6500000,
        projects: 12,
        health: "Healthy",
        children: [
          {
            name: "Core Product",
            type: "Team",
            lead: "Hiro Tanaka",
            headcount: 28,
            budget: 2400000,
            projects: 4,
            health: "Healthy",
          },
          {
            name: "Growth",
            type: "Team",
            lead: "Elena Vasquez",
            headcount: 20,
            budget: 1600000,
            projects: 5,
            health: "Healthy",
          },
          {
            name: "Design System",
            type: "Team",
            lead: "Bob Martinez",
            headcount: 14,
            budget: 1100000,
            projects: 3,
            health: "At Risk",
          },
        ],
      },
      {
        name: "Go-to-Market Division",
        type: "Division",
        lead: "CMO: Marco Rossi",
        headcount: 150,
        budget: 6500000,
        projects: 8,
        health: "At Risk",
        children: [
          {
            name: "Marketing",
            type: "Team",
            lead: "Anna Petrova",
            headcount: 45,
            budget: 2200000,
            projects: 3,
            health: "Healthy",
          },
          {
            name: "Sales",
            type: "Team",
            lead: "Tom Bradley",
            headcount: 65,
            budget: 2800000,
            projects: 3,
            health: "At Risk",
          },
          {
            name: "Customer Success",
            type: "Team",
            lead: "Lisa Park",
            headcount: 40,
            budget: 1500000,
            projects: 2,
            health: "Healthy",
          },
        ],
      },
    ],
  },
];

const orgTotal: Record<string, unknown> = {
  name: "TOTAL",
  headcount: 420,
  budget: 24000000,
  projects: 38,
};
</script>

<template>
  <VTable
    :columns="orgColumns"
    :data="orgData"
    :height="560"
    :toolbar="{
      enabled: true,
      title: 'Org Structure (3 levels)',
      subtitle: 'Company → Division → Team',
      actions: { refresh: false, resetSort: false },
    }"
    :total-row="orgTotal"
    :virtualized="false"
    expand-mode="auto"
  />
</template>
