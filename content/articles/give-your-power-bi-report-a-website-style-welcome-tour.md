---
title: "Give Your Power BI Report a Website-Style Welcome Tour"
date: "2026-12-12"
summary: "Build a website-style welcome tour inside a Power BI report with an SVG, text boxes, buttons and bookmarks. No custom visuals."
tags: ["Power BI", "Report", "Bookmarks"]
image: "https://miro.medium.com/v2/resize:fit:1400/format:webp/1*a83RBuyxrALSEn3GrcPqFg.png"
---

Every time you open a new app or website, a popup usually asks: *"New here? Take a quick tour."* A few clicks later, you know where everything is. For instance, Microsoft Fabric does the same the first time you open a notebook.

In Power BI reports, we explain them with user guides, FAQ pages, KPI glossaries and recorded demos stored in SharePoint. Users have to leave the report and sit through them to find answers to their questions. Or we place static text boxes on the report, which leads to clutter.

In this blog, let's see if we can build a modern website-style tour guide inside Power BI.

For the demo I used **The World of Peaches** by Gus Bavia, the winning report of the Power BI World Championship 2026. It's an exceptional piece of design, and Gus shared the full .pbix on [GitHub](https://github.com/gusbavia/the-world-of-peaches).

Gus already guides users with a **How to read** panel on every page.

<iframe src="https://www.youtube.com/embed/Wn8WfmG9qnY" title="The World of Peaches: How to read panel" allowfullscreen></iframe>

"How to read" explains what the numbers mean. I wanted to add something next to it: a website-style welcome tour that walks users through how to use the report.

So I kept his "How to read" exactly as it is and added a "Take the tour" button right above it. Here is the result:

<iframe src="https://www.youtube.com/embed/oASAjKzvCs0" title="The World of Peaches with Take the tour added" allowfullscreen></iframe>

## How it works

The tour is a welcome screen plus five steps. Each one is a few small elements on the page, grouped together and switched on and off with bookmarks. In this blog I'll explain the welcome screen and step 1. The other steps work exactly the same way.

## 1. Make the SVG

The dark overlay, the spotlight hole and the white card all sit in one single SVG image. You can make it two ways:

*   **PowerPoint:** set the slide size to match your report page, for example 1280 x 720, and draw a semi-transparent dark rectangle over the whole slide. Add a white rounded card on top. Select everything on the slide (Ctrl+A), then right-click > Save as Picture > SVG, so it all saves as one image.
*   **Spotlight steps (step 1 to step 5):** draw a rounded rectangle over the area you want to highlight. Select the dark rectangle first, then the highlight shape, and choose Shape Format > Merge Shapes > Subtract to cut the hole. Skip this for the welcome screen.
*   **An AI agent:** ask for it in one sentence, for example: *"Create a 1280 x 720 SVG with a dark brown layer at 60% opacity, a rounded hole at X 5, Y 126, size 229 x 222 with an orange border, and a white rounded card with a soft shadow at X 250, Y 140, size 340 x 206."*

In your Power BI report, add it with Insert > Image, at position X 0, Y 0.

![captionless image](https://miro.medium.com/v2/resize:fit:1400/1*Sg3vlrC-X6lhTVF4vVp7LQ.png)

## 2. Build the small components

The welcome screen needs:

*   **Three text boxes:** a small "WELCOME TOUR" label, the title and one sentence.
*   **Two buttons:** Start the tour and Maybe later.

![captionless image](https://miro.medium.com/v2/resize:fit:1400/1*vsyxfV3qFFG7BG-0SpvcwQ.png)

Step 1 needs the same: "STEP 1 OF 5", a title, one sentence, and Back, Next and Skip tour buttons.

![captionless image](https://miro.medium.com/v2/resize:fit:1400/1*AelQbXq9Yg1U7dBuuVn9Zw.png)

I used Georgia for titles and Segoe UI for the rest. They're close to the report's own fonts and work everywhere.

## 3. Group them in the Selection pane

Select the welcome screen's image, text boxes and buttons, right-click and choose **Group**. Name it *Tour 0 - Welcome*.

![captionless image](https://miro.medium.com/v2/resize:fit:1400/1*WDobwWE_sZvrxfE4xMbIFA.png)

Do the same for step 1 and name it *Tour 1 - Sidebar*. Then hide the step 1 group with its eye icon.

## 4. Switch them with bookmarks

1.  With only the welcome group visible, add a bookmark called *Tour 0*.

![captionless image](https://miro.medium.com/v2/resize:fit:1400/1*qyDwjs0-yKUX1JK_IchGnQ.png)

2.  Show step 1, hide the welcome group and add *Tour 1*.

![captionless image](https://miro.medium.com/v2/resize:fit:1400/1*ZORTd0VsPHX43X_BF7orEA.png)

3.  Hide both and add *Tour Off*.

![captionless image](https://miro.medium.com/v2/resize:fit:1400/1*XJjhDGFDtaXEeZMClgkMjQ.png)

4.  On each bookmark, click the three dots and untick **Data**, so the tour never changes anyone's filters.

![captionless image](https://miro.medium.com/v2/resize:fit:1400/1*g89pltfoQJBx17esw-SpKA.png)

5.  Add a **Take the tour** button just above "How to read", and point it at *Tour 0*.

![captionless image](https://miro.medium.com/v2/resize:fit:1400/1*LwYed1P7dgoNqkZa6uxkuQ.png)

6.  Set each button's **Action** to Bookmark. Start the tour goes to *Tour 1*, and Maybe later and Skip tour go to *Tour Off*.

![captionless image](https://miro.medium.com/v2/resize:fit:1400/1*ZLaJaBAGth6HL2KjbQJIQw.png)

7.  Similarly, in step 1, Next goes to *Tour 2* and Back goes to *Tour 0*.

![captionless image](https://miro.medium.com/v2/resize:fit:1400/1*S6q3d8hp1btKvbnGRI0t6g.png)

Steps 2 to 5 (filters, KPI row, trend and regional share) are the same four parts: an SVG with the hole moved, new text, a group and a bookmark. Point each Next button at the following step.

## Key points to remember

1.  Leave the welcome screen group visible and save the report. It's the page default, so it's the first thing people see when they open the report. Making it the page default has one side effect: when users click "Reset to default", it takes them back to the welcome screen. If you don't want that behavior, don't make it the page default, so the welcome tour only starts when users click the "Take the tour" button.
2.  You can give this article as a reference to your coding agent like Claude or GitHub Copilot and let the agent do the task. Review it once it's done. :)
3.  You can download my .pbix files from this [Git repo](https://github.com/tharunkumarr98/powerbireportwelcometour).

Shoutout to [Gus Bavia](https://www.gusbavia.com) for creating such a great dashboard.

Hope you learned something new. Please share your thoughts in the comments below.

Happy Learning!!!
