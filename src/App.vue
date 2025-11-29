<template>
  <div id="app">
    <div class="tool-bar">
      <div class="logo">
        <div class="logo-icon">🧩</div>
        <span class="logo-text">Flow Editor</span>
      </div>
      <div class="controls">
        <button class="control-btn" id="btn-clear" @click="exportImg">
          生成图片
        </button>
        <button class="control-btn" id="btn-clear" @click="clearCanvas">
          清空
        </button>
        <button
          class="control-btn"
          id="btn-config"
          @click="settingVisible = true"
        >
          设置
        </button>
        <button class="control-btn" id="btn-save" @click="saveData">
          保存
        </button>
      </div>
    </div>
    <ProcessEditor
      ref="editor"
      class="process-synergy"
      :processData="processData"
      :tabConfig="tabConfig"
      :customNodes="customNodes"
      :customFields="customFields"
      :staticDataSource="staticDataSource"
    />
    <a-modal
      v-model:open="showEditor"
      :bodyStyle="{ height: '450px', overflow: 'auto' }"
      width="80%"
      title="Json数据"
      :footer="null"
    >
      <pre>{{ jsonData }}</pre>
    </a-modal>
    <DragDrawer
      width="550px"
      minWidth="550px"
      :title="'属性配置'"
      :visible="settingVisible"
      @close="onDrawerClose"
    >
      <template #footer>
        <a-button @click="onDrawerClose" style="margin-right: 0.5rem">{{
          "取消"
        }}</a-button>
        <a-button type="primary" @click="onDrawerOk">{{ "确定" }}</a-button>
      </template>
    </DragDrawer>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from "vue";
import { message } from "ant-design-vue";
import zhCN from "ant-design-vue/es/locale/zh_CN";
import processData from "@/mock/data.json";
import staticDataSource from "@/mock/staticDataSource.json";
import tabConfig from "@/mock/tabConfig.js";

import customNode from "@/components/customNodes/customHtml.vue";
import FieldSwitch from "@/components/customFields/field-switch.vue";

// 响应式数据
const locale = ref(zhCN);
const showEditor = ref(false);
const settingVisible = ref(false);
const jsonData = ref("");
const editor = ref(null);

// 静态数据
const cmOptions = {
  tabSize: 2,
  mode: "javascript",
  theme: "eclipse",
  lineNumbers: true,
  lineWrapping: true,
  lint: {
    esversion: 6,
  },
  gutters: ["CodeMirror-lint-markers"],
  extraKeys: {
    "Ctrl-Enter": () => executeCode(),
    "Cmd-Enter": () => executeCode(),
  },
};

const languageModes = [
  { label: "JavaScript", value: "javascript" },
  { label: "SQL", value: "sql" },
  { label: "Java", value: "text/x-java" },
];

// 计算属性
const customNodes = computed(() => [
  {
    type: "HtmlTask",
    nodeType: "CustomTask",
    text: "自定义任务",
    component: customNode,
    attr: {
      name: "html 节点",
      width: 300,
      resizable: true,
    },
  },
]);

const customFields = computed(() => ({
  SWITCH: {
    component: FieldSwitch,
    props: {},
    events: {},
  },
}));

// 辅助函数
function getPortType(locatorName) {
  let portType = "bottom";
  switch (locatorName) {
    case "draw2d.layout.locator.TopLocator":
      portType = "top";
      break;
    case "draw2d.layout.locator.BottomLocator":
      portType = "bottom";
      break;
    case "draw2d.layout.locator.LeftLocator":
      portType = "left";
      break;
    case "draw2d.layout.locator.RightLocator":
      portType = "right";
      break;
  }
  return portType;
}

// 方法
const exportImg = () => {
  const { exportCroppedImage } = editor.value.useCanvasOperations(
    editor.value?.designer?.canvas,
    editor.value?.designer
  );
  exportCroppedImage({ extension: "jpg" });
};

