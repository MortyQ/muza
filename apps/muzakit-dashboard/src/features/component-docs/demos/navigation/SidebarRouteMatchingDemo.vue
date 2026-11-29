<template>
  <p class="text-base text-foreground-secondary">
    A nav item can stay lit on routes it does not point at. <code>matchNested</code> keeps
    it active on any route nested under its named route (a details page or a tab);
    <code>activeOn</code> names extra routes, such as a sibling details page. An exact match
    wins, then <code>matchNested</code>, then <code>activeOn</code>. This dashboard builds its
    menu from route meta and has no nested route, so there is nothing to show live here; the
    rules are the <code>ui-sidebar-navigation</code> OpenSpec capability.
  </p>
</template>
