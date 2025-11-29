<template>
  <div class="custom-html">{{ nodeName }}</div>
</template>

<script setup>
import { ref, onMounted } from "vue";

const props = defineProps({
  userData: {
    type: Object,
    default: () => ({}),
  },
});

const nodeName = ref("");

// 初始化节点名称
onMounted(() => {
  const { basic } = props.userData || {};
  const { label } = basic || {};
  nodeName.value = label || "html 节点";
});

// 设置形状文本
const setShapeText = (value) => {
  nodeName.value = value;
};

// 处理变化
const onChange = (params) => {
  const { value } = params || {};
  nodeName.value = value;
};

// 如果需要暴露方法给父组件
defineExpose({
  setShapeText,
  onChange,
});
</script>

<style lang="less" scoped>
.custom-html {
  text-align: center;
  vertical-align: middle;
  height: 100%;
  border: 2px solid #3b99f7;
}
</style>
