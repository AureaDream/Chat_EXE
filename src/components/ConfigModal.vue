<template>
  <div v-if="show" class="fixed inset-0 z-50 flex items-center justify-center bg-black/20 backdrop-blur-sm">
    <div class="bg-white/90 backdrop-blur-md rounded-2xl shadow-2xl p-6 w-[500px] border border-gray-200/50 flex flex-col max-h-[90vh]" style="-webkit-app-region: no-drag;">
      
      <!-- Tabs -->
      <div class="flex gap-4 mb-6 border-b border-gray-200/50 pb-2">
        <button 
          @click="currentTab = 'general'"
          class="px-2 py-1 text-sm font-medium transition-colors relative"
          :class="currentTab === 'general' ? 'text-blue-500' : 'text-gray-500 hover:text-gray-700'"
        >
          API 配置
          <div v-if="currentTab === 'general'" class="absolute -bottom-2.5 left-0 w-full h-0.5 bg-blue-500 rounded-full"></div>
        </button>
        <button 
          @click="currentTab = 'persona'"
          class="px-2 py-1 text-sm font-medium transition-colors relative"
          :class="currentTab === 'persona' ? 'text-blue-500' : 'text-gray-500 hover:text-gray-700'"
        >
          AI 形象设定
          <div v-if="currentTab === 'persona'" class="absolute -bottom-2.5 left-0 w-full h-0.5 bg-blue-500 rounded-full"></div>
        </button>
        <button 
          @click="currentTab = 'user'"
          class="px-2 py-1 text-sm font-medium transition-colors relative"
          :class="currentTab === 'user' ? 'text-blue-500' : 'text-gray-500 hover:text-gray-700'"
        >
          个人资料
          <div v-if="currentTab === 'user'" class="absolute -bottom-2.5 left-0 w-full h-0.5 bg-blue-500 rounded-full"></div>
        </button>
      </div>

      <!-- General Tab (API Key & Settings) -->
      <div v-if="currentTab === 'general'" class="flex-1">
        <h2 class="text-lg font-medium text-gray-800 mb-4">API 配置</h2>
        <p class="text-sm text-gray-500 mb-4">
          初次使用需要配置 API Key，该信息将加密存储在本地。
        </p>
        
        <input 
          v-model="apiKey"
          type="password" 
          placeholder="请输入 sk-..." 
          class="w-full bg-gray-100 border border-gray-200 rounded-lg px-4 py-2.5 text-sm text-gray-800 outline-none focus:border-blue-500 transition-colors mb-6"
        >

        <h2 class="text-lg font-medium text-gray-800 mb-4">声音设置</h2>
        <div class="flex items-center justify-between bg-gray-50 p-3 rounded-lg border border-gray-100">
          <span class="text-sm text-gray-700">静音模式</span>
          <button 
            @click="isMuted = !isMuted"
            class="relative w-11 h-6 rounded-full transition-colors duration-200 focus:outline-none"
            :class="isMuted ? 'bg-blue-500' : 'bg-gray-200'"
          >
            <span 
              class="absolute left-1 top-1 w-4 h-4 bg-white rounded-full transition-transform duration-200 shadow-sm"
              :class="isMuted ? 'translate-x-5' : 'translate-x-0'"
            ></span>
          </button>
        </div>
      </div>

      <!-- Persona Tab -->
      <div v-else-if="currentTab === 'persona'" class="flex-1 overflow-y-auto pr-2 scrollbar-thin">
        <!-- Avatar & Name -->
        <div class="mb-4 flex gap-4 items-start">
          <div class="flex-1">
            <label class="block text-xs font-medium text-gray-500 mb-1.5">AI 昵称</label>
            <input 
              v-model="aiName"
              type="text" 
              placeholder="DeepSeek AI" 
              class="w-full bg-gray-100 border border-gray-200 rounded-lg px-4 py-2 text-sm text-gray-800 outline-none focus:border-blue-500 transition-colors"
            >
          </div>
          <div class="w-24 flex flex-col items-center">
             <label class="block text-xs font-medium text-gray-500 mb-1.5">头像</label>
             <div 
               @click="selectImage('ai')"
               class="w-16 h-16 rounded-full bg-gray-100 border border-gray-200 flex items-center justify-center cursor-pointer hover:bg-gray-200 transition-colors overflow-hidden relative group"
             >
                <img v-if="aiAvatar" :src="aiAvatar" class="w-full h-full object-cover" />
                <span v-else class="text-xs text-gray-400">上传</span>
                <div class="absolute inset-0 bg-black/30 hidden group-hover:flex items-center justify-center text-white text-xs">更换</div>
             </div>
          </div>
        </div>

        <!-- Style / System Prompt -->
        <div class="mb-4">
          <label class="block text-xs font-medium text-gray-500 mb-1.5">语言风格 / 系统提示词</label>
          <textarea 
            v-model="aiStyle"
            rows="4"
            placeholder="你是一个专业的助手..." 
            class="w-full bg-gray-100 border border-gray-200 rounded-lg px-4 py-2.5 text-sm text-gray-800 outline-none focus:border-blue-500 transition-colors resize-none"
          ></textarea>
        </div>

        <!-- Reference File -->
        <div class="mb-4">
          <label class="block text-xs font-medium text-gray-500 mb-1.5">语言风格参考文件</label>
          <div class="flex gap-2">
            <button 
              @click="selectReferenceFile"
              class="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-600 px-4 py-2 rounded-lg text-sm transition-colors border border-gray-200 border-dashed"
            >
              <span v-if="referenceFileName">{{ referenceFileName }}</span>
              <span v-else>+ 选择文件 (md, txt, doc)</span>
            </button>
            <button 
              v-if="referenceFileContent" 
              @click="clearReferenceFile"
              class="px-3 text-red-500 hover:bg-red-50 rounded-lg transition-colors"
              title="清除文件"
            >
              ×
            </button>
          </div>
          <p v-if="referenceFileContent" class="text-xs text-green-600 mt-1">
            已加载 {{ referenceFileContent.length }} 字符
          </p>
        </div>
      </div>

      <!-- User Tab -->
      <div v-else-if="currentTab === 'user'" class="flex-1 overflow-y-auto pr-2 scrollbar-thin">
        <h2 class="text-lg font-medium text-gray-800 mb-4">个人资料设置</h2>
        
        <div class="mb-6 flex flex-col items-center">
          <div 
            @click="selectImage('user')"
            class="w-24 h-24 rounded-full bg-gray-100 border border-gray-200 flex items-center justify-center cursor-pointer hover:bg-gray-200 transition-colors overflow-hidden relative group mb-3"
          >
            <img v-if="userAvatar" :src="userAvatar" class="w-full h-full object-cover" />
            <div v-else class="w-full h-full bg-gradient-to-tr from-blue-400 to-blue-600 flex items-center justify-center text-white text-xl font-bold">Me</div>
            <div class="absolute inset-0 bg-black/30 hidden group-hover:flex items-center justify-center text-white text-sm">更换头像</div>
          </div>
          <p class="text-xs text-gray-400">点击上方头像上传图片</p>
        </div>

        <div class="mb-4">
          <label class="block text-xs font-medium text-gray-500 mb-1.5">昵称</label>
          <input 
            v-model="userName"
            type="text" 
            placeholder="Me" 
            class="w-full bg-gray-100 border border-gray-200 rounded-lg px-4 py-2 text-sm text-gray-800 outline-none focus:border-blue-500 transition-colors"
          >
        </div>
      </div>

      <!-- Theme Tab -->
      <div v-else-if="currentTab === 'theme'" class="flex-1 overflow-y-auto pr-2 scrollbar-thin">
        <h2 class="text-lg font-medium text-gray-800 mb-4">主题颜色设置</h2>
        
        <div class="mb-6">
          <label class="block text-xs font-medium text-gray-500 mb-2">选择预设主题</label>
          <div class="flex gap-3 flex-wrap">
             <button 
               v-for="color in presetColors" 
               :key="color.value"
               @click="setThemeColor(color.value)"
               class="w-8 h-8 rounded-full border-2 transition-transform hover:scale-110"
               :class="themeColor === color.value ? 'border-gray-600 scale-110' : 'border-transparent'"
               :style="{ backgroundColor: color.value }"
               :title="color.name"
             ></button>
          </div>
        </div>

        <div class="mb-4">
          <label class="block text-xs font-medium text-gray-500 mb-1.5">自定义颜色 (Hex)</label>
          <div class="flex gap-3 items-center">
            <input 
              v-model="themeColor"
              type="color" 
              class="w-10 h-10 rounded cursor-pointer border-none bg-transparent"
            >
            <input 
              v-model="themeColor"
              type="text" 
              class="flex-1 bg-gray-100 border border-gray-200 rounded-lg px-4 py-2 text-sm text-gray-800 outline-none focus:border-blue-500 transition-colors uppercase"
              maxlength="7"
            >
          </div>
        </div>

        <!-- Preview -->
        <div class="mt-6 p-4 rounded-xl border border-gray-100 bg-gray-50/50">
          <p class="text-xs text-gray-400 mb-2">预览效果</p>
          <div class="flex gap-2 justify-end mb-2">
            <div 
              class="px-3 py-2 rounded-2xl text-white text-sm shadow-sm"
              :style="{ backgroundColor: themeColor }"
            >
              你好，这是主题色预览
            </div>
          </div>
          <div class="flex justify-end">
             <button 
               class="text-white px-4 py-1.5 rounded-lg text-xs shadow-sm"
               :style="{ backgroundColor: themeColor }"
             >
               按钮样式
             </button>
          </div>
        </div>
      </div>
      
      <div class="flex justify-end gap-3 mt-6 pt-4 border-t border-gray-200/50">
        <button 
          @click="saveConfig"
          class="bg-blue-500 hover:bg-blue-600 text-white px-6 py-2 rounded-lg text-sm transition-colors shadow-sm disabled:opacity-50 disabled:cursor-not-allowed"
          :disabled="!apiKey.trim()"
        >
          保存并应用
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, watch } from 'vue';

