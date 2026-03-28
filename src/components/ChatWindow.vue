<template>
  <div class="h-full flex-1 flex flex-col bg-transparent min-w-0">
    <!-- 顶部标题栏 -->
    <div class="h-16 flex items-center justify-between px-6 border-b border-gray-200/50" style="-webkit-app-region: drag;">
      <div class="flex items-center gap-3">
        <h2 class="text-lg font-medium text-gray-800 select-none">{{ currentTitle }}</h2>
        <!-- 在线状态指示灯 -->
        <div v-if="chatId === 'deepseek'" class="w-2 h-2 rounded-full bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.6)]"></div>
        <span v-if="isTyping && chatId === 'deepseek'" class="text-xs text-gray-400 animate-pulse">对方正在输入...</span>
      </div>
      
      <!-- 窗口控制按钮已移至全局 WindowControls 组件 -->
    </div>

    <!-- 消息列表区域 -->
    <div class="flex-1 overflow-y-auto p-6 space-y-6 scrollbar-thin">
      <div 
        v-for="msg in messages" 
        :key="msg.id" 
        class="flex gap-3"
        :class="{ 'flex-row-reverse': msg.isSelf }"
      >
        <!-- 头像 -->
        <div class="flex-shrink-0">
          <img 
            v-if="!msg.isSelf" 
            :src="currentChatAvatar" 
            class="w-9 h-9 rounded-full bg-gray-200 mt-1 shadow-sm select-none object-cover" 
            alt="Avatar"
          />
          <div 
            v-else-if="userAvatar"
            class="w-9 h-9 rounded-full mt-1 shadow-sm select-none overflow-hidden"
          >
             <img :src="userAvatar" class="w-full h-full object-cover" alt="Me" />
          </div>
          <div 
            v-else 
            class="w-9 h-9 rounded-full bg-gradient-to-tr from-blue-400 to-blue-600 flex items-center justify-center text-white text-xs font-bold mt-1 shadow-sm select-none"
          >
            Me
          </div>
        </div>

        <!-- 消息气泡 -->
        <div class="max-w-[70%]">
          <div 
            class="p-3 rounded-2xl shadow-sm text-sm leading-relaxed whitespace-pre-wrap break-words select-text"
            :class="[
              msg.isSelf 
                ? 'bg-[#0099FF] text-white rounded-tr-sm' 
                : 'bg-white/90 text-gray-800 rounded-tl-sm'
            ]"
          >
            {{ msg.content }}
          </div>
        </div>
      </div>
    </div>

    <!-- 底部输入区域 -->
    <div class="h-40 border-t border-gray-200/50 flex flex-col bg-white/40 relative z-10" style="-webkit-app-region: no-drag;">
      <!-- 工具栏 -->
      <div class="relative flex items-center gap-4 px-4 py-2 text-gray-500">
        <!-- Emoji Picker -->
        <div 
          v-if="showEmojiPicker" 
          id="emoji-picker-container"
          class="absolute bottom-full left-4 mb-2 z-50 shadow-xl rounded-lg border border-gray-200 bg-white"
        >
          <EmojiPicker :native="true" @select="onSelectEmoji" />
        </div>

        <button 
          id="emoji-button"
          @click.stop="showEmojiPicker = !showEmojiPicker"
          class="transition-colors p-1 rounded hover:bg-gray-100/50 hover:text-[var(--primary-color)]" 
          title="表情"
        >
          <Smile :size="22" stroke-width="1.5" />
        </button>
        <button class="transition-colors p-1 rounded hover:bg-gray-100/50 hover:text-[var(--primary-color)]" title="图片"><Image :size="22" stroke-width="1.5" /></button>
        <button class="transition-colors p-1 rounded hover:bg-gray-100/50 hover:text-[var(--primary-color)]" title="文件"><Folder :size="22" stroke-width="1.5" /></button>
        <button 
          @click="$emit('open-history')"
          class="transition-colors p-1 rounded hover:bg-gray-100/50 hover:text-[var(--primary-color)]" 
          title="历史记录"
        >
          <History :size="22" stroke-width="1.5" />
        </button>
        <button 
          @click="clearHistory"
          class="transition-colors p-1 rounded hover:bg-red-50 hover:text-red-500" 
          title="清空聊天记录"
          v-if="chatId === 'deepseek'"
        >
          <Trash2 :size="22" stroke-width="1.5" />
        </button>
      </div>

      <!-- 多行输入框 -->
      <textarea 
        v-model="inputText"
        @keydown.enter.exact.prevent="sendMessage"
        class="flex-1 w-full bg-transparent px-5 py-2 resize-none outline-none text-sm text-gray-800 placeholder-gray-400 scrollbar-hide font-sans pointer-events-auto relative z-20"
        :placeholder="chatId === 'deepseek' ? '发送给 ' + aiName : '发送给 我的电脑'"
        :disabled="isTyping && chatId === 'deepseek'"
      ></textarea>

      <!-- 发送按钮栏 -->
      <div class="px-4 py-3 flex justify-end">
        <button 
          @click="sendMessage"
          class="text-white px-6 py-1.5 rounded-lg text-sm transition-colors shadow-sm disabled:opacity-50 disabled:cursor-not-allowed pointer-events-auto"
          :style="{ backgroundColor: 'var(--primary-color)' }"
          :disabled="!inputText.trim() || (isTyping && chatId === 'deepseek')"
        >
          发送
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, nextTick, onMounted, onUnmounted, computed, watch } from 'vue';
import { Smile, Image, Folder, History, Trash2 } from 'lucide-vue-next';
import EmojiPicker from 'vue3-emoji-picker'
import 'vue3-emoji-picker/css'
import { audioHelper } from '../utils/audioHelper'

