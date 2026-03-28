<template>
  <div 
    class="h-full w-[60px] flex flex-col items-center py-6 bg-gray-50/40 border-r border-gray-200/50 cursor-move" 
    @mousedown="startDrag"
  >
    <!-- Avatar -->
    <div 
      class="mb-6 cursor-pointer hover:opacity-80 transition-opacity relative z-10" 
      @mousedown.stop
      @click="$emit('open-settings', 'user')"
      title="点击修改个人资料"
    >
      <img 
        v-if="userAvatar" 
        :src="userAvatar" 
        class="w-9 h-9 rounded-full object-cover shadow-sm select-none"
        alt="User"
      />
      <div 
        v-else 
        class="w-9 h-9 rounded-full bg-gradient-to-tr from-blue-400 to-blue-600 flex items-center justify-center text-white text-xs font-bold shadow-sm"
      >
        Me
      </div>
    </div>

    <!-- Navigation Icons -->
    <div class="flex flex-col gap-6 w-full items-center relative z-10" @mousedown.stop>
      <button class="p-2 rounded-lg text-blue-500 hover:bg-gray-200/50 transition-colors pointer-events-auto relative">
        <MessageSquare :size="22" stroke-width="2.5" />
        <div 
          v-if="totalUnread > 0" 
          class="absolute top-1 right-1 w-2.5 h-2.5 bg-red-500 rounded-full border-2 border-white"
        ></div>
      </button>
      <button class="p-2 rounded-lg text-gray-500 hover:bg-gray-200/50 hover:text-gray-700 transition-colors pointer-events-auto">
        <Users :size="22" stroke-width="2.5" />
      </button>
      <button 
        @click="$emit('open-album')"
        class="p-2 rounded-lg text-gray-500 hover:bg-gray-200/50 hover:text-gray-700 transition-colors pointer-events-auto"
        title="我的相册"
      >
        <LayoutGrid :size="22" stroke-width="2.5" />
      </button>
    </div>

    <!-- Bottom Actions -->
    <div class="mt-auto flex flex-col gap-4 items-center relative z-10" @mousedown.stop>
      <button 
        @click="$emit('open-settings', 'theme')"
        class="p-2 rounded-lg text-gray-500 hover:bg-gray-200/50 hover:text-gray-700 transition-colors pointer-events-auto"
        title="主题设置"
      >
        <Palette :size="22" stroke-width="2.5" />
      </button>
      <button 
        @click="$emit('open-settings', 'general')"
        class="p-2 rounded-lg text-gray-500 hover:bg-gray-200/50 hover:text-gray-700 transition-colors pointer-events-auto"
        title="设置"
      >
        <Settings :size="22" stroke-width="2.5" />
      </button>
    </div>
  </div>
</template>

<script setup>
import { MessageSquare, Users, LayoutGrid, Settings, Palette } from 'lucide-vue-next';
import { ref, onMounted } from 'vue';

const props = defineProps({
  userAvatar: String,
  totalUnread: Number
});

defineEmits(['open-settings', 'open-album']);

// Manual Dragging Logic
let isDragging = false;
let startX = 0;
let startY = 0;

const startDrag = (event) => {
  if (!window.electronAPI) return;
  
  // Mutex Check: If resizing is active, do not drag
  if (window.electronDragState?.isResizing) return;

  // Only drag if clicking background, not buttons (handled by .stop but safety check)
  if (event.target.tagName === 'BUTTON' || event.target.closest('button')) return;
  
  // Safety check: ensure only left mouse button triggers drag
  if (event.button !== 0) return;

  // Edge detection for Sidebar (Left edge resize conflict)
  if (event.clientX < 10) return; // Allow left resize handle to work

  isDragging = true;
  if (window.electronDragState) window.electronDragState.isDragging = true;

  startX = event.screenX;
  startY = event.screenY;
  
  document.addEventListener('mousemove', handleDragMove);
  document.addEventListener('mouseup', stopDrag);
};

const handleDragMove = (event) => {
  // Safety check: if mouse button is not held down, stop dragging
  if (event.buttons !== 1) {
    stopDrag();
    return;
  }

  if (!isDragging) return;
  
  // Double check global state
  if (window.electronDragState?.isResizing) {
    stopDrag();
    return;
  }
  
  requestAnimationFrame(() => {
    const deltaX = event.screenX - startX;
    const deltaY = event.screenY - startY;
    
    if (deltaX === 0 && deltaY === 0) return;

    window.electronAPI.moveWindow({ 
      deltaX: Math.round(deltaX), 
      deltaY: Math.round(deltaY) 
    });

    startX = event.screenX;
    startY = event.screenY;
  });
};

const stopDrag = () => {
  isDragging = false;
  if (window.electronDragState) window.electronDragState.isDragging = false;
  
  document.removeEventListener('mousemove', handleDragMove);
  document.removeEventListener('mouseup', stopDrag);
};
</script>