const props = defineProps({
  show: Boolean,
  initialTab: {
    type: String,
    default: 'general'
  }
});

const emit = defineEmits(['saved']);

const currentTab = ref('general');

// Watch for prop changes to switch tab when opened
watch(() => props.initialTab, (newTab) => {
  if (newTab) currentTab.value = newTab;
});

watch(() => props.show, (newShow) => {
  if (newShow && props.initialTab) {
    currentTab.value = props.initialTab;
  }
});

// Config State
const apiKey = ref('');
const isMuted = ref(false);
// AI Config
const aiName = ref('DeepSeek AI');
const aiAvatar = ref('');
const aiStyle = ref('');
const referenceFileName = ref('');
const referenceFileContent = ref('');
// User Config
const userName = ref('Me');
const userAvatar = ref('');
// Theme Config
const themeColor = ref('#0099FF');

const presetColors = [
  { name: '少女粉', value: '#EC4899' },
  { name: '高级灰', value: '#6B7280' },
  { name: '经典蓝', value: '#3B82F6' },
  { name: '活力黄', value: '#EAB308' },
  { name: '清新绿', value: '#10B981' },
];

onMounted(async () => {
  if (window.electronAPI && window.electronAPI.getConfig) {
    try {
      const config = await window.electronAPI.getConfig();
      if (config) {
        if (config.apiKey) apiKey.value = config.apiKey;
        if (config.isMuted !== undefined) isMuted.value = config.isMuted;
        if (config.aiName) aiName.value = config.aiName;
        if (config.aiAvatar) aiAvatar.value = config.aiAvatar;
        if (config.aiStyle) aiStyle.value = config.aiStyle;
        if (config.referenceFileName) referenceFileName.value = config.referenceFileName;
        if (config.referenceFileContent) referenceFileContent.value = config.referenceFileContent;
        
        // Load User Config
        if (config.userName) userName.value = config.userName;
        if (config.userAvatar) userAvatar.value = config.userAvatar;

        // Load Theme Config
        if (config.themeColor) themeColor.value = config.themeColor;
      }
    } catch (e) {
      console.error('Failed to load config:', e);
    }
  }
});

