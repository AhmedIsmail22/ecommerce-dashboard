I'm getting a React error in `src/features/banners/BannerModal.tsx`:

```
Warning: React has detected a change in the order of Hooks called by BannerModal.
Uncaught Error: Rendered more hooks than during the previous render.
```

This means a Hook (useState, useEffect, useMemo, useCallback, useRef, etc.) inside `BannerModal.tsx` is being called conditionally — i.e. after an early `return` statement, inside an `if` block, inside a loop, or after a conditional check like `if (!isOpen) return null`. This violates the Rules of Hooks: https://react.dev/link/rules-of-hooks

Please fix this by:

1. Opening `src/features/banners/BannerModal.tsx` and finding every Hook call in the component (useState, useEffect, useMemo, useCallback, useRef, useContext, custom hooks, etc.).

2. Making sure ALL Hooks are called unconditionally, at the top level of the component, in the exact same order on every single render — with no Hook appearing after an early `return`, inside an `if`/`else`, inside a ternary, inside a loop, or inside any conditionally-rendered block.

3. If the component currently does something like:
   ```tsx
   function BannerModal({ isOpen, ... }) {
     if (!isOpen) return null;

     const [foo, setFoo] = useState(...); // <- Hook after early return, WRONG
     ...
   }
   ```
   Restructure it so the early return happens AFTER all Hooks have run, e.g.:
   ```tsx
   function BannerModal({ isOpen, ... }) {
     const [foo, setFoo] = useState(...);
     // ...all other hooks here, unconditionally...

     if (!isOpen) return null; // early return now happens after all hooks

     return ( /* modal JSX */ );
   }
   ```

4. If any custom hooks are used inside `BannerModal` (check the imports), open those too and verify they don't have the same problem internally — a conditional Hook call inside a custom hook causes the exact same bug.

5. If the modal is conditionally mounted/unmounted from the parent (`Banners.tsx`) rather than always mounted and just toggling internal visibility, check whether that's the actual root cause instead — e.g. the parent conditionally rendering `{isOpen && <BannerModal />}` is fine, but if `BannerModal` itself is also branching on some prop/state INSIDE the component before its hooks run, that's the bug.

6. After fixing, verify: open the modal, close it, and reopen it multiple times in a row (create mode and edit mode) to confirm the Hook order stays identical across all these states and the warning/error is gone.

Show me the diff of what changed and a short explanation of exactly which Hook was misplaced and why.