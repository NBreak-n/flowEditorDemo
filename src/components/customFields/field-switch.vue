<template>
  <a-switch v-bind="comProps" @change="onChange" />
</template>

<script setup>
import { ref, computed, watch } from "vue";

const props = defineProps({
  fieldConfig: {
    type: Object,
    default: () => ({}),
  },
  fieldVal: {
    type: Object,
    default: () => ({}),
  },
});

const emit = defineEmits(["setValue"]);

const checked = ref(props.fieldVal.value || false);

// 监听 fieldVal 的变化
watch(
  () => props.fieldVal.value,
  (newVal) => {
    checked.value = newVal;
  }
);

const comProps = computed(() => ({
  size: "small",
  ...(props.fieldConfig || {}),
  checked: checked.value,
}));

// 处理 Switch 变化
const onChange = (value) => {
  checked.value = value;
  emit("setValue", { value });
};
</script>
