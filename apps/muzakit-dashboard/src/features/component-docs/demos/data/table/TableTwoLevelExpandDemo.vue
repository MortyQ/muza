<script lang="ts" setup>
import { VTable, type Column, type ExpandableRow } from "@muzakit/ui";

const deptColumns: Column[] = [
  { key: "name", label: "Name / Department", width: "240px" },
  { key: "role", label: "Role", width: "180px" },
  { key: "location", label: "Location", width: "140px" },
  { key: "tasks", label: "Open Tasks", width: "110px", align: "right", format: { number: { type: "default" } } },
  { key: "salary", label: "Salary / Budget", width: "150px", align: "right", format: { currency: "USD" } },
  { key: "status", label: "Status", width: "120px", align: "center" },
];

const deptData: ExpandableRow[] = [
  {
    name: "Engineering", role: "Department", location: "Remote", tasks: 47, salary: 1820000, status: "Active",
    children: [
      {
        name: "Alice Johnson",
        role: "Frontend Engineer",
        location: "New York",
        tasks: 14,
        salary: 95000,
        status: "Active",
      },
      { name: "Bob Martinez", role: "Backend Engineer", location: "Remote", tasks: 9, salary: 102000, status: "Active" },
      { name: "David Chen", role: "DevOps", location: "San Francisco", tasks: 21, salary: 110000, status: "Active" },
      { name: "Frank O'Brien", role: "Tech Lead", location: "New York", tasks: 3, salary: 130000, status: "Active" },
    ],
  },
  {
    name: "Product", role: "Department", location: "Hybrid", tasks: 23, salary: 860000, status: "Active",
    children: [
      { name: "Clara Kim", role: "Product Designer", location: "Seoul", tasks: 3, salary: 88000, status: "On Leave" },
      { name: "Grace Lin", role: "Product Manager", location: "Remote", tasks: 11, salary: 115000, status: "Active" },
      { name: "Hiro Tanaka", role: "Data Analyst", location: "Tokyo", tasks: 5, salary: 92000, status: "Active" },
      { name: "Elena Vasquez", role: "UX Researcher", location: "Madrid", tasks: 4, salary: 78000, status: "Active" },
    ],
  },
  {
    name: "Sales", role: "Department", location: "Office", tasks: 62, salary: 1240000, status: "Active",
    children: [
      { name: "Marco Rossi", role: "Sales Executive", location: "Milan", tasks: 18, salary: 85000, status: "Active" },
      { name: "Anna Petrova", role: "Account Manager", location: "Berlin", tasks: 22, salary: 79000, status: "Active" },
      { name: "Tom Bradley", role: "Sales Manager", location: "London", tasks: 14, salary: 105000, status: "Active" },
      { name: "Lisa Park", role: "SDR", location: "Remote", tasks: 8, salary: 62000, status: "Inactive" },
    ],
  },
  {
    name: "Finance", role: "Department", location: "Office", tasks: 15, salary: 590000, status: "Active",
    children: [
      { name: "James Wilson", role: "CFO", location: "New York", tasks: 4, salary: 180000, status: "Active" },
      { name: "Mia Chen", role: "Controller", location: "New York", tasks: 7, salary: 115000, status: "Active" },
      { name: "Ethan Brown", role: "Analyst", location: "Remote", tasks: 4, salary: 72000, status: "Active" },
    ],
  },
];
</script>

<template>
  <VTable
    :columns="deptColumns"
    :data="deptData"
    :height="520"
    :toolbar="{
      enabled: true,
      title: 'Org Chart (2 levels)',
      subtitle: 'Click a department to expand',
      actions: { refresh: false, resetSort: false },
    }"
    :virtualized="false"
    expand-mode="auto"
  />
</template>