const props = defineProps({
  chatId: { type: String, default: 'deepseek' },
  userAvatar: String,
  userName: String,
  aiName: String,
  aiAvatar: String,
  aiStyle: String,
  referenceFileContent: String,
  isAI: { type: Boolean, default: true } // New prop to check if contact is AI
});

const emit = defineEmits(['open-history', 'new-message']);

const messages = ref([]);
const inputText = ref('');
const isTyping = ref(false);
const apiKey = ref('');
const showEmojiPicker = ref(false);

const currentTitle = computed(() => {
  if (props.chatId === 'my-computer') return '我的电脑';
  if (props.chatId === 'file-transfer') return '文件传输助手';
  return props.aiName || 'DeepSeek AI';
});

const currentChatAvatar = computed(() => {
  if (props.chatId === 'my-computer') return 'https://api.dicebear.com/7.x/initials/svg?seed=PC';
  if (props.chatId === 'file-transfer') return 'https://api.dicebear.com/7.x/initials/svg?seed=File';
  return props.aiAvatar || 'https://api.dicebear.com/7.x/bottts/svg?seed=deepseek';
});

// Watch chatId to switch history
watch(() => props.chatId, async (newId) => {
  messages.value = []; // Clear current messages
  
  if (newId === 'deepseek') {    if (window.electronAPI) {
      const history = await window.electronAPI.getHistory(newId);
      messages.value = history || [];
    }
  } else if (newId === 'my-computer' || newId === 'file-transfer') {
    // Also load from backend for persistence
    if (window.electronAPI) {
      const history = await window.electronAPI.getHistory(newId);
      messages.value = history || [];
    }
  }
  await scrollToBottom();
}, { immediate: true });

// Watch messages to auto scroll
watch(() => messages.value.length, () => {
  scrollToBottom();
});

// Click Outside Handler
const closeEmojiPicker = (e) => {
  const picker = document.getElementById('emoji-picker-container');
  const button = document.getElementById('emoji-button');
  if (showEmojiPicker.value && picker && !picker.contains(e.target) && !button.contains(e.target)) {
    showEmojiPicker.value = false;
  }
};

onMounted(() => {
  document.addEventListener('click', closeEmojiPicker);
});

onUnmounted(() => {
  document.removeEventListener('click', closeEmojiPicker);
});

// 初始化加载 API Key
onMounted(async () => {
  if (window.electronAPI) {
    try {
      const config = await window.electronAPI.getConfig();
      if (config && config.apiKey) {
        apiKey.value = config.apiKey;
      }
      
      // Load initial history
      const history = await window.electronAPI.getHistory(props.chatId);
      messages.value = history || [];
      await scrollToBottom();
    } catch (e) {
      console.error('Failed to load config:', e);
    }
  }
});

const onSelectEmoji = (emoji) => {
  inputText.value += emoji.i;
};

// Helper: Split message into segments based on sentence delimiters
const splitMessage = (text) => {
  // Replace delimiters with delimiter + special separator
  // Delimiters: 。！？!?;；~～ (and newline)
  // We want to keep the delimiter attached to the end of the segment.
  const separator = '|||';
  // Regex matches: one or more delimiters.
  // We use replace to insert separator after the delimiters.
  let modified = text.replace(/([。！？!?;；~～\n]+)/g, '$1' + separator);
  
  // Split and filter empty strings
  let chunks = modified.split(separator).map(c => c.trim()).filter(c => c);
  
  // If no split happened (no delimiters), return original text as one chunk
  if (chunks.length === 0 && text.trim()) {
    return [text.trim()];
  }
  
  return chunks;
};

// Clear History
const clearHistory = async () => {
  if (!confirm('确定要清空所有聊天记录吗？此操作无法撤销。')) return;

  // Force reset typing state to ensure input is enabled
  isTyping.value = false;

  if (window.electronAPI) {
    const success = await window.electronAPI.clearHistory(props.chatId);
    if (success) {
      messages.value = [];
    } else {
      alert('清空失败');
    }
  } else {
    // Web Mode Fallback
    messages.value = [];
  }
};

