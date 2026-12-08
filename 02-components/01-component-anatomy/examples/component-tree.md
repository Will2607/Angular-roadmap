# A component tree: an enterprise dashboard

This note shows how component anatomy scales to a screen. It is about containment. It does not pass data between components, and it does not show how a parent and a child communicate. Each box is a component with the same anatomy: a class, a selector, a template, and styles.

The screen is an operations dashboard for the order desk. The application root is the shell that was bootstrapped when the application started. The dashboard is a page placed in that shell. The page’s template is mostly a set of child selectors.

```mermaid
flowchart TB
  root[App shell]
  dashboard[Enterprise dashboard]
  header[Header]
  sidebar[Sidebar]
  summary[Order summary]
  footer[Footer]

  root --> dashboard
  dashboard --> header
  dashboard --> sidebar
  dashboard --> summary
  dashboard --> footer
```

## What each level is

**The root** is the component Angular starts from. In a project created by the current CLI, that class is `App`, and its host element is the tag in `index.html`. The shell stays in place while the clerk moves between pages. Its template contains the regions that are always present and the place where a page appears. In this picture the page it contains is the dashboard.

**A parent** is any component whose template includes other components. The shell is the parent of the dashboard. The dashboard is the parent of the header, the sidebar, the order summary, and the footer. Being a parent does not change the anatomy. The dashboard is still one class, one template, and one selector. Its template happens to be composed of other selectors.

**A child** is a component used inside a parent’s template. The header is a child of the dashboard. The dashboard is a child of the shell. The same component can be a child and a parent. What matters is the edge in this tree, not a permanent rank.

**The hierarchy** is the set of those edges. It answers “what contains what?” on this screen. It is not a folder layout. A team may keep each component in its own files. The tree the user sees is the tree of hosts and views, built because each parent template named its children.

## How composition uses the anatomy

The dashboard template does not repeat the header’s HTML. It contains an element that matches the header component’s selector. Angular finds that selector in the header’s metadata, creates a header instance, and renders the header template inside the host. The same step runs for the sidebar, the order summary, and the footer. The dashboard’s view is therefore a frame filled with four child views.

The order summary is the inline component from this lesson’s examples, or another component with that job. One definition serves the card. If the dashboard showed three orders, the template would contain three hosts, and Angular would create three instances. Each instance would have its own view. The class and the template would still be defined once.

The shell does not need to know how the order card is marked up. It needs to know that it contains the dashboard. That is the maintainability of a tree. A change to the card’s border is the card’s styles. A change to the top navigation is the header’s template. The dashboard template stays a composition of regions.

## Why applications are organized this way

A dashboard written as one component would put the header, the navigation, the card, and the footer in one class and one template. Every edit would open that single unit. Splitting it along the regions people already name — header, sidebar, summary, footer — gives each region the anatomy in the lesson: a selector so a parent can place it, a template for its structure, styles for its appearance, and a class for the data and behavior of that region alone.

The tree is the picture of that decision after the application is running. The root is where rendering starts. Each parent’s template is the list of children it chose. Each child is a component in its own right, available to be placed again wherever another template writes its selector.
