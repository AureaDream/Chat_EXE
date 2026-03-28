<template>
  <div class="flex items-center gap-2 absolute top-4 right-4 z-[9999] pointer-events-auto" style="-webkit-app-region: no-drag;">
    <button 
      @click="minimize" 
      class="p-2 text-gray-500 hover:bg-gray-200/50 rounded-lg transition-colors cursor-pointer pointer-events-auto z-[9999]" 
      style="-webkit-app-region: no-drag !important;"
      title="最小化"
    >
      <Minus :size="18" />
    </button>
    <button 
      @click="toggleMaximize" 
      class="p-2 text-gray-500 hover:bg-gray-200/50 rounded-lg transition-colors cursor-pointer pointer-events-auto z-[9999] relative" 
      style="-webkit-app-region: no-drag !important;"
      title="最大化/还原"
    >
      <Square v-if="!isMaximized" :size="18" />
      <Copy v-else :size="18" class="rotate-180" />
    </button>
    <button 
      @click="close" 
      class="p-2 text-gray-500 hover:bg-red-500 hover:text-white rounded-lg transition-colors cursor-pointer pointer-events-auto z-[9999]" 
      style="-webkit-app-region: no-drag !important;"
      title="关闭"
    >
      <X :size="18" />
    </button>
  </div>
</template>

<script setup>
import { Minus, Square, X, Copy } from 'lucide-vue-next';
import { ref, onMounted } from 'vue';

const isMaximized = ref(false);

onMounted(() => {
  console.log('WindowControls mounted, electronAPI:', !!window.electronAPI);
  if (window.electronAPI && window.electronAPI.onMaximize) {
    window.electronAPI.onMaximize((maximized) => {
      isMaximized.value = maximized;
    });
  }
});

const minimize = () => {
  // console.log('Minimize clicked');
  if (window.electronAPI) {
    if (window.electronAPI.minimizeWindow) {
      window.electronAPI.minimizeWindow();
    } else {
      window.electronAPI.minimize();
    }
  } else {
    console.error('Electron API not found');
  }
};

const maximize = () => {
  // console.log('Maximize clicked');
  if (window.electronAPI) window.electronAPI.maximize();
};

const unmaximize = () => {
  // Use unmaximize IPC for correct restoration
  if (window.electronAPI && window.electronAPI.unmaximize) {
    window.electronAPI.unmaximize();
  }
};

const toggleMaximize = () => {
  // console.log('Toggle Maximize clicked. Current state:', isMaximized.value);
  if (isMaximized.value) {
    // console.log('Calling unmaximize...');
    unmaximize();
  } else {
    // console.log('Calling maximize...');
    maximize();
  }
};

const close = () => {
  // console.log('Close clicked');
  if (window.electronAPI) {
    if (window.electronAPI.closeWindow) {
      window.electronAPI.closeWindow();
    } else {
      window.electronAPI.close();
    }
  } else {
    // Fallback if API missing (should not happen in prod)
    if (confirm('Electron API失效，是否强制关闭页面？')) {
      window.close();
    }
  }
};
</script>
