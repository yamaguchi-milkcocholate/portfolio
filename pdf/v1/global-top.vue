<!-- 全スライド共通のフッター（表紙は除く）。ノンブルは PDF のページ番号と一致する。
     グローバルレイヤーは特定のスライドに属さないため $page は使えない（常に undefined になる）。
     ページ番号はグローバルプロパティの $slidev.nav から取る。 -->
<template>
  <footer v-if="$slidev.nav.currentPage > 1" class="foot">
    <span>山口 哲平 — Portfolio 2026</span>
    <span class="pg">
      {{ String($slidev.nav.currentPage).padStart(2, '0') }} / {{ String($slidev.nav.total).padStart(2, '0') }}
    </span>
  </footer>
</template>
