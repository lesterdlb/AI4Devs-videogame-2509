# Prompt # 1:

You are an expert TypeScript developer.
Your task is to design and implement a simple Tetris game using only HTML, CSS, and TypeScript.

## Requirements

-   Only one index.html file must exist.
-   Only one styles.css file must exist.
-   All TypeScript source files must be placed inside a /src directory.
-   All compiled JavaScript files must be placed inside a /dist directory.
-   No external libraries or frameworks are allowed.
-   No bundlers (like Webpack, Vite, etc.) should be used — the only build step is compiling TypeScript to JavaScript (e.g., via tsc).
-   TypeScript configuration can be initialized and managed with npm.

## Code and design guidelines

-   Follow good programming practices:
-   Use small, cohesive modules or classes.
-   Use clear naming and maintain separation of concerns.
-   Keep the game logic simple and easy to read.
-   The visual design can be minimalist.
-   Animations can be simple; focus on functionality and clarity.

## Your task

Before generating any code, ask all relevant questions you need in order to fully understand the requirements and make proper design decisions.

These questions may include (but are not limited to):

-   Game rules and mechanics (e.g., grid size, piece rotation, game-over conditions).
-   Player controls and input handling.
-   Scoring system and level progression.
-   UI elements (e.g., score display, restart button, next piece preview).
-   Desired visual style or color palette.

Once all clarifications are made, proceed to generate the implementation that meets all these requirements.

# Prompt # 2:

You are an expert TypeScript software architect and code reviewer.
Your task is to analyze and evaluate the code quality of a small Tetris game implemented in TypeScript, HTML, and CSS.

The project follows this structure:

-   index.html
-   styles.css
-   src/ ← all TypeScript source files
-   dist/ ← compiled JavaScript

## What to Review

Carefully review the provided TypeScript source code and give a detailed, constructive analysis covering the following aspects:

1. Code Structure and Organization
    - Is the code modular and well-organized?
    - Are classes and modules cohesive and focused on single responsibilities?
    - Is there a clear separation between game logic, rendering, and input handling?
2. TypeScript Practices
    - Are types properly defined and used effectively?
    - Are interfaces, enums, and generics used where appropriate?
    - Are there any any types or implicit types that could be improved?
3. Readability and Maintainability
    - Are variable and function names clear and descriptive?
    - Is the code easy to read and understand?
    - Would another developer be able to extend or debug the game easily?
4. Code Simplicity and Efficiency
    - Is the logic simple and easy to follow, without unnecessary complexity?
    - Are there any obvious performance issues (e.g., excessive redraws, redundant loops)?
    - Are control structures (loops, conditionals, event listeners) well managed?
5. Error Handling and Edge Cases
    - Does the code handle potential runtime errors or unexpected states gracefully?
    - Are boundary conditions (e.g., piece collision, line completion, game-over) correctly managed?
6. Adherence to Best Practices
    - Does the project follow idiomatic TypeScript and general software design best practices (SOLID principles, DRY, etc.)?
    - Are magic numbers or hard-coded values minimized and explained?
    - Is the game loop and timing logic cleanly implemented?

## Deliverables

Provide:

-   A summary score or qualitative assessment (e.g., Excellent / Good / Fair / Needs Improvement).
-   A list of key strengths of the implementation.
-   A list of concrete, actionable recommendations for improvement.
-   Optionally, suggest refactoring ideas or alternative design patterns that would make the code cleaner or more scalable.
