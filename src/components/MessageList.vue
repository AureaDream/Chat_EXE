<template>
  <div class="h-full w-[260px] flex flex-col bg-white/30 border-r border-gray-200/50" style="-webkit-app-region: no-drag;">
    <!-- Search Bar -->
    <div class="p-4 pt-6" style="-webkit-app-region: drag;">
      <div class="relative" style="-webkit-app-region: no-drag;">
        <Search class="absolute left-2.5 top-2 text-gray-400" :size="16" />
        <input 
          v-model="searchQuery"
          type="text" 
          placeholder="搜索" 
          class="w-full bg-gray-100/50 border border-transparent focus:bg-white focus:border-blue-400/50 rounded-lg pl-9 pr-3 py-1.5 text-sm text-gray-700 placeholder-gray-400 outline-none transition-all duration-200"
        >
      </div>
    </div>

    <!-- Message List -->
    <div class="flex-1 overflow-y-auto px-2 pb-2 scrollbar-hide">
      <div 
        v-for="item in filteredItems" 
        :key="item.id"
        @click="$emit('select-chat', item.id)"
        class="group flex items-center gap-3 p-3 rounded-xl cursor-pointer transition-all duration-200 hover:bg-white/50 relative"
        :class="{ 'bg-white/80 shadow-sm': currentChatId === item.id }"
      >
        <!-- Pin Indicator -->
        <div v-if="item.pinned" class="absolute top-1 right-1">
           <Pin :size="12" class="text-gray-400 -rotate-45" fill="currentColor" />
        </div>

        <!-- Avatar -->
        <div class="relative">
          <img :src="item.avatar" class="w-10 h-10 rounded-full object-cover bg-gray-200" alt="avatar" />
          <div v-if="item.online" class="absolute bottom-0 right-0 w-2.5 h-2.5 bg-green-500 border-2 border-white rounded-full"></div>
          
          <!-- Unread Badge -->
          <div 
            v-if="unreadCounts && unreadCounts[item.id] > 0" 
            class="absolute -top-1 -right-1 min-w-[16px] h-4 bg-red-500 text-white text-[10px] flex items-center justify-center rounded-full px-1 border border-white"
          >
            {{ unreadCounts[item.id] > 99 ? '99+' : unreadCounts[item.id] }}
          </div>
        </div>

        <!-- Content -->
        <div class="flex-1 min-w-0">
          <div class="flex justify-between items-baseline mb-0.5">
            <h3 class="text-sm font-medium text-gray-900 truncate">{{ item.name }}</h3>
            <span class="text-xs text-gray-400">{{ item.time }}</span>
          </div>
          <p class="text-xs text-gray-500 truncate">{{ item.preview }}</p>
        </div>

        <!-- Context Menu Trigger (Right Click) -->
        <div 
          class="absolute inset-0"
          @contextmenu.prevent="onContextMenu($event, item.id)"
        ></div>
      </div>
    </div>

    <!-- Custom Context Menu -->
    <div 
      v-if="showContextMenu" 
      class="fixed z-50 bg-white/90 backdrop-blur-md border border-gray-200 rounded-lg shadow-xl py-1 w-32"
      :style="{ top: menuPos.y + 'px', left: menuPos.x + 'px' }"
    >
      <button 
        @click="togglePin(contextMenuChatId)"
        class="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-blue-50 hover:text-blue-600 transition-colors"
      >
        {{ isPinned(contextMenuChatId) ? '取消置顶' : '置顶会话' }}
      </button>
      <button 
        @click="clearHistory(contextMenuChatId)"
        class="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50 transition-colors"
      >
        清空记录
      </button>
    </div>
  </div>
</template>

<script setup>
import { Search, Pin } from 'lucide-vue-next';
import { ref, computed, onMounted, onUnmounted, watch } from 'vue';

const props = defineProps({
  currentChatId: String,
  aiName: String,
  aiAvatar: String,
  unreadCounts: Object,
  lastMessages: Object
});

defineEmits(['select-chat']);

const searchQuery = ref('');
const chatMeta = ref({}); // { pinned: boolean }

// Mock or load metadata
const loadMeta = async () => {
  if (window.electronAPI) {
    const ids = ['deepseek', 'my-computer', 'file-transfer'];
    for (const id of ids) {
      const meta = await window.electronAPI.getChatMeta(id);
      chatMeta.value[id] = meta || { pinned: false };
    }
  }
};

onMounted(loadMeta);

// Context Menu State
const showContextMenu = ref(false);
const menuPos = ref({ x: 0, y: 0 });
const contextMenuChatId = ref('');

const closeMenu = () => showContextMenu.value = false;
onMounted(() => document.addEventListener('click', closeMenu));
onUnmounted(() => document.removeEventListener('click', closeMenu));

const onContextMenu = (e, chatId) => {
  contextMenuChatId.value = chatId;
  menuPos.value = { x: e.clientX, y: e.clientY };
  showContextMenu.value = true;
};

const isPinned = (id) => chatMeta.value[id]?.pinned;

const togglePin = async (id) => {
  if (window.electronAPI) {
    const newStatus = await window.electronAPI.togglePin(id);
    if (!chatMeta.value[id]) chatMeta.value[id] = {};
    chatMeta.value[id].pinned = newStatus;
  }
  closeMenu();
};

const clearHistory = async (id) => {
  if (confirm('确定清空该会话记录吗？')) {
    if (window.electronAPI) {
      await window.electronAPI.clearHistory(id);
      // Trigger refresh if needed, usually ChatWindow handles watching history
      // Ideally emit an event if current chat is cleared
      if (id === props.currentChatId) {
         // Force reload in ChatWindow by re-selecting or event bus (simplified here)
         window.location.reload(); // Quick fix for sync
      }
    }
  }
  closeMenu();
};

const rawItems = computed(() => [
  {
    id: 'deepseek',
    name: props.aiName || 'DeepSeek AI',
    avatar: props.aiAvatar || 'https://api.dicebear.com/7.x/bottts/svg?seed=deepseek',
    preview: props.lastMessages?.deepseek || '你好......',
    time: '12:30',
    online: true,
    isAI: true
  },
  {
    id: 'my-computer',
    name: '我的电脑',
    avatar: 'https://api.dicebear.com/7.x/initials/svg?seed=PC',
    preview: props.lastMessages?.['my-computer'] || '[图片] 截图20240126.png',
    time: '昨天',
    online: false,
    isAI: false
  },
  {
    id: 'file-transfer',
    name: '文件传输助手',
    avatar: 'https://api.dicebear.com/7.x/initials/svg?seed=File',
    preview: props.lastMessages?.['file-transfer'] || 'prd.md',
    time: '星期一',
    online: false,
    isAI: false
  }
]);

const items = computed(() => {
  // Merge meta
  return rawItems.value.map(item => ({
    ...item,
    pinned: chatMeta.value[item.id]?.pinned || false
  })).sort((a, b) => {
    // Sort by pinned
    if (a.pinned && !b.pinned) return -1;
    if (!a.pinned && b.pinned) return 1;
    return 0;
  });
});

const filteredItems = computed(() => {
  if (!searchQuery.value.trim()) return items.value;
  const q = searchQuery.value.toLowerCase();
  return items.value.filter(item => 
    item.name.toLowerCase().includes(q) || 
    item.preview.toLowerCase().includes(q)
  );
});
</script>

<style scoped>
.scrollbar-hide::-webkit-scrollbar {
    display: none;
}
.scrollbar-hide {
    -ms-overflow-style: none;
    scrollbar-width: none;
}
</style>