const clearCanvas = () => {
  const designer = editor.value?.designer;
  if (designer) {
    designer.clear();
    editor.value.setTemplateProperty();
  }
};

const onDrawerClose = () => {
  settingVisible.value = false;
};

const onDrawerOk = () => {
  onDrawerClose();
};

const saveData = () => {
  const canvas = editor.value?.designer?.canvas;
  if (!canvas) return;

  let figures = canvas.getFigures().data || [];
  let lines = canvas.getLines().data || [];
  const res = {
    template: editor.value.templateJson,
    bizFigures: figures
      .filter((o) => o.nodeType)
      .map((figure) => ({
        id: figure.id,
        attr: {
          type: figure.type,
          nodeType: figure.nodeType,
          x: figure.getX(),
          y: figure.getY(),
        },
        userData: figure.getUserData(),
      })),
    noneBizFigures: figures
      .filter((o) => !o.nodeType)
      .map((figure) => ({
        id: figure.id,
        attr: {
          type: figure.type,
          x: figure.getX(),
          y: figure.getY(),
        },
        userData: figure.getUserData(),
      })),
    lines: lines.map((line) => {
      const source = line.sourcePort || {};
      const target = line.targetPort || {};
      return {
        id: line.id,
        attr: {},
        source: {
          id: source.parent.id,
          portType: getPortType(source.locator.NAME),
        },
        target: {
          id: target.parent.id,
          portType: getPortType(target.locator.NAME),
        },
        userData: line.userData,
      };
    }),
  };
  console.log("res", res);
  jsonData.value = res;
  showEditor.value = true;
};

// 注册默认生命周期钩子
const _registerDefaultHooks = () => {
  // 阻止删除特殊节点示例
  editor.value.designer.on(
    "beforeRemoveNode",
    ({ event: { figure } } = {}) => {
      if (figure.protected) {
        message.warning("自定义监听-禁止删除");
        return false; // 阻止删除
      }
    },
    { blockAble: true }
  );

  editor.value.designer.on("afterAddNode", ({ emitter, event }) => {
    if (
      event.figure &&
      ["start", "end"].includes(event.figure.nodeType.toLowerCase())
    )
      event.figure.protected = true;
  });
};

// 生命周期
onMounted(() => {
  // 注册默认生命周期钩子
  _registerDefaultHooks();
});
</script>

<style lang="less">
html,
body,
#app {
  height: 100%;
  width: 100%;
  overflow: hidden;
}
#app {
  font-family: Avenir, Helvetica, Arial, sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  background: linear-gradient(140deg, #1a2a6c, #b21f1f, #1a2a6c);
}
.tool-bar {
  height: 3rem;
  padding: 0.5rem 1.25rem;
  display: flex;
  justify-content: space-between;
  align-items: center;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);
  z-index: 100;
  background: rgba(0, 0, 0, 0.25);

  .logo {
    display: flex;
    align-items: center;
    gap: 0.75rem;
  }

  .logo-text {
    font-size: 1.25rem;
    font-weight: 600;
    background: linear-gradient(90deg, #3498db, #2ecc71);
    -webkit-background-clip: text;
    background-clip: text;
    -webkit-text-fill-color: transparent;
  }

  .logo-icon {
    font-size: 22px;
    color: #4facfe;
  }

  .controls {
    display: flex;
    gap: 1rem;
    .control-btn {
      background: rgba(255, 255, 255, 0.2);
      border: 1px solid rgba(255, 255, 255, 0.2);
      color: white;
      padding: 0.25rem 0.75rem;
      border-radius: 0.25rem;
      cursor: pointer;
      font-size: 0.875rem;
      transition: all 0.3s ease;
      display: flex;
      align-items: center;
    }

    .control-btn:hover {
      background: rgba(255, 255, 255, 0.3);
      transform: translateY(-2px);
    }
  }
}
.process-synergy {
  height: calc(100% - 3rem) !important;
  background: #fff;
}
</style>
