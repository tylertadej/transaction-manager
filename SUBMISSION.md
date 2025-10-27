# Submission

## Setup instructions

`npm install && npm run dev`

## Any libraries or assumptions you made

Tried to use HeroUI for most of the components which was a bad approach in hindsight. The requirements stated `Support sorting (for example, filter by status)`

Sorting and filtering are two different things obviously. HeroUI had a sorting mechanism based on async data fetching but did not account for filtering. Ideally you had your data set -> filter -> sort so a hacky manual trigger was added to workaround that.

Most of the project time was spent working around HeroUI, for example it stated to not use `array.map()` -> https://www.heroui.com/docs/components/table#why-not-array-map

This made it difficult to update data in the rendering phase like formatting date, currency,etc

Generally it is a good idea to lean into a component library when available versus custom modifications. For components like the modal, form, and input fields, HeroUI would have likely  been sufficient.

## A few sentences explaining your design and state management decisions

With more time, a finished approach would include
- Centralized state ('load' mock data, keep additions and updates in state)
- Reducer functions to add/update/delete transactions
- Reusable modal with form; form is both for edits and new transactions
    - Error handling and loading
    - Success flags for new transactions (since they might be at the bottom of a list or not shown because of filters): https://www.heroui.com/docs/components/toast
- Filters should have a default state that isn't ASC/DESC; the current ones don't provide visual feedback when something is already sorted in the default data set thus the sort has no effect