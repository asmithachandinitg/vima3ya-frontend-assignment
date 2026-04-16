# Task 2 Notes

## 1. Model Size

The model used is a public `.glb` file:
https://modelviewer.dev/shared-assets/models/Astronaut.glb

The model is already optimized and may use Draco compression.
Original vs compressed size is not available as the source model is externally hosted.

---

## 2. Lazy Loading

Three.js and its loaders are dynamically imported using:

const THREE = await import("three");

This ensures that Three.js is only loaded when the component mounts,
instead of being part of the initial bundle.

### Why this matters:

- Reduces initial page load time
- Improves performance
- Avoids loading heavy libraries unnecessarily
- Better user experience

---

## 3. Memory Management (dispose)

In long-running applications, failing to clean up WebGL resources
can lead to memory leaks.

If `dispose()` is not used:

- GPU memory keeps increasing
- Performance degrades over time
- Browser may crash in extreme cases

Proper cleanup ensures efficient memory usage and stability.