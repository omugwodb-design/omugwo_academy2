# Navigation Debug Fix Summary

## Issue Description
User reported that when clicking "next" on dynamic blocks in preview mode, it keeps going back to the previous scene instead of advancing to the next scene.

## Root Cause Analysis
The issue appears to be in the history management logic within the InteractiveLessonViewer component. The history tracking was not properly handling scene transitions, causing navigation to behave incorrectly.

## Changes Made

### File Modified
- `src/core/lms/lesson-blocks/components/InteractiveLessonViewer.tsx`

### 1. Improved History Management in `goToScene`

**Problem:** The original implementation always added scenes to history, even when going back to previous scenes, causing duplicate entries and incorrect navigation behavior.

**Solution:** Enhanced the history logic to:
- Avoid adding duplicate entries for the current scene
- Truncate history when going back to an existing scene
- Only add new scenes to history when moving forward

```typescript
setHistory(prev => {
  // If we're going to a scene that's already the last in history, don't add it again
  if (prev[prev.length - 1] === index) {
    return prev;
  }
  // If we're going back to a previous scene, truncate history at that point
  const existingIndex = prev.indexOf(index);
  if (existingIndex !== -1) {
    return prev.slice(0, existingIndex + 1);
  }
  // Otherwise, add the new scene to history
  return [...prev, index];
});
```

### 2. Enhanced `goPrevious` Logic

**Problem:** The previous logic could call `goToScene` which would add to history, creating a loop.

**Solution:** Direct state management without calling `goToScene`:
```typescript
if (history.length > 1) {
  const newHistory = history.slice(0, -1);
  const prevIndex = newHistory[newHistory.length - 1];
  setCurrentSceneIndex(prevIndex);
  setHistory(newHistory);
} else if (currentSceneIndex > 0) {
  const newIndex = currentSceneIndex - 1;
  setCurrentSceneIndex(newIndex);
  setHistory([newIndex]);
}
```

### 3. Added Debug Logging

**Added comprehensive console logging to track:**
- Scene index changes
- History state updates
- Navigation function calls
- Branching scene detection
- Boundary conditions

**Debug logs include:**
- `goToScene called with index: X, currentSceneIndex: Y`
- `Current history: [...]`
- `Going to scene: X`
- `Branching scene detected, not auto-advancing`
- `Already at last scene`
- `goPrevious called, history: [...], currentSceneIndex: X`

### 4. Enhanced `goNext` Logic

**Added boundary checks and branching detection:**
```typescript
// Check if branching - if so, don't auto-advance
if (currentScene.navigation?.type === 'branching' && currentScene.navigation.branches) {
  console.log('Branching scene detected, not auto-advancing');
  return;
}

// Check if we're at the last scene
if (currentSceneIndex >= lesson.scenes.length - 1) {
  console.log('Already at last scene');
  return;
}
```

## How to Test

1. **Open browser console** to see debug logs
2. **Navigate through scenes** using next/previous buttons
3. **Check console output** for:
   - Proper scene index progression
   - Correct history management
   - No duplicate history entries
4. **Test edge cases:**
   - First scene previous button
   - Last scene next button
   - Branching scenes
   - Rapid clicking

## Expected Behavior After Fix

1. **Next Button:** Always advances to the next scene (unless at last scene or branching)
2. **Previous Button:** Goes back through navigation history correctly
3. **History Management:** Proper tracking without duplicates
4. **Branching Scenes:** Next button disabled, user must choose branch

## Debug Information to Watch For

When testing, look for these console patterns:

**Correct Next Navigation:**
```
goNext called
Going to scene: 2
goToScene called with index: 2, currentSceneIndex: 1
Adding new scene to history
```

**Correct Previous Navigation:**
```
goPrevious called, history: [0,1,2], currentSceneIndex: 2
Going back to previous scene in history: 1
```

**Branching Scene:**
```
goNext called
Branching scene detected, not auto-advancing
```

## Potential Issues to Monitor

1. **History Accumulation:** Watch for duplicate entries in history
2. **Index Out of Bounds:** Ensure scene indices stay within valid range
3. **State Synchronization:** Current scene index should match history
4. **Branching Conflicts:** Branching scenes should not allow next navigation

## Next Steps

1. **Test with different course types** to ensure compatibility
2. **Monitor console logs** during normal usage
3. **Remove debug logs** once issue is confirmed resolved
4. **Add unit tests** for navigation logic
5. **Consider adding navigation state validation**

---

**Status:** ✅ **DEBUG VERSION DEPLOYED**  
**Files Modified:** 1  
**Debug Level:** High (console logging enabled)  
**Expected Resolution:** Improved navigation reliability
