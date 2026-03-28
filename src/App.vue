<script setup>
import { ref, onMounted, provide, computed } from 'vue'
import Sidebar from './components/Sidebar.vue'
import MessageList from './components/MessageList.vue'
import ChatWindow from './components/ChatWindow.vue'
import ConfigModal from './components/ConfigModal.vue'
import AlbumModal from './components/AlbumModal.vue'
import HistoryModal from './components/HistoryModal.vue'
import WindowControls from './components/WindowControls.vue'
import ResizeHandles from './components/ResizeHandles.vue'
import { audioHelper } from './utils/audioHelper'

const showConfig = ref(false);
const showAlbum = ref(false);
const showHistory = ref(false);
const initialTab = ref('general');
const isConfigured = ref(false);

// App State
const currentChatId = ref('deepseek');
const unreadCounts = ref({
  deepseek: 0,
  'my-computer': 0,
  'file-transfer': 0
});

// Latest message previews
const lastMessages = ref({
  deepseek: '你好……',
  'my-computer': '[图片] 截图20240126.png',
  'file-transfer': 'prd.md'
});

const totalUnread = computed(() => {
  return Object.values(unreadCounts.value).reduce((a, b) => a + b, 0);
});

const switchChat = (id) => {
  currentChatId.value = id;
  unreadCounts.value[id] = 0; // Clear unread
};

const onNewMessage = (chatId, msg) => {
  // If message is NOT from self and NOT current chat, increment unread
  if (!msg.isSelf && chatId !== currentChatId.value) {
    unreadCounts.value[chatId] = (unreadCounts.value[chatId] || 0) + 1;
  }
  
  // Update last message preview
  // Truncate if too long
  let preview = msg.content;
  if (preview.length > 20) {
    preview = preview.substring(0, 20) + '...';
  }
  lastMessages.value[chatId] = preview;
};

// User Config
const userAvatar = ref('');
const userName = ref('Me');

// AI Config
const aiName = ref('DeepSeek AI');
const aiAvatar = ref('');
const aiStyle = ref('');
const referenceFileContent = ref('');

// Theme Config
const themeColor = ref('#0099FF');

// Provide unread counts to children
provide('unreadCounts', unreadCounts);

// Provide API Key status to children if needed
provide('isConfigured', isConfigured);

const loadConfig = async () => {
  if (!window.electronAPI) return;
  
  try {
    const config = await window.electronAPI.getConfig();
    if (config) {
      if (config.userAvatar) userAvatar.value = config.userAvatar;
      if (config.userName) userName.value = config.userName;
      
      // Update Audio Mute State
      if (config.isMuted !== undefined) {
        audioHelper.setMuted(config.isMuted);
      }
      
      if (config.aiName) aiName.value = config.aiName;
      if (config.aiAvatar) aiAvatar.value = config.aiAvatar;
      if (config.aiStyle) aiStyle.value = config.aiStyle;
      if (config.referenceFileContent) referenceFileContent.value = config.referenceFileContent;
      if (config.themeColor) {
         themeColor.value = config.themeColor;
         applyTheme(config.themeColor);
      }
    }
  } catch (error) {
    console.error('Failed to load config:', error);
  }
};

onMounted(async () => {
  if (window.electronAPI) {
    try {
      // Check API Key
      const key = await window.electronAPI.getApiKey();
      // console.log('App mounted, key:', key ? 'Present' : 'Missing');
      if (!key) {
        showConfig.value = true;
        initialTab.value = 'general';
        isConfigured.value = false;
      } else {
        isConfigured.value = true;
      }

      // Load User Config
      await loadConfig();
    } catch (error) {
      console.error('Failed to get config:', error);
      showConfig.value = true;
    }
  } else {
    // Fallback for non-electron environment (e.g. browser dev)
    console.warn('Electron API not available');
    showConfig.value = true;
  }
});