const setThemeColor = (color) => {
  themeColor.value = color;
};

const selectReferenceFile = async () => {
  if (window.electronAPI && window.electronAPI.selectFile) {
    const result = await window.electronAPI.selectFile();
    if (result) {
      referenceFileName.value = result.path.split(/[\\/]/).pop();
      referenceFileContent.value = result.content;
    }
  }
};

const clearReferenceFile = () => {
  referenceFileName.value = '';
  referenceFileContent.value = '';
};

const selectImage = async (type) => {
  if (window.electronAPI && window.electronAPI.selectImage) {
    const dataUrl = await window.electronAPI.selectImage();
    if (dataUrl) {
      if (type === 'ai') {
        aiAvatar.value = dataUrl;
      } else if (type === 'user') {
        userAvatar.value = dataUrl;
      }
    }
  }
};

const saveConfig = async () => {
  if (!apiKey.value.trim()) return;
  
  const config = {
    apiKey: apiKey.value.trim(),
    isMuted: isMuted.value,
    // AI
    aiName: aiName.value.trim() || 'DeepSeek AI',
    aiAvatar: aiAvatar.value.trim(),
    aiStyle: aiStyle.value.trim(),
    referenceFileName: referenceFileName.value,
    referenceFileContent: referenceFileContent.value,
    // User
    userName: userName.value.trim() || 'Me',
    userAvatar: userAvatar.value.trim(),
    // Theme
    themeColor: themeColor.value
  };

  if (window.electronAPI && window.electronAPI.saveConfig) {
    try {
      const success = await window.electronAPI.saveConfig(config);
      if (success) {
        emit('saved');
      } else {
        alert('保存失败，请重试');
      }
    } catch (e) {
      console.error('Error saving config:', e);
      alert('保存出错: ' + e.message);
    }
  }
};
</script>

<style scoped>
.scrollbar-thin::-webkit-scrollbar {
  width: 4px;
}
.scrollbar-thin::-webkit-scrollbar-track {
  background: transparent;
}
.scrollbar-thin::-webkit-scrollbar-thumb {
  background: #e5e7eb;
  border-radius: 2px;
}
</style>
