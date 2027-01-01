export interface ChangelogRelease {
  version: string;
  date: string;
  notes: string[];
}

export const CHANGELOG: ChangelogRelease[] = [
  {
    version: "1.23.7",
    date: "January 1, 2027",
    notes: [
      "History no longer opens a separate tab in the tab bar — the History button in the top-right now serves directly as its tab, matching Change Log and Settings.",
    ],
  },
  {
    version: "1.23.6",
    date: "January 1, 2027",
    notes: [
      "Added an accent underline to active tabs, Change Log, History, and Settings in the title bar, preserving the top group-color accent on colored repository tabs.",
    ],
  },
  {
    version: "1.23.5",
    date: "December 27, 2026",
    notes: [
      "Change Log and Settings no longer open separate tabs in the tab bar — the version number and gear icon in the top-right now serve directly as their tabs.",
    ],
  },
  {
    version: "1.23.4",
    date: "December 27, 2026",
    notes: [
      "Sharpened the macOS app icon for Command-Tab and Dock: every icon size is now rendered directly from native vectors with larger optical scale, crisp luminous shading, and a tighter shadow.",
    ],
  },
  {
    version: "1.23.3",
    date: "December 27, 2026",
    notes: [
      "Redesigned the macOS app icon to feature the simplified Shipyard glyph over the RazorKode dark teal ambient gradient.",
      "Updated the About Shipyard dialog to display the simplified icon.",
    ],
  },
  {
    version: "1.23.2",
    date: "December 22, 2026",
    notes: [
      "Populated the macOS About Shipyard dialog with the proper application icon, copyright notice, MIT license info, and website link.",
    ],
  },
  {
    version: "1.23.1",
    date: "December 18, 2026",
    notes: [
      "Added an About card with the app icon to Settings › General and moved the GitHub link out of the top-right title bar into it, matching Airwave.",
      "Updated the Toast position picker in Settings › Appearance to match Airwave's compact 3×3 tile grid.",
      "Capped Settings and Change Log to a centered max width (52rem) matching Lockshot and sibling apps, while keeping History at full width.",
      "Cleaned up the transparent app icon edges, bold dark outlines, shortened p and y descenders, and unified star bar so the icon renders crisply on light backgrounds.",
    ],
  },
  {
    version: "1.23.0",
    date: "December 4, 2026",
    notes: [
      "Settings › Appearance has a new Toast position setting. Pick any of nine spots in the window, from the corners to the center, for messages like “Copied” to pop up; choosing one shows a sample there. Toasts still start at the bottom left.",
      "The Commits list shows only the branch you have checked out. It used to mix in the newest commits from every branch, tag, and remote, which could push your own branch's history out of the list. Commit search looks only on that branch too, though a full commit hash still finds a commit on any branch.",
      "The Commits list loads older commits as you scroll, instead of stopping at 400, so you can go back to your branch's first commit. If scrolling doesn't load them, use the Load older commits button at the bottom of the list.",
      "Search covers your whole branch. Press Enter past the last match on screen, or click an older match, and Shipyard loads the list down to that commit and highlights it.",
      "The Branches and Tags tabs count what they're showing. With Remote picked, the number next to the tab is the remote's branches or tags instead of your local ones.",
      "When there are more tabs than fit, the tab bar no longer shows a scrollbar, matching Dispatch. An edge fades out while more tabs are past it, a mouse wheel scrolls the tabs sideways, and the tab you switch to scrolls into view clear of the fade. The view tabs under a repository work the same way when the window is too narrow for them.",
    ],
  },
  {
    version: "1.22.2",
    date: "November 28, 2026",
    notes: [
      "Settings cards have the same space above their first setting as below their last, instead of extra room at the top.",
    ],
  },
  {
    version: "1.22.1",
    date: "November 25, 2026",
    notes: [
      "On Windows, the Shipyard installer is now signed by RazorKode LLC, so Windows names RazorKode LLC as the publisher instead of an unknown one. For a little while after a new release, SmartScreen may still say Windows protected your PC; click More info, then Run anyway.",
    ],
  },
  {
    version: "1.22.0",
    date: "November 25, 2026",
    notes: [
      "Shipyard checks for updates on its own: when it starts and every few hours after. When a new version is ready, the update icon appears in the tab bar and Shipyard asks whether to install it. Nothing installs without your OK.",
      "If an update turns up while Shipyard is in the background, you get a system notification, and the install prompt opens when you come back to it.",
      "An update found while you're working doesn't interrupt you. The tab bar icon appears right away, and the prompt waits until you next come back to the window.",
      "Turn this off with Check for updates automatically in General settings. Check for Updates… in the menu still works either way.",
      "Later is remembered across restarts. Automatic checks wait a day before asking about that version again, while Check for Updates… always asks.",
    ],
  },
  {
    version: "1.21.13",
    date: "November 24, 2026",
    notes: [
      "On the Repositories page, the countdown to the next auto-fetch now sits inside the Fetch button, after its label, instead of beside it. Hover over the button to see the full countdown and when the last fetch ran.",
    ],
  },
  {
    version: "1.21.12",
    date: "November 23, 2026",
    notes: [
      "On macOS, Shipyard has a refreshed icon in the Dock and the Command-Tab switcher. It now shows as a proper rounded square on the latest macOS, instead of shrunk inside a gray tile with thin lines along its edges.",
    ],
  },
  {
    version: "1.21.11",
    date: "November 23, 2026",
    notes: [
      "On macOS, the Shipyard icon in the Dock and the Command-Tab switcher now follows the system's rounded-square shape exactly, so the thin lines along its top and bottom edges are gone.",
    ],
  },
  {
    version: "1.21.10",
    date: "November 23, 2026",
    notes: [
      "On the Repositories page, Add repository, Clone repository, New group, the filter, and Sort A–Z moved up beside the logo, lined up with its wordmark, with Fetch, Pull, and Delete merged branches in a row above the filter. The list now starts right under the logo instead of below an empty band.",
    ],
  },
  {
    version: "1.21.9",
    date: "November 23, 2026",
    notes: [
      "On macOS, Shipyard has a new icon in the Dock and the Command-Tab switcher, so it's easier to tell apart from Dispatch, Lockshot, and Recon at a glance. The logo inside the app and everywhere else is unchanged.",
    ],
  },
  {
    version: "1.21.8",
    date: "November 23, 2026",
    notes: [
      "The GitHub link and the version number moved from the bottom of the window into the tab bar, next to the settings gear, and the bar along the bottom is gone, giving the panes that space back. Click the version to open the Change Log, as before. The countdown to the next auto-fetch now sits beside the Fetch button on the Groups page; hover over it to see when the last fetch ran.",
    ],
  },
  {
    version: "1.21.7",
    date: "November 23, 2026",
    notes: [
      "On macOS, the close, minimize, and zoom buttons sit at the left of the tab bar instead of in a separate title bar above it, matching Lockshot and Recon. Drag empty space in the tab bar to move the window, or double-click it to zoom. In full screen the tabs start at the left edge.",
    ],
  },
  {
    version: "1.21.6",
    date: "November 22, 2026",
    notes: [
      "Toast messages use a solid green or red background that looks the same in light and dark themes, matching Lockshot and Recon.",
      "In the light theme, the logo on the Repositories screen sits on its dark rounded tile, so it no longer shows rough dark edges and pale lettering on the light background.",
    ],
  },
  {
    version: "1.21.5",
    date: "November 20, 2026",
    notes: [
      "Delete merged branches asks for confirmation in a Shipyard dialog instead of a plain system message. Branches show as a list grouped by repository, and the Delete button says how many it will remove. The force delete follow-up looks the same.",
    ],
  },
  {
    version: "1.21.4",
    date: "November 19, 2026",
    notes: [
      "On macOS 26 and later, the app icon fills its rounded square on a dark olive background instead of sitting on a plain grey tile in the Dock, Finder, and Launchpad.",
    ],
  },
  {
    version: "1.21.3",
    date: "November 19, 2026",
    notes: [
      "On the Repositories screen, the Fetch, Pull, and Delete merged branches buttons line up with the Shipyard name in the logo instead of sitting beside the middle of it.",
    ],
  },
  {
    version: "1.21.2",
    date: "November 19, 2026",
    notes: [
      "Right-clicking somewhere without its own menu no longer shows the Reload and Inspect Element menu. Text fields still have their usual cut, copy, and paste menu.",
      "A repository's tab shows its label next to the name, the same as on the Repositories screen.",
    ],
  },
  {
    version: "1.21.1",
    date: "November 19, 2026",
    notes: [
      "Shipyard has a new app icon: the raccoon at a laptop in a shipyard, with the Shipyard name and branch mark underneath.",
      "The logo at the top of the Repositories screen is bigger and no longer has the name written next to it, since the name is part of the logo now.",
    ],
  },
  {
    version: "1.21.0",
    date: "November 18, 2026",
    notes: [
      "The Repositories screen has a Delete merged branches button next to Fetch and Pull. It does what Delete merged branches at the bottom of the Branches tab does, for every repository at once. It shows what it found, grouped by repository, and asks once before deleting. If Git won't safely delete some of them, it asks once at the end whether to force delete them all, not once per repository.",
      "In the Pull dialog, the Specify field works like the one in Checkout. It's empty and ready to type in as soon as the dialog opens, and typing picks Specify.",
    ],
  },
  {
    version: "1.20.0",
    date: "November 14, 2026",
    notes: [
      "Shipyard has a light theme. Choose System, Light, or Dark under Theme in the new Appearance settings. System, the default, follows your computer's light or dark appearance and switches with it. The window's title bar, the terminal, the commit graph, and the settings editors follow the theme too.",
      "The diff and terminal font and size settings moved from General to Appearance.",
      "The Update available dialog just shows the new version and the one you have, without the list of downloads for every platform.",
      "Branches that share a prefix, like task/ or bug/, are grouped under a collapsible row in the Branches tab. Click the row to show or hide them. Prefixes nest, so feature/auth/login sits under feature/ and then auth/. A prefix with only one branch stays a plain row. Each repository remembers which groups you opened.",
      "A group shows how many branches it holds, and how many are already merged.",
      "Groups also appear in the Remote view. While you type in the filter field, the list goes flat so no match hides in a closed group.",
      "You can pin branches to the top of the Branches tab. Hover a branch and click the pin, or right-click it and choose Pin to top. develop, main, and master are pinned by default, and unpinning one stays unpinned.",
      "Pinned branches come first in the branch menu in the toolbar and in the branch pickers in the Merge and New branch dialogs. In the Remote view, a remote branch with a pinned name moves to the top next to the default branch.",
      "Collapsing a group removes its branches from your selection, so Delete selected only deletes branches you can see.",
      "In the Checkout dialog on the Repositories screen, the branch field is ready to type in as soon as the dialog opens. Typing in it picks Specify for you, and Enter checks out. The fallbacks are summarized on one line, with Edit to change them.",
      "In the Pull dialog on the Repositories screen, the Specify field is always shown. Typing in it picks Specify.",
      "When you open a commit, click its short SHA above the file list to copy the full SHA. Right-click the commit's title to open the same menu as in the graph.",
    ],
  },
  {
    version: "1.19.1",
    date: "November 6, 2026",
    notes: [
      "Fixed Create pull request… and other links to your host opening the wrong address when origin uses SSH over port 443, such as ssh.bitbucket.org, ssh.github.com, or altssh.gitlab.com. They now open bitbucket.org, github.com, or gitlab.com.",
    ],
  },
  {
    version: "1.19.0",
    date: "October 26, 2026",
    notes: [
      "Shipyard now runs on Windows 10 and 11. Download the installer for x64 or ARM64 from the README or the release page. It installs for your user account without asking for administrator rights, and Help → Check for Updates… keeps it current. The installer isn't code-signed yet, so if SmartScreen warns about it, click More info, then Run anyway.",
      "On Windows, Shipyard uses Git for Windows, from your PATH or its usual install folder, and runs it without flashing console windows.",
      "On Windows, Open in File Explorer and Show in File Explorer use File Explorer, the terminal panel starts PowerShell, and conflicted files open in Cursor, VS Code, Zed, Sublime Text, or PhpStorm from your PATH or the editor's usual install folder.",
    ],
  },
  {
    version: "1.18.0",
    date: "October 26, 2026",
    notes: [
      "Shipyard now runs on Linux. Download the AppImage, .deb, or .rpm for x64 or ARM64 from the README or the release page. Help → Check for Updates… keeps each one current, and the .deb and .rpm ask for your password to install an update.",
      "On Linux, Open in File Manager and Show in File Manager use your desktop's file manager, and conflicted files open with the editor's command, such as code for VS Code or subl for Sublime Text. System default uses your desktop's default app for the file type.",
    ],
  },
  {
    version: "1.17.0",
    date: "October 25, 2026",
    notes: [
      "The Tags tab now has Local and Remote buttons and a filter field, just like the Branches tab. Type part of a tag name, its message, or a commit SHA to narrow the list, or press Command-F to jump to the field.",
      "Tags you create in Shipyard can now be published. Click Publish on a tag to push it to the selected remote. Shipyard asks first, because pushing a tag can start release automation on the server.",
      "Local tags that aren't on the remote yet show a Not published label, and the line above the list tells you how many there are.",
      "Publishing never replaces a tag on the server. If the remote already has a different tag with the same name, the tag shows Differs and Publish is turned off.",
      "The Remote view lists the tags on the server. Tags you don't have yet show Not fetched, and you can click Fetch to download just that tag. Fetch never replaces a local tag with the same name.",
      "Delete in the Remote view removes a tag from the server for everyone. Your local copy is kept.",
      "Fixed deleting a tag that has the same name as a branch.",
    ],
  },
  {
    version: "1.16.0",
    date: "October 25, 2026",
    notes: [
      "The Repositories screen has a search field next to Expand, Collapse, and Sort A–Z once you have six or more repositories. Type part of a repository name, label, or group name to filter the list, or press Command-F to jump to it.",
      "Each word you type has to match, so typing a group name and a repository name finds that repository inside that group. Typing just a group name shows the whole group.",
      "While you're searching, groups with matches open on their own, and groups without matches are hidden. Your groups go back to how you left them when you clear the search.",
      "Dragging to reorder is turned off while you're searching. Fetch and Pull in the toolbar still act on every repository, not just the ones that match.",
      "When there isn't room for the whole toolbar, the Expand, Collapse, Sort, Fetch, and Pull buttons move to a second line.",
      "The Commits tab has a search field above the graph. Type a full or partial commit SHA, or words from a commit message, to find commits on any branch. Press Command-F to jump to it.",
      "Matching commits are highlighted in the graph and the rest are dimmed. Press Enter or Shift-Enter, or use the arrow buttons, to move between matches. Press Command-Enter to open the current match.",
      "Matches older than the commits shown in the graph appear in a list under the search field. Click one to see its details.",
      "Press Escape to clear the search.",
    ],
  },
  {
    version: "1.15.0",
    date: "October 13, 2026",
    notes: [
      "Repos inside a group now have their own Fetch, Pull, and Checkout buttons, just like standalone repos. Use them to act on one repo without touching the rest of the group.",
      "Pull and Checkout on a grouped repo start from the group's saved pull branch and checkout fallbacks. Changing them there only affects that repo and doesn't update the group's settings.",
      "While a group is fetching, pulling, or checking out, its repo buttons are turned off. While a single repo in a group is busy, the group's buttons are turned off until it finishes.",
      "Repository rows keep the same height while fetching, pulling, or checking out, so the list no longer shifts when the progress label appears.",
      "Hovering either half of the Pull button now outlines that whole half. Before, the left half was missing its right edge.",
      "Buttons now share one hover style across the app: a light tint with a brighter border, matching the buttons on the Repositories screen.",
    ],
  },
  {
    version: "1.14.0",
    date: "October 13, 2026",
    notes: [
      "Drag a repository tab left or right to reorder it. The tab you're dragging becomes the active one.",
      "Only repository tabs can be moved. The Groups, History, Settings, and Change Log tabs stay where they are.",
    ],
  },
  {
    version: "1.13.0",
    date: "October 9, 2026",
    notes: [
      "Right-click a branch and choose Copy branch name. Copy is always there, including on the branch you're already on, and on the branch shown for each repository.",
      "Right-click a local branch, a remote branch, or a tag to copy that name.",
      "Branch names in the dropdown, and names in the branch and tag lists, no longer highlight a single word when you right-click them.",
    ],
  },
  {
    version: "1.12.0",
    date: "October 5, 2026",
    notes: [
      "Right-click a branch in the branch dropdown and choose Create pull request… to open your host's new pull request page in the browser. It works with GitHub, GitLab, and Bitbucket, and doesn't need a sign-in or token.",
      "Create pull request… shows for branches that exist on origin. Branches marked Local need to be pushed first.",
      "Add repository is now the first button on the dashboard. New group moved after Clone repository.",
      "Branches and Remotes are now one Branches tab. Switch between Local and Remote at the top. Each repo remembers which one you used last.",
      "The branch filter is shared between Local and Remote, so you can type a name once and flip between them. Command-F still jumps to it.",
    ],
  },
  {
    version: "1.11.0",
    date: "October 3, 2026",
    notes: [
      "Right-click a branch in the branch dropdown for Pull and Merge into current branch.",
      "Pull shows when the branch is behind its remote. On a branch you don't have checked out, it fetches and fast-forwards the branch without switching to it. If that branch also has local commits, Pull is turned off and explains why.",
      "Merge into current branch opens Merge local branch with the branch you right-clicked as From and the branch you're on as Into.",
      "Shift-F10 opens the menu for the highlighted branch. Escape closes it and leaves the branch dropdown open.",
      "The branch pickers in Merge local branch, Sync, and New branch are now searchable dropdowns like the one in the toolbar. They show the Current, Local, and ahead or behind badges, and you can start typing to filter.",
      "Toasts moved to the bottom-left corner, above the status bar, so they no longer cover the toolbar. Hovering over a toast keeps it open. Clicking the toast itself no longer does anything, so it can't catch a click meant for a button underneath. Use View details or the close button instead.",
      "Checking out a branch, fetching a single repo, and picking the branch you're already on no longer show a toast, since the branch name and status already update. Failures still show one.",
      "New System notifications setting in General. The default, In background, sends results to macOS Notification Center when Shipyard isn't the active app, and the toast waits until you switch back. You can also choose Always or Never.",
      "Repos inside a group now have Edit repository in their row menu, so you can give them a label. Their color still comes from the group.",
    ],
  },
  {
    version: "1.10.1",
    date: "September 30, 2026",
    notes: [
      "Check for Updates moved from Settings to the top-right of the Change Log. It shows Update to vX.Y.Z once a newer build is found.",
      "The release you're running is marked Current in the Change Log.",
    ],
  },
  {
    version: "1.10.0",
    date: "September 30, 2026",
    notes: [
      "You can select several files in the unstaged or staged list. Cmd-click adds or removes a file, Shift-click selects a range, and Escape clears the selection. Clicking a file on its own still opens its diff.",
      "Right-click a selection to stage or unstage, ignore, stash, discard, or delete all of those files at once. Stashing several files puts them in one stash instead of one per file.",
      "Discard and delete ask once for the whole selection and list the files. If one file can't be discarded or deleted, Shipyard stops there and says how many were already done.",
      "The unstaged and staged lists each keep their own selection, so a file with both staged and unstaged changes is only acted on in the list you picked it from.",
      "Click a stash to preview it without applying it. Its files show in the right panel, and clicking one opens its diff. Untracked files saved in the stash are listed too.",
    ],
  },
  {
    version: "1.9.1",
    date: "September 30, 2026",
    notes: [
      "Text fields no longer capitalize the first letter as you type. Commit titles and descriptions, tag names and messages, branch names, stash messages, remotes, clone paths, and search fields keep the case you type.",
      "Git name and email, group names, repo labels, and custom font names do the same.",
      "Stash file in the right-click menu now asks for a name, like stashing all changes does. The name starts as the file's path, so you can tell file stashes apart instead of seeing the same \"WIP on\" name for each one.",
    ],
  },
  {
    version: "1.9.0",
    date: "September 29, 2026",
    notes: [
      "Groups and ungrouped repos now share one list on the dashboard, so you can drag them into any order, like a repo between two groups.",
      "To take a repo out of a group, drop it in the gap between entries or on the top half of a group's header. Dropping it lower on a group puts it inside. The separate drop area at the top is gone.",
      "Sort A–Z on the dashboard sorts groups and ungrouped repos together by name.",
      "New groups appear at the top of the dashboard.",
    ],
  },
  {
    version: "1.8.3",
    date: "September 29, 2026",
    notes: [
      "Shipyard is now open source under the MIT license. You can use, change, share, and sell it with no restrictions beyond keeping the copyright notice.",
      "Building Shipyard from source now uses Bun instead of npm. The README has the updated setup steps.",
    ],
  },
  {
    version: "1.8.2",
    date: "September 28, 2026",
    notes: [
      "Shipyard is now licensed under the Functional Source License (FSL-1.1-MIT). You can use, change, and share it freely, including at work, but not sell it as a competing product. Each release becomes MIT two years after it comes out.",
    ],
  },
  {
    version: "1.8.1",
    date: "September 26, 2026",
    notes: [
      "Clone repository accepts SSH addresses like git@github.com:owner/repo.git as well as HTTPS URLs.",
      "Cloning over SSH no longer fails the first time you clone from a host. Shipyard trusts the host and remembers it, but still refuses if a known host's key has changed.",
      "If the host rejects your SSH key, the error explains how to fix it: load the key into your SSH agent with ssh-add and add it to your account on the host.",
    ],
  },
  {
    version: "1.8.0",
    date: "September 26, 2026",
    notes: [
      "Repos can be dragged into, out of, and between groups. Drop a repo on another group's list or its header to move it there, or drag it to the top of the dashboard to take it out of its group.",
      "Collapsed and empty groups accept drops too. When there are no ungrouped repos, a drop area appears at the top while you drag.",
      "Repos can't be moved between groups while a fetch, pull, or checkout is running on either one. Reordering inside a group still works.",
      "An empty group shows No repositories yet with an Add one link instead of just its header.",
    ],
  },
  {
    version: "1.7.0",
    date: "September 26, 2026",
    notes: [
      "The dashboard has a Clone repository button next to Add repository. Paste a URL, pick where to put it, and Shipyard clones the repo and adds it to your list.",
      "The folder name fills in from the URL, and the location starts next to the repo you added most recently, or your home folder. Both can be changed before cloning.",
      "If the clone fails, git's error is shown in the dialog so you can fix the URL or folder and try again.",
    ],
  },
  {
    version: "1.6.2",
    date: "September 25, 2026",
    notes: [
      "The diff viewer hides git's header lines like diff --git, index, and the @@ ranges. Chunks of a file are separated by a thin bar instead.",
      "Renames, file mode changes, and binary files are shown as a short note above the diff, since those details used to live in the hidden header lines.",
      "Deleted or added lines that start with -- or ++, like SQL comments, now show up correctly in the diff instead of being mistaken for header lines.",
    ],
  },
  {
    version: "1.6.1",
    date: "September 24, 2026",
    notes: [
      "The Tags page has a header bar like the Remotes page, with New tag on the right.",
      "File History shows its filter field right away instead of a File History title and a search button.",
    ],
  },
  {
    version: "1.6.0",
    date: "September 24, 2026",
    notes: [
      "Repo views are now tabs: Commits, Branches, Remotes, Tags, and Stashes, with Terminal at the far right. Commits opens by default.",
      "Fetch, Pull, and Push moved to the top right, next to the repo name, so the header takes up one row instead of two.",
      "The terminal fills the whole area like the other tabs and keeps running when you switch away. It no longer has a Close button.",
      "The right panel always stays open, with Changes and File History as tabs at the top. Changes is selected by default.",
      "The Terminal height setting is gone now that the terminal fills its tab.",
    ],
  },
  {
    version: "1.5.0",
    date: "September 24, 2026",
    notes: [
      "A new Remotes page lists every remote on a repo, like origin and upstream. Pick one to see its branches, and add, rename, change the URL of, or remove remotes from the same page.",
      "Keep a fork up to date: pick a branch on upstream, choose Merge into, and Shipyard fast-forwards your local branch, then pushes it to your fork. If your branch has its own commits, it asks before making a merge commit.",
      "Remote branches show which local branch tracks them and how many commits each side is ahead or behind. Checkout makes a local tracking branch, and Delete removes a branch from the server after you confirm. The remote's default branch can't be deleted.",
      "Fetch now fetches every remote, not just origin, so upstream branches stay current too.",
      "The dashboard updates as soon as git changes a repo outside Shipyard. Checking out a branch, committing, tagging, or fetching from the terminal shows up right away instead of at the next auto-fetch.",
      "Tags and branch switches made outside Shipyard show up in an open repo tab again. Repos added through a symlinked path, like /tmp, were missing every change.",
      "Linked git worktrees pick up branch, tag, and commit changes. Their HEAD and refs live in the main repo's git folder, which Shipyard was not watching.",
      "The Branches page has a search field. Type part of a name to filter the list, or press Command-F to jump to it. Delete selected only removes branches that match the search.",
      "A pull where every repo succeeds no longer pops open the output window. The toast has a View details button when there is output to read. The window still opens by itself when a pull fails.",
      "The commit window has a Commit all button that stages every changed file, including untracked files, and commits in one step. With nothing staged it replaces the old Stage a file to commit dead end. It is hidden while any file has conflicts.",
      "Dragging to select text in a dialog or the output window no longer closes it when the mouse is released outside. Clicking outside still closes it.",
      "Pull works on a branch that was pushed without tracking set up. Shipyard links it to the matching origin branch instead of failing with There is no tracking information for the current branch.",
      "Pushing a new branch sets up tracking, so later pulls and pushes go to the same origin branch.",
      "When a push is rejected because the remote has commits you don't have, Shipyard explains why and offers Pull, then push. It never force pushes.",
      "Pulling a branch that has diverged from the remote merges the remote commits when pull.rebase and pull.ff are not set, instead of stopping with Need to specify how to reconcile divergent branches.",
    ],
  },
  {
    version: "1.4.0",
    date: "September 24, 2026",
    notes: [
      "Discard changes is in the right-click menu for unstaged and staged files. Discarding a staged file keeps its unstaged edits, and Shipyard refuses instead of overwriting edits that sit next to the staged ones.",
      "Right-clicking a file in the unstaged or staged list selects it and opens its diff, without closing a diff that is already open.",
      "Right-clicking a file name no longer highlights the word under the cursor.",
    ],
  },
  {
    version: "1.3.1",
    date: "September 23, 2026",
    notes: [
      "macOS downloads are signed with a Developer ID and notarized by Apple, so installing Shipyard no longer shows the unidentified developer warning.",
    ],
  },
  {
    version: "1.3.0",
    date: "September 22, 2026",
    notes: [
      "The branch switcher always shows a search field, so the menu stays the same shape and long branch lists can be filtered.",
      "Auto-fetch interval stays in Settings. The status bar shows the next fetch, and hovering it shows the last fetch.",
      "Check for updates is back in Settings. A newer build uses the same install confirmation as launch.",
    ],
  },
  {
    version: "1.2.0",
    date: "September 22, 2026",
    notes: [
      "New branch asks which local branch to start from. The current branch is selected by default, and the new branch is checked out from that tip.",
      "Branch action buttons on the current or selected row use a stronger outline so they stay visible.",
    ],
  },
  {
    version: "1.1.2",
    date: "September 21, 2026",
    notes: [
      "Stage, unstage, and discard no longer freeze the window. File watching was reloading the commit graph for index updates, and status was writing the index again, so each click ran that work twice.",
    ],
  },
  {
    version: "1.1.1",
    date: "September 19, 2026",
    notes: [
      "Branches view no longer marks a brand-new local branch as Merged just because it still points at origin/main. Delete merged uses that same leftover list.",
    ],
  },
  {
    version: "1.1.0",
    date: "September 19, 2026",
    notes: [
      "1.0.1 through 1.0.8 were feature releases, not patches. From here on we follow semantic versioning: patch for fixes, minor for features, major for breaking changes.",
      "General settings pick the font and size for file diffs and the repository terminal, including a custom family name.",
      "History can pause recording so new git commands stay off the log until you resume.",
      "Open-repo fetch, pull, and other progress sits on the name row so the toolbar buttons stay put.",
      "Right-click a commit in the graph to check it out, create a branch or tag there, cherry-pick, revert, or copy its SHA or remote link. Command-click or Shift-click selects several commits for cherry-pick or revert.",
      "Merge a local branch into another from the branch switcher or a row in Branches. Checkout switches to the target first when needed, and conflicts use the existing resolve, continue, and abort flow.",
      "New branch and Merge into live in the branch switcher so the action bar stays Fetch, Pull, Push, and the view toggles.",
      "The branch switcher marks local-only branches and shows ahead or behind counts when a branch is out of date with its remote.",
    ],
  },
  {
    version: "1.0.8",
    date: "September 18, 2026",
    notes: [
      "Refresh is now Fetch on repository and group actions, with Auto-fetch and Last fetch matching that wording. The button uses a cloud-down icon and sits before Pull. Open repositories have Fetch on the toolbar too.",
      "Repository rows can open the origin remote in a browser or open the folder in Finder.",
      "Open repositories watch the working tree and git metadata, so staged, unstaged, and File History lists update when files change in another app.",
      "File History no longer keeps a renamed or deleted file under its old name.",
      "Tags view on the repo toolbar lists local tags. New tag creates a lightweight or annotated tag on HEAD or a commit you specify; Delete removes it.",
      "Hover a diff line in Changes or File History to highlight it and see git blame for that line.",
      "Commit opens when the working tree has changes, even if nothing is staged. Close keeps the title and description for that repository until you commit; a mark on the button shows when a draft is waiting.",
      "Right-click or Control-click a staged or unstaged file to stage or unstage it, ignore it, stash it, open it in the chosen editor, show it in Finder, copy its path, or delete it.",
      "Hover a commit date in the graph to see the full date and time.",
      "Command-click or Shift-click branches to select them, then Delete selected in the footer. Current, develop, main, and master stay unselected.",
    ],
  },
  {
    version: "1.0.7",
    date: "September 17, 2026",
    notes: [
      "When a branch is ahead of its remote, Undo unpushed on the repo toolbar soft-resets those local commits and keeps the changes staged.",
    ],
  },
  {
    version: "1.0.6",
    date: "September 17, 2026",
    notes: [
      "File History on the repo toolbar opens a project file tree in the same right-hand pane as Changes. Folders expand on click, with search and collapse-all.",
      "File tree search treats spaces as wildcards.",
      "Gitignored files and folders appear muted. Ignored directories are listed without expanding their contents.",
      "Click a file to see its commit history. Click a commit to open that file’s diff on the left.",
      "File history diffs follow a file through renames, so commits from before a move still show their changes. A small colored marker sits below the first commit when the file was added, and between commits when it was moved, renamed, or copied.",
    ],
  },
  {
    version: "1.0.5",
    date: "September 17, 2026",
    notes: [
      "Pull toasts stay short. Git output opens in the scrollable command window only when there is more than a one-line result; Already up to date stays toast-only.",
    ],
  },
  {
    version: "1.0.4",
    date: "September 16, 2026",
    notes: [
      "Commit can amend the last commit. The checkbox fills in that message; a warning appears if it is already on the remote.",
      "Repository rows sit the branch icon closer to the branch name.",
      "Push and pull progress on an open repo sits after Push, with the branch badge and a spinner.",
      "When a pull leaves merge or rebase conflicts, the files list shows them with Open in the chosen editor, Mark resolved, Continue, and Abort. Repository rows show a conflict count.",
      "General settings pick the editor used on conflicted files, or the system default. The button uses that name. The editor list is shorter and sorted A–Z after System default.",
      "Git settings edit your global git config: name, email, default branch, pull.rebase, checkout.defaultRemote, and the config file itself.",
      "The repository terminal pane can be resized vertically. The height is saved in settings.",
      "Reset buttons restore the default files pane width and terminal height in General settings.",
      "File list paths stay left-aligned; only the directory portion truncates when space is tight.",
      "Expand and Collapse in the repositories toolbar are hidden until at least one group exists.",
    ],
  },
  {
    version: "1.0.3",
    date: "September 16, 2026",
    notes: [
      "Optional active hours for auto-refresh in Schedule settings. Off by default; Business (8am–6pm) and Personal (6am–11pm) presets, or custom times. Automatic fetches pause outside the window.",
      "Pull next to Refresh pulls the current branch for every standalone and grouped repository.",
      "Terminal on the open-repo toolbar opens a shell in the bottom half of the graph, branches, or stashes view, started in that repository.",
    ],
  },
  {
    version: "1.0.2",
    date: "September 15, 2026",
    notes: [
      "Branches view lists names immediately, then fills Merged/Partial in place. The list stays in the same order, and a spinner shows while leftover work is still being checked.",
      "Delete merged reuses that list and removes leftovers in one git call.",
    ],
  },
  {
    version: "1.0.1",
    date: "September 15, 2026",
    notes: [
      "Check for Updates in Settings, the Shipyard menu, or automatically on launch. Newer builds download from GitHub Releases and install in place.",
      "A green update button appears in the tab bar when a newer build is available.",
      "Settings has a left-hand menu: Updates, then General, Window, and the JSON file. The settings icon opens General.",
    ],
  },
  {
    version: "1.0.0",
    date: "September 15, 2026",
    notes: [
      "GitHub icon in the status bar opens the public repository.",
      "First official release.",
      "Click a commit in the graph to see the files it changed and open a diff.",
      "Stashes view on the repo toolbar to apply, pop, or drop saved changes. Stash working-tree changes from the files pane or that view.",
      "Branches view has checkout and rename buttons on each local branch.",
      "Settings tab has preferences for auto-refresh, diff layout, files pane width, and window size and position. Open settings.json from the top-right icon to edit, export, or import the full file.",
      "App data lives in settings.json. An existing groups.json is migrated on launch.",
      "Drag handles reorder group repos, standalone repos, or the groups themselves. Sort A–Z in the repositories toolbar sorts groups and standalone repos; the group menu sorts that group’s repos.",
      "Standalone repositories are spaced like groups, with a color and optional label from the row menu. Each row has pull, checkout, and refresh.",
      "Pull on groups, standalone repos, and the open-repo toolbar runs the current branch. The caret opens the existing branch-options modal.",
      "Repository rows and open repo tabs show a repo icon.",
      "Checking out a branch from the Branches view updates the current branch immediately.",
      "Open-repo toolbar is two lines: identity on top, git actions and view toggles below.",
      "Branches view marks leftover work as Merged or Partial, and delete-merged asks before force-deleting branches git will not remove safely.",
    ],
  },
  {
    version: "0.2.0",
    date: "September 14, 2026",
    notes: [
      "Branches view for leftover local work: merged vs still unique, per-branch delete, and delete-merged that never force-deletes or removes develop, main, master, or the current branch.",
      "History tab logs every git command Shipyard runs, with a commands/full-detail toggle, hide-status filter, and a clear action.",
      "Settings can be exported to a JSON file from the editor.",
      "Group headers show one active action at a time (refresh, pull, or checkout) with per-repo progress, the real branch name, and a cancel control.",
      "Refresh runs a bounded pool of fetches so a group updates in waves instead of one repo at a time. All row spinners appear together.",
      "Commit graph stays in a capped left rail and tightens lane spacing on busy histories, so subjects and authors stay readable.",
      "Branches page opens immediately. Merge checks run off the UI thread and use one --merged scan plus cherry only for leftover branches.",
      "Change Log tab, opened from the version number in the status bar.",
    ],
  },
  {
    version: "0.1.0",
    date: "September 11, 2026",
    notes: [
      "First release: a local-first macOS Git client that shells out to the system git binary. No in-app login.",
      "Repository groups and standalone repos, persisted at groups.json.",
      "Live branch, ahead/behind, and working-tree counts on each repo row.",
      "Pull and checkout across a group, with a pull-from branch and checkout fallbacks.",
      "Repo tabs with a commit graph, working tree (stage, unstage, discard), inline or side-by-side diffs, and commit.",
      "Repo toolbar: branch switcher, new branch, pull, push, and a Changes toggle.",
      "JSON settings editor, window position restore, group header colors on tabs, and keyboard tab close.",
    ],
  },
];
