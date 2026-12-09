# Favorite Button Activity

## GitHub Link

[Paste your finished GitHub repository link here after pushing the updated project.]

## Answers

1. **Which file has "use client", and why does it need it?**
   The `app/projects/[slug]/favorite-button.tsx` file has `"use client"` because it uses React's `useState` hook and an onClick event to change the button text when clicked. These interactive features need a Client Component.

2. **Why does your project page not have "use client"?**
   The `app/projects/[slug]/page.tsx` page does not need `"use client"` because it mainly gets the project information and displays it. It can stay a Server Component while importing and displaying the separate Favorite Button Client Component.

3. **What did the error say when you removed "use client"?**
   Next.js reports that `useState` only works in a Client Component and tells you to add the `"use client"` directive to the file (or a parent component). The exact wording can vary by Next.js version.

4. **If you refresh the page, does the button go back to "Add to favorites"? Why?**
   Yes. The button goes back to "Add to favorites" because `useState` stores the favorite status only in the component's memory. It is not saved to a database or browser storage, so refreshing the page resets it to the initial value, `false`.
