---
title: "Power BI Smart Table Part 2: Export 1 Million Rows, Excel style Copying, Paste a List to Filter"
date: "2026-12-27"
summary: "Three new Smart Table features: export up to 1 million formatted rows, copy cells like Excel, and filter by pasting a list"
tags: ["Power BI", "Report", "Custom Visual"]
image: "https://miro.medium.com/v2/resize:fit:1400/1*r2AbP7-J1KQpLjfBBKHezA.png"
---

A few months ago I wrote about [Smart Table](https://www.techietips.co.in/articles/powerbi-smart-table), a custom visual I built with Claude to overcome the limitations of the Power BI table visual. It brought Excel style column filtering, dynamic column headers and column groups.

I got a lot of appreciation for that first version. Thank you! It encouraged me to improve the visual further, so I made it even more powerful by adding three awesome new features that are not possible with the built-in Power BI table visual.

Last time I did not share the files. This time I am sharing the .pbiviz, and you will find the link at the end of this post.

## 1. Export up to 1 million rows, formatted the way you see them

Exporting to Excel is one of the first things report users always ask for. Unfortunately, this feature has many limitations in the built-in visual. You can read about all of them in [Microsoft's documentation](https://learn.microsoft.com/en-us/power-bi/visuals/power-bi-visualization-export-data?tabs=powerbi-desktop#considerations-and-limitations). In this version of the Smart Table visual, I aimed to address a few of the built-in table visual's limitations:

*   An Excel export stops at 150,000 rows, and a .csv export at 30,000.
*   Dynamic formatting is not preserved in Excel.
*   Colors you added with conditional formatting do not reach the Excel file either.

Smart Table has its own **Export** button in the toolbar. It exports up to 1 million rows, and the Excel file looks like the table on your screen:

*   **Your view:** the filters, search, sorting and column order you applied are kept.
*   **Number formats:** currency, decimals, percentages and dates are kept. Numbers stay numbers, so you can sum them right away.
*   **Dynamic formats:** each row can have its own format, for example $ in one row and € in the next. You are not limited to currency symbols; any other Unicode character works too, exactly the way you wrote it in your dynamic format expression.
*   **Conditional formatting:** background and font colors are exported as is.
*   **Column groups:** the group headers are exported as merged cells above their columns, with their colors.

<iframe src="https://www.youtube.com/embed/0Adx7WldInM" title="Smart Table: Export up to 1 million rows" allowfullscreen></iframe>

## 2. Excel style copying

The built-in table lets you [copy a value or a selection of cells](https://learn.microsoft.com/en-us/power-bi/visuals/power-bi-visualization-tables) through the right-click menu. I wanted it to feel like Excel: select what you need, press Ctrl+C, and paste.

| To copy | Do this |
| --- | --- |
| A single value | Click the cell |
| A block of rows and columns | Drag across the cells, or Shift+click the last cell |
| A row | Click its row number or a value in the first column. Shift+click another number to select every row in between |
| A column | Ctrl+click the column header. Add Shift to extend to more columns |
| The whole table | Click the # in the corner, or press Ctrl+A |

Then press **Ctrl+C** (Cmd+C on a Mac) and paste it into Excel. When you copy a full column or the whole table, the column headers are copied too.

<iframe src="https://www.youtube.com/embed/QF6t0lqjtHg" title="Smart Table: Excel style copying" allowfullscreen></iframe>

## 3. Filter by pasting a list from Excel

Someone sends you an Excel file with 50 booking numbers and asks for their details. Ticking 50 checkboxes one by one is not fun.

Power BI slicers can now accept a [pasted list](https://learn.microsoft.com/en-us/power-bi/visuals/power-bi-visualization-slicers), but you need to add a slicer to the page for every column you want to filter this way. The built-in table has no such option of its own.

In Smart Table, it is part of every column's filter menu:

1.  Copy the values from Excel.
2.  Click the funnel button on the column header and open **Paste a list**.
3.  Paste the values. The menu ticks the matching ones and tells you how many matched and how many were not found.
4.  Click **Apply**.

Upper and lower case do not matter, and extra spaces around the values are ignored. If Sync is on, the other visuals on the page are filtered too.

<iframe src="https://www.youtube.com/embed/ZJySu_alAbM" title="Smart Table: Filter by pasting a list from Excel" allowfullscreen></iframe>

## Known limits

*   **Large exports can arrive as several files.** Power BI limits a custom visual's download to 30 MB per file, so Smart Table splits bigger exports into numbered parts.
*   **Large exports depend on your model too.** All the rows have to be loaded first, so a heavy query can still run out of memory. If an export stops early, the visual tells you how many rows were saved.
*   **An admin setting is needed for the export.** "Allow downloads from custom visuals" must be turned on in the Fabric admin portal.
*   **Pasted lists are matched against the loaded rows.** The table loads 30,000 rows at first. If a value is reported as not found, it may be in the rows that are not loaded yet.
*   **Commas and semicolons separate pasted values.** A value that contains one, such as "Smith, John", is read as two values.
*   **The visual is not Microsoft certified.** Your organization may block uncertified visuals, so check with your admin first.

## Download the files

*   **Smart Table visual (.pbiviz):** [Download from GitHub](https://github.com/tharunkumarr98/powerbismarttable/blob/main/techietipsSmartTable899312B9207D465EAE4AAADFBEEC0F80.3.2.2.0.pbiviz)

To use the visual in your own report, click the three dots in the Visualizations pane, choose **Import a visual from a file** and select the .pbiviz file.

It is still an experiment, so please test it well before using it in a production report. If something breaks, or if there is a feature you would like to see next, let me know in the comments or reach out to me through my [website](https://www.techietips.co.in/).

I hope you learned something new. Feel free to share your thoughts in the comments section.

Happy Learning!!!
