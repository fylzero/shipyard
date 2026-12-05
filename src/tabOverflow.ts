import type { Directive } from "vue";

/*
 * v-tab-overflow: a row of tabs that scrolls sideways the way Dispatch's tab
 * bar does. It never shows a scrollbar, an edge fades out while more tabs are
 * past it, a mouse wheel's up and down scrolls it sideways (trackpads already
 * do), and the active tab scrolls itself into view when it changes.
 *
 * The state lives in data attributes rather than classes, so Vue's own class
 * bindings on the element can't wipe it. The look is in styles.css, under
 * [data-tab-overflow].
 */

type Watcher = {
  update: () => void;
  wheel: (event: WheelEvent) => void;
  resize: ResizeObserver;
  mutations: MutationObserver;
};

const watchers = new WeakMap<HTMLElement, Watcher>();

/** The tab showing: the selected tab, or else a direct child marked active. */
function activeTab(row: HTMLElement): HTMLElement | null {
  return row.querySelector<HTMLElement>('[role="tab"][aria-selected="true"], :scope > .active');
}

export const vTabOverflow: Directive<HTMLElement> = {
  mounted(row) {
    row.setAttribute("data-tab-overflow", "");
    let shown: HTMLElement | null = null;

    const update = () => {
      row.toggleAttribute("data-more-left", row.scrollLeft > 1);
      row.toggleAttribute("data-more-right", row.scrollLeft + row.clientWidth < row.scrollWidth - 1);
    };

    const revealActive = () => {
      const tab = activeTab(row);
      if (tab && tab !== shown && row.scrollWidth > row.clientWidth) {
        tab.scrollIntoView({ block: "nearest", inline: "nearest" });
      }
      shown = tab;
    };

    const wheel = (event: WheelEvent) => {
      if (row.scrollWidth <= row.clientWidth || Math.abs(event.deltaY) <= Math.abs(event.deltaX)) return;
      event.preventDefault();
      const scale =
        event.deltaMode === WheelEvent.DOM_DELTA_LINE ? 16 : event.deltaMode === WheelEvent.DOM_DELTA_PAGE ? row.clientWidth : 1;
      row.scrollLeft += event.deltaY * scale;
    };

    /* Watches the row and each tab, so a tab growing or shrinking counts too. */
    const resize = new ResizeObserver(update);
    const observeTabs = () => {
      resize.disconnect();
      resize.observe(row);
      for (const child of Array.from(row.children)) resize.observe(child);
      update();
    };

    const mutations = new MutationObserver((records) => {
      if (records.some((record) => record.type === "childList")) observeTabs();
      revealActive();
    });
    mutations.observe(row, { childList: true, subtree: true, attributes: true, attributeFilter: ["class", "aria-selected"] });

    row.addEventListener("scroll", update, { passive: true });
    row.addEventListener("wheel", wheel, { passive: false });
    observeTabs();
    revealActive();
    watchers.set(row, { update, wheel, resize, mutations });
  },

  unmounted(row) {
    const watcher = watchers.get(row);
    if (!watcher) return;
    watcher.resize.disconnect();
    watcher.mutations.disconnect();
    row.removeEventListener("scroll", watcher.update);
    row.removeEventListener("wheel", watcher.wheel);
    watchers.delete(row);
  },
};
