# Technical Manual: Allowed Category System for DSP Wrapper Scripts

This document details the **Allowed Category contextual targeting system** used inside the programmatic DSP wrapper tags. 

Contextual filtering is standard practice for high-impact creative campaigns (like our Image Takeovers) to ensure **brand safety**, **contextual relevance**, and **efficient budget allocation**. It prevents rich-media takeover ads from displaying on sensitive content sections (e.g., obituaries, national tragedies, political unrest, accidents) and ensures they only load inside appropriate verticals (e.g., sports, business, lifestyle, entertainment).

---

## 1. How the Category Filter Works (The Code)

The DSP wrapper script runs a client-side matching algorithm on the parent newspaper page at execution time:

```javascript
// 1. Define whitelisted category URL slugs
var allowCategory = ["sports", "entertainment", "lifestyle", "business"];

// 2. Extract the primary category segment from the current page URL
var pathCategory = window.location.pathname.split("/").filter(Boolean)[0];

// 3. Match and execute
if (allowCategory.includes(pathCategory)) {
  initCustomScript();
} else {
  console.log("Banner hidden for category: " + pathCategory);
}
```

---

## 2. Dynamic URL Path Parsing: Line-by-Line Breakdown

The core segment extraction is handled by this specific line of code:
```javascript
var pathCategory = window.location.pathname.split("/").filter(Boolean)[0];
```

Here is exactly what each JavaScript API is doing:

### 1️⃣ `window.location.pathname`
*   **What it does**: Returns the path portion of the URL string (everything that comes after the main domain, excluding search queries and hashes).
*   **Example**: For the URL `https://somedomain.com/sports/cricket/news-details-101`:
    *   `window.location.pathname` yields:
        `"/sports/cricket/news-details-101"`

### 2️⃣ `.split("/")`
*   **What it does**: Splits the path string into an array of substrings using the forward slash (`/`) as the delimiter.
*   **Example**:
    *   Input: `"/sports/cricket/news-details-101"`
    *   Output: `["", "sports", "cricket", "news-details-101"]` *(Note the empty first element caused by the leading slash).*

### 3️⃣ `.filter(Boolean)`
*   **What it does**: A performance-optimized utility that removes any empty strings, `null`, `undefined`, or falsy values from the array. This cleans up double slashes or trailing slash spaces.
*   **Example**:
    *   Input: `["", "sports", "cricket", "news-details-101"]`
    *   Output: `["sports", "cricket", "news-details-101"]`

### 4️⃣ `[0]`
*   **What it does**: Selects the first element in the cleaned array (index 0). This represents the root directory/category folder of the article.
*   **Example**:
    *   `"sports"`

---

## 3. Whitelist Evaluation & Fallback

Once the segment is extracted, the script checks if that slug exists in the whitelisted array:
```javascript
if (allowCategory.includes(pathCategory)) {
  initCustomScript();
} else {
  console.log("Banner hidden for category: " + pathCategory);
}
```

*   **Match (True)**: If the extracted value matches a whitelisted item, `initCustomScript()` is initialized, modifying the DOM and loading the takeover iframe.
*   **Fallback (False)**: If it does not match (e.g. `pathCategory` is `"accident"` or `"national"`), the script logs a tracking statement to the console and silently terminates. The parent newspaper layout remains completely clean and untouched.

---

## 4. Bilingual URL Slugs (Case Study: Somoy TV)

While most publishers use English category slugs in their URL directories (e.g., `/sports/`), some portals serve articles under localized Unicode Bengali slugs (e.g., `/খেলা/` or `/বিনোদন-ও-লাইফস্টাইল/`).

To prevent the campaign from failing on localized news portals, the `allowCategory` array in **[somoytv.js](file:///mnt/Work/creative/templates/image%20takeover%20template/somoytv.js)** is whitelisted with **both English and Bengali strings**:

```javascript
var allowCategory = [
  "sports",
  "খেলা",
  "entertainment",
  "বিনোদন-ও-লাইফস্টাইল",
  "economy",
  "বাণিজ্য",
  "arts-and-literature",
  "সাহিত্য-ও-সংস্কৃতি",
  "opinion",
  "মুক্তকথা",
  "lifestyle",
  "লাইফস্টাইল",
  "tech",
  "বিজ্ঞান-ও-প্রযুক্তি",
  "travel",
  "religion-and-life",
  "ধর্ম",
  "job-circular",
  "চাকরি",
  "ফিচার",
  "অন্যান্য"
];
```

---

## 5. Developer Playbook: How to Test & Onboard a New Site's Categories

When deploying to a brand-new news portal, follow this guide to verify the category matching logic:

### Step 1: Analyze URL structures
Open 3 or 4 article pages in different sections (sports, politics, lifestyle) on the new site and note down the URL patterns:
*   `https://newssite.com/sports/cricket/article-9` $\rightarrow$ Target segment is at index `[0]`.
*   `https://newssite.com/news/sports/cricket/article-9` $\rightarrow$ Target segment is at index `[1]` (meaning you must change your code index from `[0]` to `[1]`).

### Step 2: Test in the browser console
1. Open the newspaper site in Google Chrome.
2. Press `F12` to open Developer Tools, and navigate to the **Console** tab.
3. Run the following code string directly in the prompt:
   ```javascript
   window.location.pathname.split("/").filter(Boolean)
   ```
4. Look at the output array and confirm which index contains the category slug you want to whitelist.

### Step 3: Implement
Define your whitelist array in the script, set `pathCategory` to reference the correct array index discovered in Step 2, and test it!
