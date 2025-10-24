# Take-Home Exercise - Transaction Manager

The goal of this exercise is to build a small React application for managing a list of financial transactions.

This exercise is designed to take about 2 hours and gives us insight into how you structure React code, manage state, and think about UX and accessibility. If you have a recent project that generally fits the outline of this exercise, feel free to submit that instead.

---

## Requirements

### 1. Display Transactions

Create a table that lists transactions.

Each transaction should have:

- id: number
- date: string
- description: string
- amount: number
- status: pending | completed | failed

The table should:

- Support sorting (for example, filter by status)
- Handle empty states gracefully

src/mockdata.ts is included in the repo.

### 2. Add New Transactions

Create a form that allows adding a new transaction.

- Fields: date, description, amount, and status
- Include basic validation (e.g. required fields, amount > 0).
- Form should be accessible (keyboard navigation, screen reader-friendly).
- On Submit, the new transaction appears in the table.
- Data may be stored in application state.

### 3. Edit Existing Transactions

Upon selecting a transaction from the table

- Navigate to a form for editing the values.
- Populate the form with values from the existing record, allowing the user to edit.
- Update the transaction in the table on Submit.
- Return to the table with the original transaction values on Cancel.

---

### Bonus (Optional)

If you have extra time within the 2 hour limit, consider adding one of the following:

- Persistent storage using localStorage
- Pagination for lists >20 items

---

## Technical Guidelines

- Use Typescript
- Use functional components and hooks
- No backend or database is required
- Feel free to reorganize the code however you like. The baseline for this repo was generated in large part by `heroui-cli`.

---

## Evaluation Criteria

- Clear, modular structure with thoughtful component design
- Effective use of hooks and data flow
- Use of React 19+ features (hooks, context, memoization, etc.)
- Intuitive form interactions, responsive layout, accessible components
- Efficient rendering and sensible re-renders
- Readability, maintainability, and small touches that show care

Please aim to spend **no more than 2 hours**. Focus on showing how you think and organize code.

---

## Submission

Please submit:

1. A link to a GitHub repository containing your code
2. A short SUBMISSION.md that includes:
   - Setup instructions
   - Any libraries or assumptions you made
   - A few sentences explaining your design and state management decisions
