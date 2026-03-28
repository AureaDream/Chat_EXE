<template>
  <div v-if="show" class="fixed inset-0 z-50 flex items-center justify-center bg-black/20 backdrop-blur-sm">
    <div class="bg-white/90 backdrop-blur-md rounded-2xl shadow-2xl p-6 w-[800px] h-[600px] border border-gray-200/50 flex flex-col" style="-webkit-app-region: no-drag;">
      <!-- Header -->
      <div class="flex justify-between items-center mb-6">
        <h2 class="text-xl font-medium text-gray-800 flex items-center gap-2">
          <ImageIcon :size="24" class="text-yellow-500" />
          我的相册
        </h2>
        <div class="flex gap-3">
          <button 
            @click="uploadImage"
            class="px-4 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded-lg text-sm transition-colors shadow-sm flex items-center gap-2"
          >
            <Upload :size="16" />
            上传照片
          </button>
          <button 
            @click="$emit('close')"
            class="p-2 text-gray-500 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <X :size="20" />
          </button>
        </div>
      </div>

      <!-- Gallery Grid -->
      <div class="flex-1 overflow-y-auto pr-2 scrollbar-thin">
        <div v-if="images.length === 0" class="h-full flex flex-col items-center justify-center text-gray-400">
          <ImageIcon :size="48" class="mb-4 opacity-50" />
          <p>暂无照片，点击右上角上传</p>
        </div>
        
        <div v-else class="grid grid-cols-3 md:grid-cols-4 gap-4">
          <div 
            v-for="(img, index) in images" 
            :key="index"
            class="group relative aspect-square rounded-xl overflow-hidden bg-gray-100 border border-gray-200 cursor-pointer shadow-sm hover:shadow-md transition-all"
          >
            <img :src="img.url" class="w-full h-full object-cover transition-transform group-hover:scale-105" loading="lazy" />
            <div class="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors"></div>
            <div class="absolute bottom-0 left-0 w-full p-2 bg-gradient-to-t from-black/60 to-transparent text-white text-xs opacity-0 group-hover:opacity-100 transition-opacity">
              {{ img.date }}
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, watch } from 'vue';
import { Image as ImageIcon, X, Upload } from 'lucide-vue-next';

const props = defineProps({
  show: Boolean
});

const emit = defineEmits(['close']);
const images = ref([]);

const loadImages = async () => {
  if (window.electronAPI) {
    const album = await window.electronAPI.getAlbum();
    images.value = album || [];
  }
};

watch(() => props.show, (newVal) => {
  if (newVal) {
    loadImages();
  }
});

const uploadImage = async () => {
  if (window.electronAPI) {
    const dataUrl = await window.electronAPI.selectImage();
    if (dataUrl) {
      const newImage = {
        url: dataUrl,
        date: new Date().toLocaleString()
      };
      
      const success = await window.electronAPI.saveAlbumImage(newImage);
      if (success) {
        images.value.unshift(newImage);
      } else {
        alert('上传失败');
      }
    }
  }
};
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