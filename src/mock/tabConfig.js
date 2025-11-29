export default {
  template: {
    addTemplate: [
      {
        t_name: "basic", // 固定
        localeKey: "process.template",
        label: "常规",
        groups: [
          {
            fieldList: [
              {
                f_name: "processName", // 固定
                comProps: {
                  required: true,
                  maxLength: 64,
                  defaultValue: "流程",
                },
                label: "名称",
                isSys: true,
                type: "INPUT",
              },
            ],
            g_name: "workflow_basic",
            label: "常规",
          },
        ],
      },
    ],
    editTemplate: [
      {
        t_name: "basic", // 固定
        label: "常规",
        groups: [
          {
            fieldList: [
              {
                f_name: "processName", // 固定
                comProps: {
                  required: true,
                  maxLength: 64,
                  defaultValue: "流程",
                },
                label: "名称",
                isSys: true,
                type: "INPUT",
              },
              {
                f_name: "candidateStarterUsers",
                label: "流程启动人",
                isSys: true,
                type: "PERSON",
              },
              // {
              //   f_name: "candidateStarterGroups",
              //   label: "流程启动角色",
              //   isSys: true,
              //   type: "PERSON",
              // },
              {
                f_name: "documentation",
                comProps: { maxLength: 1024 },
                label: "描述",
                isSys: true,
                type: "TEXTAREA",
              },
            ],
            g_name: "template_basic",
            label: "常规",
          },
        ],
      },
      {
        t_name: "globalListener",
        label: "全局监听",
        groups: [
          {
            g_name: "list",
            renderGroup: "cardList",
            addInitValue: {
              activityType: "DOWNWARD_FLOW",
            },
            isSys: true,
            type: "EXECUTE",
            composite: true, // 组合组件
            label: "",
          },
        ],
      },
    ],
  },
  node: {
    Start: [
      {
        t_name: "basic",
        label: "常规",
        groups: [
          {
            fieldList: [
              {
                f_name: "nodeName",
                comProps: {
                  multiline: true,
                  required: true,
                  maxLength: 64,
                  defaultValue: "开始",
                },
                label: "名称",
                isSys: true,
                type: "INPUT",
              },
              {
                f_name: "documentation",
                comProps: { maxLength: 1024 },
                label: "描述",
                isSys: true,
                type: "TEXTAREA",
              },
            ],
            g_name: "MENU_BASIC",
            label: "常规",
          },
        ],
      },
      {
        t_name: "extension",
        label: "扩展属性",
        groups: [
          {
            fieldList: [
              {
                groupId: "11ec484951a9aeca9931bb014d9869a2",
                label: "撤回",
                f_name: "revoke",
                type: "BOOLEAN",
                comProps: { defaultValue: true },
                renderType: "block",
              },
              {
                isSys: false,
                groupId: "11ec484951a9aeca9931bb014d9869a2",
                label: "加签",
                f_name: "addsign",
                type: "BOOLEAN",
                comProps: { defaultValue: true },
                renderType: "block",
              },
            ],
            g_name: "approvalAuthority",
            label: "审批权限",
            renderGroup: "collapse",
          },
        ],
      },
    ],
    End: [
      {
        t_name: "basic",
        label: "常规",
        groups: [
          {
            fieldList: [
              {
                f_name: "nodeName",
                comProps: {
                  multiline: true,
                  required: true,
                  maxLength: 64,
                  defaultValue: "结束",
                },
                label: "名称",
                isSys: true,
                type: "INPUT",
              },
              {
                f_name: "documentation",
                comProps: { maxLength: 1024 },
                label: "描述",
                isSys: true,
                type: "TEXTAREA",
              },
            ],
            g_name: "MENU_BASIC",
            label: "常规",
          },
        ],
      },
    ],
    UserTask: [
      {
        t_name: "basic",
        label: "常规",
        groups: [
          {
            fieldList: [
              {
                f_name: "nodeName",
                // comProps: { required: true, multiline: false },
                comProps: {
                  multiline: true,
                  required: true,
                  maxLength: 64,
                  defaultValue: "用户任务",
                },
                label: "名称",
                isSys: true,
                type: "INPUT",
              },
              {
                f_name: "asynchronous",
                label: "异步",
                isSys: true,
                type: "BOOLEAN",
              },
              {
                f_name: "skipExpression",
                label: "跳过表达式",
                isSys: true,
                type: "RULE_CONDITION",
              },
              {
                f_name: "documentation",
                comProps: { maxLength: 1024 },
                label: "描述",
                isSys: true,
                type: "TEXTAREA",
              },
            ],
            g_name: "MENU_BASIC",
            label: "常规",
          },
        ],
      },
      {
        t_name: "executors",
        label: "用户任务",
        groups: [
          {
            fieldList: [
              {
                f_name: "executorRule",
                comProps: { required: true },
                label: "执行人",
                placeholderLocaleKey: "process.executors",
                isSys: true,
                type: "PERSON",
              },
              {
                f_name: "executorType",
                comProps: { defaultValue: "PREEMPTIVE" },
                label: "执行类型",
                layout: "horizontal",
                options: [
                  {
                    value: "PREEMPTIVE",
                    label: "或签",
                    title: "其中一名审批人通过即可",
                    localeKey: "process.preemptive",
                  },
                  {
                    value: "COUNTERSIGN",
                    label: "会签",
                    title: "需要所有审批人都通过",
                    localeKey: "process.countersign",
                  },
                ],
                isSys: true,
                composite: true, // 组合组件
                type: "EXECUTOR_TYPE", // 复合组件
              },
              {
                f_name: "dueDate",
                label: "到期时间",
                isSys: true,
                type: "DATE",
              },
              {
                f_name: "conditionRule",
                tabDataCode: "executors",
                label: "表达式",
                isSys: true,
                type: "RULE_CONDITION",
              },
            ],
            g_name: "list",
            labelHidden: true,
            renderGroup: "cardList",
            isSys: true,
            label: "执行人",
          },
        ],
      },
      {
        t_name: "extension",
        label: "扩展属性",
        groups: [
          {
            fieldList: [
              {
                isSys: false,
                groupId: "6f8ceb08a35a4be08c82d796aef4c74c",
                label: "功能项",
                f_name: "actionType",
                type: "CHECKBOX",
                renderType: "block",
                comProps: {
                  defaultValue: ["approve", "turn_do", "addsign", "reject"],
                },
                layout: "horizontal",
                options: [
                  { label: "审批", value: "approve" },
                  { label: "签收", value: "claim" },
                  { label: "转办", value: "turn_do" },
                  { label: "暂存", value: "hold_task" },
                  { label: "加签", value: "addsign" },
                  { label: "驳回", value: "reject" },
                  { label: "撤回", value: "revoke" },
                  { label: "转阅", value: "turn_read" },
                  { label: "委派", value: "delegate" },
                ],
              },
              // {
              //   isSys: false,
              //   groupId: "6f8ceb08a35a4be08c82d796aef4c74c",
              //   label: "审批",
              //   f_name: "approve",
              //   type: "BOOLEAN",
              //   renderType: "block",
              // },
              // {
              //   isSys: false,
              //   groupId: "6f8ceb08a35a4be08c82d796aef4c74c",
              //   label: "签收",
              //   f_name: "claim",
              //   type: "BOOLEAN",
              //   comProps: {
              //     defaultValue: false,
              //   },
              //   renderType: "block",
              // },
              // {
              //   isSys: false,
              //   groupId: "6f8ceb08a35a4be08c82d796aef4c74c",
              //   label: "转办",
              //   f_name: "turn_do",
              //   type: "BOOLEAN",
              //   comProps: {
              //     defaultValue: false,
              //   },
              //   renderType: "block",
              // },
              // {
              //   isSys: false,
              //   groupId: "6f8ceb08a35a4be08c82d796aef4c74c",
              //   label: "暂存",
              //   f_name: "hold_task",
              //   type: "BOOLEAN",
              //   comProps: {
              //     defaultValue: true,
              //   },
              //   renderType: "block",
              // },
              // {
              //   isSys: false,
              //   groupId: "6f8ceb08a35a4be08c82d796aef4c74c",
              //   label: "加签",
              //   f_name: "addsign",
              //   type: "BOOLEAN",
              //   comProps: {
              //     defaultValue: true,
              //   },
              //   renderType: "block",
              // },
              // {
              //   isSys: false,
              //   groupId: "6f8ceb08a35a4be08c82d796aef4c74c",
              //   label: "驳回",
              //   f_name: "reject",
              //   type: "BOOLEAN",
              //   renderType: "block",
              // },
              // {
              //   isSys: false,
              //   groupId: "6f8ceb08a35a4be08c82d796aef4c74c",
              //   label: "撤回",
              //   f_name: "revoke",
              //   type: "BOOLEAN",
              //   renderType: "block",
              // },
              // {
              //   isSys: false,
              //   groupId: "6f8ceb08a35a4be08c82d796aef4c74c",
              //   label: "转阅",
              //   f_name: "turn_read",
              //   type: "BOOLEAN",
              //   renderType: "block",
              //   comProps: "",
              // },
              // {
              //   isSys: false,
              //   groupId: "6f8ceb08a35a4be08c82d796aef4c74c",
              //   label: "委派",
              //   f_name: "delegate",
              //   type: "BOOLEAN",
              //   renderType: "block",
              //   comProps: "",
              // },
              {
                isSys: false,
                groupId: "6f8ceb08a35a4be08c82d796aef4c74c",
                label: "再提交方式",
                f_name: "returnType",
                type: "CHECKBOX",
                renderType: "block",
                layout: "horizontal",
                comProps: {
                  defaultValue: ["BACK_DIRECTLY"],
                },
                options: [
                  { label: "直送至我", value: "BACK_DIRECTLY" },
                  { label: "逐级审批", value: "BACK_STEPBYSTEP" },
                ],
              },
              {
                isSys: false,
                groupId: "6f8ceb08a35a4be08c82d796aef4c74c",
                label: "允许退回至",
                f_name: "allowReturnTo",
                type: "SELECT",
                renderType: "block",
                comProps: {
                  defaultValue: "ALL_BEFORE_NODE",
                },
                options:
                  "[{'disabled':false,'title':'前所有环节','key':'ALL_BEFORE_NODE'},{'disabled':false,'title':'前一环节','key':'BEFORE_NODE'},{'disabled':false,'title':'开始','key':'START_NODE'}]",
              },
            ],
            g_name: "approvalAuthority",
            label: "审批权限",
            renderGroup: "collapse",
          },
        ],
      },
      {
        t_name: "taskListener",
        label: "任务监听器",
        groups: [
          {
            g_name: "list",
            renderGroup: "cardList",
            addInitValue: {
              activityType: "DOWNWARD_FLOW",
            },
            isSys: true,
            type: "EXECUTE",
            composite: true, // 组合组件
            label: "",
          },
        ],
      },
      {
        t_name: "messageVO",
        label: "消息通知",
        groups: [
          {
            fieldList: [
              {
                f_name: "executionTime",
                tabDataCode: "messageVO",
                comProps: { required: true, defaultValue: "ARRIVE_NODE" },
                label: "发送时机",
                dataSourceFrom: "msgNotifyExecutionTime",
                isSys: true,
                type: "SELECT",
              },
              {
                f_name: "sender",
                comProps: { required: true },
                label: "通知人",
                isSys: true,
                type: "PERSON",
              },
              {
                f_name: "conditionRule",
                tabDataCode: "messageVO",
                label: "消息发送条件",
                isSys: true,
                type: "RULE_CONDITION",
              },
            ],
            g_name: "messages",
            defaultValue: [],
            labelHidden: true,
            renderGroup: "cardList",
            isSys: true,
            label: "消息通知",
          },
        ],
      },
    ],
    ExclusiveGateway: [
      {
        t_name: "basic",
        label: "常规",
        groups: [
          {
            fieldList: [
              {
                f_name: "nodeName",
                // comProps: { required: true, multiline: false },
                comProps: {
                  multiline: true,
                  required: true,
                  maxLength: 64,
                  defaultValue: "互斥网关",
                },
                label: "名称",
                isSys: true,
                type: "INPUT",
              },
              {
                f_name: "documentation",
                comProps: { maxLength: 1024 },
                label: "描述",
                isSys: true,
                type: "TEXTAREA",
              },
            ],
            g_name: "branchData",
            labelHidden: true,
            isSys: true,
            composite: true, // 组合组件
            type: "CONDITION_BRANCH",
            label: "",
          },
        ],
      },
    ],
    DataConversionTask: [
      {
        t_name: "basic",
        label: "常规",
        groups: [
          {
            fieldList: [
              {
                f_name: "nodeName",
                // comProps: { required: true, multiline: false },
                comProps: {
                  multiline: true,
                  required: true,
                  maxLength: 64,
                  defaultValue: "数据转换",
                },
                label: "名称",
                isSys: true,
                type: "INPUT",
              },
              {
                f_name: "documentation",
                comProps: { maxLength: 1024 },
                label: "描述",
                isSys: true,
                type: "TEXTAREA",
              },
            ],
            g_name: "MENU_BASIC",
            label: "常规",
          },
          {
            comProps: { required: true },
            g_name: "convertRuleIds",
            fixedPos: ["convertData", "data", "convertRuleIds"], // 固定位置
            defaultValue: {},
            labelHidden: false,
            labelStyle: { "padding-left": 0 },
            renderType: "block",
            isSys: true,
            label: "转换规则",
          },
        ],
      },
    ],
    ServiceTask: [
      {
        t_name: "basic",
        label: "常规",
        groups: [
          {
            fieldList: [
              {
                f_name: "nodeName",
                // comProps: { required: true, multiline: false },
                comProps: {
                  multiline: true,
                  required: true,
                  maxLength: 64,
                  defaultValue: "服务任务",
                },
                label: "名称",
                isSys: true,
                type: "INPUT",
              },
              {
                f_name: "documentation",
                comProps: { maxLength: 1024 },
                label: "描述",
                isSys: true,
                type: "TEXTAREA",
              },
            ],
            g_name: "MENU_BASIC",
            icon: "",
            label: "常规",
            type: "TAB_MENU",
          },
          {
            g_name: "nodeActivities",
            labelHidden: true,
            isSys: true,
            composite: true, // 组合组件
            label: "执行活动",
          },
        ],
      },
      {
        t_name: "ccToUsers",
        label: "抄送人",
        groups: [
          {
            fieldList: [
              {
                label: "抄送人",
                f_name: "ccToUsers",
                defaultValue: {},
                renderGroup: "cardList",
                isSys: true,
                type: "PERSON",
              },
              {
                f_name: "conditionRule",
                tabDataCode: "ccToUsers",
                label: "抄送条件",
                isSys: true,
                type: "RULE_CONDITION",
              },
            ],
            g_name: "ccToUsers",
            renderGroup: "cardList",
            isSys: true,
            label: "抄送人",
          },
        ],
      },
      {
        t_name: "executionListener",
        label: "执行监听器",
        groups: [
          {
            g_name: "list",
            renderGroup: "cardList",
            addInitValue: {
              activityType: "DOWNWARD_FLOW",
            },
            isSys: true,
            type: "EXECUTE",
            composite: true, // 组合组件
            label: "",
          },
        ],
      },
    ],
    CustomTask: [
      {
        t_name: "basic",
        label: "常规",
        groups: [
          {
            fieldList: [
              {
                f_name: "nodeName",
                comProps: {
                  multiline: true,
                  required: true,
                  maxLength: 64,
                  defaultValue: "html 节点",
                },
                label: "名称",
                isSys: true,
                type: "INPUT",
              },
              {
                f_name: "documentation",
                comProps: { maxLength: 1024 },
                label: "描述",
                isSys: true,
                type: "TEXTAREA",
              },
            ],
            g_name: "MENU_BASIC",
            icon: "",
            label: "常规",
            type: "TAB_MENU",
          },
          {
            g_name: "nodeActivities",
            labelHidden: true,
            isSys: true,
            composite: true, // 组合组件
            label: "执行活动",
          },
        ],
      },
      {
        t_name: "executionListener",
        label: "执行监听器",
        groups: [
          {
            g_name: "list",
            renderGroup: "cardList",
            addInitValue: {
              activityType: "DOWNWARD_FLOW",
            },
            isSys: true,
            type: "EXECUTE",
            composite: true, // 组合组件
            label: "",
          },
        ],
      },
    ],
  },
  line: {
    ExclusiveGateway: [
      {
        t_name: "branchData",
        label: "条件设置",
        groups: [
          {
            g_name: "branchData",
            label: "",
            type: "CONDITION_BRANCH",
            isSys: true,
            composite: true, // 组合组件
          },
        ],
      },
    ],
  },
};