const applyTheme = (color) => {
  document.documentElement.style.setProperty('--primary-color', color);
  // Calculate hover color (simply same color for now, or slight darken if possible via js)
  // For simplicity we just use the same color or let CSS filters handle it if we used HSL
  document.documentElement.style.setProperty('--primary-hover', color);
};

const openSettings = (tab = 'general') => {
  initialTab.value = tab;
  showConfig.value = true;
};

const onConfigSaved = async () => {
  showConfig.value = false;
  isConfigured.value = true;
  // Reload config to apply settings immediately
  await loadConfig();
};

// Global Event Listener for Mouse Up to ensure drag/resize states are cleared
// This acts as a final safety net for stuck states
onMounted(() => {
  window.addEventListener('mouseup', () => {
    // Reset any global drag/resize flags if we were using them
    // Since components manage their own state but listen to document mouseup, 
    // this is mostly for verifying we are clean.
    // However, to be extra safe, we can broadcast a "reset" if we had an event bus.
    // For now, relying on the robust checks in components.
    
    // Actually, let's set a global flag on window to help components coordinate
    if (window.electronDragState) {
      window.electronDragState.isResizing = false;
      window.electronDragState.isDragging = false;
    }
  });

  // Initialize global state
  window.electronDragState = {
    isResizing: false,
    isDragging: false
  };
});
</script>

<template>
  <div class="relative flex h-screen w-screen overflow-hidden rounded-xl bg-[rgba(255,255,255,0.4)] backdrop-blur-[20px] backdrop-saturate-[180%] border border-[rgba(255,255,255,0.2)] font-sans text-gray-900 select-none">
    
    <!-- Main Content (Only shown if configured) -->
    <template v-if="isConfigured">
      <!-- Left Sidebar -->
      <Sidebar 
        :userAvatar="userAvatar"
        :totalUnread="totalUnread"
        @open-settings="openSettings" 
        @open-album="showAlbum = true"
      />

      <!-- Message List -->
      <MessageList 
        :currentChatId="currentChatId"
        :aiName="aiName"
        :aiAvatar="aiAvatar"
        :unreadCounts="unreadCounts"
        :lastMessages="lastMessages"
        @select-chat="switchChat"
      />

      <!-- Main Chat Window -->
      <ChatWindow 
        :chatId="currentChatId"
        :userAvatar="userAvatar"
        :userName="userName"
        :aiName="aiName"
        :aiAvatar="aiAvatar"
        :aiStyle="aiStyle"
        :referenceFileContent="referenceFileContent"
        :isAI="currentChatId === 'deepseek'" 
        @open-history="showHistory = true"
        @new-message="onNewMessage"
      />
    </template>
    
    <!-- Config Modal (Always on top if not configured) -->
    <ConfigModal 
      :show="showConfig" 
      :initialTab="initialTab"
      @saved="onConfigSaved" 
    />
    
    <!-- Album Modal -->
    <AlbumModal 
      :show="showAlbum"
      @close="showAlbum = false"
    />

    <!-- History Modal -->
    <HistoryModal 
      :show="showHistory"
      :chatId="currentChatId"
      :userAvatar="userAvatar"
      :userName="userName"
      :aiName="aiName"
      :aiAvatar="aiAvatar"
      @close="showHistory = false"
    />

    <!-- Global Window Controls (Placed last to ensure top stacking order) -->
    <WindowControls />
    <!-- Resize Handles for Frameless Window -->
    <ResizeHandles />
  </div>
</template>

<style>
/* Global scrollbar styling */
::-webkit-scrollbar {
  width: 6px;
  height: 6px;
}

::-webkit-scrollbar-track {
  background: transparent;
}

::-webkit-scrollbar-thumb {
  background: rgba(0, 0, 0, 0.1);
  border-radius: 3px;
}

::-webkit-scrollbar-thumb:hover {
  background: rgba(0, 0, 0, 0.2);
}
</style>
