import { createApp } from "vue";
import App from "./App.vue";
const app = createApp(App);

import Antd from "ant-design-vue";
import "ant-design-vue/dist/reset.css";
import ProcessEditor from "process-vue3";
import "process-vue3/lib/assets/main.css";

app.use(Antd);
app.use(ProcessEditor);

app.mount("#app");