const sendMessage = async () => {
  // 1. Mandatory: Get current active uniqueID immediately
  const currentId = props.chatId;
  const content = inputText.value.trim();
  if (!content) return;

  // 2. Render User Message (UI Logic)
  const userMsg = {
    id: Date.now(),
    isSelf: true,
    content: content,
    role: 'user'
  };

  messages.value.push(userMsg);
  inputText.value = '';
  scrollToBottom();
  audioHelper.playAudio('send');

  if (window.electronAPI) {
    await window.electronAPI.saveMessage({ chatId: currentId, message: userMsg });
  }

  // 3. Blacklist Validation & AI Logic Decoupling
  const NON_AI_CHATS = ['my-computer', 'file-transfer'];
  
  // Only proceed to AI logic if:
  // a) Current ID is NOT in blacklist
  // b) isAI prop is true
  // c) Current ID is actually what we think (double check prop)
  if (!NON_AI_CHATS.includes(currentId) && props.isAI) {
    await triggerAIResponse(currentId);
  }
};

const triggerAIResponse = async (targetChatId) => {
  // 0. Check API Key
  if (!apiKey.value) {
    alert('请先配置 API Key');
    return;
  }

  isTyping.value = true;

  try {
    // Construct context
    const apiMessages = messages.value
      .slice(-10)
      .map(m => ({
        role: m.role || (m.isSelf ? 'user' : 'assistant'),
        content: m.content
      }));

    let systemPrompt = '';
    if (props.aiStyle) {
      systemPrompt += `你需要扮演${props.aiName || '无名氏'}，性格风格是：${props.aiStyle}。\n`;
    }
    if (props.referenceFileContent) {
      systemPrompt += `参考资料内容：\n${props.referenceFileContent}\n\n`;
    }

    if (window.electronAPI) {
      const response = await window.electronAPI.chatCompletion(apiMessages, systemPrompt);
      if (response) {
        const chunks = splitMessage(response);
        
        for (const chunk of chunks) {
          // Interrupt check: ensure we are still typing and chat hasn't changed
          if (!isTyping.value || props.chatId !== targetChatId) break;

          await new Promise(resolve => setTimeout(resolve, 1500));
          
          if (!isTyping.value || props.chatId !== targetChatId) break;

          const aiMsg = {
            id: Date.now() + Math.random(),
            isSelf: false,
            content: chunk,
            role: 'assistant'
          };
          
          messages.value.push(aiMsg);
          scrollToBottom();
          audioHelper.playAudio('receive');
          
          await window.electronAPI.saveMessage({ chatId: targetChatId, message: aiMsg });
          emit('new-message', targetChatId, aiMsg);
        }
      }
    }
  } catch (error) {
    if (isTyping.value && props.chatId === targetChatId) {
      console.error('Chat Error:', error);
      const errorMsg = {
        id: Date.now(),
        isSelf: false,
        content: 'Error: ' + error.message,
        role: 'assistant'
      };
      messages.value.push(errorMsg);
    }
  } finally {
    if (props.chatId === targetChatId) {
      isTyping.value = false;
      scrollToBottom();
    }
  }
};

const scrollToBottom = async () => {
  await nextTick();
  const container = document.querySelector('.overflow-y-auto');
  if (container) {
    container.scrollTop = container.scrollHeight;
  }
};

// Manual Dragging Logic
let isDragging = false;
let startX = 0;
let startY = 0;

const startDrag = (event) => {
  if (!window.electronAPI) return;
  
  // Mutex Check: If resizing is active, do not drag
  if (window.electronDragState?.isResizing) return;

  // Safety check: ensure only left mouse button triggers drag
  if (event.button !== 0) return;

  // Prevent drag if clicking on interactive elements
  if (['BUTTON', 'INPUT', 'TEXTAREA', 'A'].includes(event.target.tagName) || event.target.closest('button')) return;
  
  // Edge detection: if click is too close to edges (resize area), ignore drag
  // This acts as a backup even if ResizeHandles are present
  const edgeThreshold = 10;
  const { clientX, clientY } = event;
  const { innerWidth, innerHeight } = window;
  
  if (
    clientX < edgeThreshold || 
    clientX > innerWidth - edgeThreshold || 
    clientY < edgeThreshold || // Top edge
    clientY > innerHeight - edgeThreshold // Should not happen on title bar but good for safety
  ) {
    return;
  }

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

<style scoped>
/* 自定义滚动条样式 (Webkit) */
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

/* 隐藏输入框滚动条但保留功能 */
.scrollbar-hide::-webkit-scrollbar {
  display: none;
}
.scrollbar-hide {
  -ms-overflow-style: none;  /* IE and Edge */
  scrollbar-width: none;  /* Firefox */
}
</style>
