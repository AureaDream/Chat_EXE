<template>
  <div v-if="show" class="fixed inset-0 z-50 flex items-center justify-center bg-black/20 backdrop-blur-sm">
    <div class="bg-white/90 backdrop-blur-md rounded-2xl shadow-2xl p-6 w-[600px] h-[700px] border border-gray-200/50 flex flex-col" style="-webkit-app-region: no-drag;">
      <!-- Header -->
      <div class="flex justify-between items-center mb-4">
        <h2 class="text-xl font-medium text-gray-800 flex items-center gap-2">
          <HistoryIcon :size="24" class="text-gray-600" />
          聊天记录 ({{ messageCount }})
        </h2>
        <button 
          @click="$emit('close')"
          class="p-2 text-gray-500 hover:bg-gray-100 rounded-lg transition-colors"
        >
          <X :size="20" />
        </button>
      </div>

      <!-- Search -->
      <div class="mb-4 relative">
        <Search class="absolute left-3 top-2.5 text-gray-400" :size="18" />
        <input 
          v-model="searchQuery"
          type="text" 
          placeholder="搜索聊天记录..." 
          class="w-full bg-gray-100 border border-gray-200 rounded-lg pl-10 pr-4 py-2 text-sm outline-none focus:border-blue-500 transition-colors"
        >
      </div>

      <!-- List -->
      <div class="flex-1 overflow-y-auto pr-2 scrollbar-thin space-y-4">
        <div v-if="filteredMessages.length === 0" class="text-center text-gray-400 py-10">
          未找到相关记录
        </div>
        <div 
          v-for="msg in filteredMessages" 
          :key="msg.id"
          class="flex gap-3"
        >
          <!-- Avatar -->
          <div class="flex-shrink-0 mt-1">
             <img 
               v-if="!msg.isSelf" 
               :src="aiAvatar || 'https://api.dicebear.com/7.x/bottts/svg?seed=deepseek'" 
               class="w-8 h-8 rounded-full bg-gray-200 object-cover" 
             />
             <img 
               v-else-if="userAvatar" 
               :src="userAvatar" 
               class="w-8 h-8 rounded-full object-cover" 
             />
             <div 
               v-else 
               class="w-8 h-8 rounded-full bg-blue-500 flex items-center justify-center text-white text-xs font-bold"
             >
               Me
             </div>
          </div>
          
          <!-- Content -->
          <div class="flex-1">
            <div class="flex items-baseline justify-between mb-1">
              <span class="text-sm font-medium text-gray-700">
                {{ msg.isSelf ? (userName || 'Me') : (aiName || 'DeepSeek AI') }}
              </span>
              <span class="text-xs text-gray-400">
                {{ new Date(msg.id).toLocaleString() }}
              </span>
            </div>
            <div class="text-sm text-gray-600 bg-gray-50 p-2 rounded-lg whitespace-pre-wrap break-words">
              {{ msg.content }}
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, watch } from 'vue';
import { History as HistoryIcon, X, Search } from 'lucide-vue-next';

const props = defineProps({
  show: Boolean,
  chatId: String,
  userAvatar: String,
  userName: String,
  aiName: String,
  aiAvatar: String
});

defineEmits(['close']);

const messages = ref([]);
const searchQuery = ref('');

const loadHistory = async () => {
  if (window.electronAPI) {
    const history = await window.electronAPI.getHistory(props.chatId);
    messages.value = history || [];
  }
};

watch(() => props.show, (newVal) => {
  if (newVal) {
    loadHistory();
    searchQuery.value = '';
  }
});

const filteredMessages = computed(() => {
  if (!searchQuery.value.trim()) return messages.value;
  const q = searchQuery.value.toLowerCase();
  return messages.value.filter(m => m.content.toLowerCase().includes(q));
});

const messageCount = computed(() => messages.value.length);
</script>

<style scoped>
.scrollbar-thin::-webkit-scrollbar {
  width: 6px;
}
.scrollbar-thin::-webkit-scrollbar-track {
  background: transparent;
}
.scrollbar-thin::-webkit-scrollbar-thumb {
  background-color: rgba(0, 0, 0, 0.1);
  border-radius: 3px;
}
.scrollbar-thin::-webkit-scrollbar-thumb:hover {
  background-color: rgba(0, 0, 0, 0.2);
}
</style>