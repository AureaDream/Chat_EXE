<template>
  <div class="resize-handles absolute inset-0 pointer-events-none z-[99998]" style="-webkit-app-region: no-drag;">
    <!-- Edges -->
    <div class="handle n" @mousedown.stop.prevent="startResize('n', $event)"></div>
    <div class="handle s" @mousedown.stop.prevent="startResize('s', $event)"></div>
    <div class="handle e" @mousedown.stop.prevent="startResize('e', $event)"></div>
    <div class="handle w" @mousedown.stop.prevent="startResize('w', $event)"></div>
    <!-- Corners -->
    <div class="handle ne" @mousedown.stop.prevent="startResize('ne', $event)"></div>
    <div class="handle nw" @mousedown.stop.prevent="startResize('nw', $event)"></div>
    <div class="handle se" @mousedown.stop.prevent="startResize('se', $event)"></div>
    <div class="handle sw" @mousedown.stop.prevent="startResize('sw', $event)"></div>
  </div>
</template>

<script setup>
import { onUnmounted } from 'vue';

let isResizing = false;
let currentDirection = '';
let startX = 0;
let startY = 0;

const startResize = (direction, event) => {
  if (!window.electronAPI) return;
  
  // Mutex Check: If dragging is active, do not resize
  if (window.electronDragState?.isDragging) return;

  isResizing = true;
  if (window.electronDragState) window.electronDragState.isResizing = true;
  
  currentDirection = direction;
  startX = event.screenX;
  startY = event.screenY;
  
  document.addEventListener('mousemove', handleMouseMove);
  document.addEventListener('mouseup', stopResize);
  document.body.style.cursor = getCursor(direction);
};

const handleMouseMove = (event) => {
  // Safety check: if mouse button is not held down, stop resizing
  if (event.buttons !== 1) {
    stopResize();
    return;
  }

  if (!isResizing) return;
  
  // Double check global state
  if (window.electronDragState?.isDragging) {
    stopResize();
    return;
  }
  
  // Throttle could be added here if performance is an issue
  requestAnimationFrame(() => {
    const deltaX = event.screenX - startX;
    const deltaY = event.screenY - startY;
    
    if (deltaX === 0 && deltaY === 0) return;

    window.electronAPI.resizeWindow({
      direction: currentDirection,
      deltaX,
      deltaY
    });

    startX = event.screenX;
    startY = event.screenY;
  });
};

const stopResize = () => {
  isResizing = false;
  if (window.electronDragState) window.electronDragState.isResizing = false;

  document.removeEventListener('mousemove', handleMouseMove);
  document.removeEventListener('mouseup', stopResize);
  document.body.style.cursor = '';
};

const getCursor = (dir) => {
  switch(dir) {
    case 'n': case 's': return 'ns-resize';
    case 'e': case 'w': return 'ew-resize';
    case 'ne': case 'sw': return 'nesw-resize';
    case 'nw': case 'se': return 'nwse-resize';
    default: return 'default';
  }
};

onUnmounted(() => {
  stopResize();
});
</script>

<style scoped>
.handle {
  position: absolute;
  pointer-events: auto; /* Enable clicking */
  background: transparent;
}
.n { top: 0; left: 10px; right: 10px; height: 5px; cursor: ns-resize; }
.s { bottom: 0; left: 10px; right: 10px; height: 5px; cursor: ns-resize; }
.e { top: 10px; bottom: 10px; right: 0; width: 5px; cursor: ew-resize; }
.w { top: 10px; bottom: 10px; left: 0; width: 5px; cursor: ew-resize; }

.ne { top: 0; right: 0; width: 12px; height: 12px; cursor: nesw-resize; z-index: 10; }
.nw { top: 0; left: 0; width: 12px; height: 12px; cursor: nwse-resize; z-index: 10; }
.se { bottom: 0; right: 0; width: 12px; height: 12px; cursor: nwse-resize; z-index: 10; }
.sw { bottom: 0; left: 0; width: 12px; height: 12px; cursor: nesw-resize; z-index: 10; }
</style>
