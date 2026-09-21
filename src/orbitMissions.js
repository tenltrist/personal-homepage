// Prewritten workflow explanations, not live agents, execution logs or a quiz.
// Evidence: design/2026-09-observatory/content-audit.md and site/CONTENT.md.
// Roles describe responsibilities, not autonomous agents. Both choices are valid
// navigation paths; preferred records the case's product decision, not a score.
// Titles/questions/button labels stay short; other Chinese copy uses 30–65 characters.
export const missions = [
  {
    id: 'tracker',
    number: '01',
    anchor: '#case-tracker',
    accent: '#74B8D4',
    title: { zh: 'AI Hot Tracker', en: 'AI Hot Tracker' },
    question: {
      zh: '信息太多，先信什么？',
      en: 'Too much information. What to trust?',
    },
    intro: {
      zh: '面对来源分散、重复且可能失效的市场信息，你会先整理来源，还是直接读摘要？',
      en: 'With scattered, duplicate or unavailable market sources, would you organize the sources first or go straight to summaries?',
    },
    signal: {
      zh: '官网、新闻与活动的口径并不一致；把内容抓在一起，仍可能留下重复信息和失效来源。',
      en: 'Websites, news and events use different structures. Aggregation alone can leave duplicate information and failed sources.',
    },
    roles: [
      {
        title: { zh: '来源检查', en: 'Source checks' },
        detail: {
          zh: '检查来源能否正常返回信息，并保留原文入口；来源可用不代表内容本身可信。',
          en: 'Check whether sources return information and retain links to originals. Availability alone does not establish credibility.',
        },
      },
      {
        title: { zh: '规则整理', en: 'Rule-based organization' },
        detail: {
          zh: '按规则去重并区分公司与行业信号，让同一条信息的处理依据能够被追查。',
          en: 'Deduplicate with rules and separate company from industry signals so processing decisions can be traced.',
        },
      },
      {
        title: { zh: '人工判断', en: 'Human judgment' },
        detail: {
          zh: '回到原文复核相关性，再决定是否跟进；公开信息与私有业务判断保持分开。',
          en: 'Review relevance against the original before deciding whether to follow up. Keep public information separate from private business judgments.',
        },
      },
    ],
    choices: [
      {
        id: 'source-first',
        label: { zh: '先治理来源', en: 'Govern sources first' },
        response: {
          zh: '先检查来源再去重分类，便于追查信息依据；代价是需要持续维护，摘要和业务取舍仍要人工投入。',
          en: 'Source checks and rule-based organization make evidence easier to trace, but require ongoing maintenance. Summary preparation and business decisions still need human effort.',
        },
        preferred: true,
      },
      {
        id: 'summary-first',
        label: { zh: '先直接看摘要', en: 'Read summaries first' },
        response: {
          zh: '直接读摘要便于快速浏览，适合来源已核对的材料；若跳过来源检查，重复或失实内容也可能被压缩保留。',
          en: 'Summaries support a quick overview when sources are already checked. Skipping those checks can carry duplicates or inaccuracies into the condensed version.',
        },
        preferred: false,
      },
    ],
    output: {
      zh: '既有作品包括仪表盘、时间线与日报；规则处理搭配人工导入摘要，帮助人筛选下一步线索。',
      en: 'Existing artifacts include a dashboard, timelines and briefs. Rules and manually imported summaries support human selection of next-step signals.',
    },
    boundary: {
      zh: '这是预写流程说明，不运行 Agent；历史快照不代表当前线上数据，也不展示私有业务判断。',
      en: 'This is a prewritten walkthrough, not a running agent. Historical snapshots are not current live data; private business judgments are not shown.',
    },
    evidenceImage: './assets/ai-hot-tracker-dashboard.png',
    evidenceCaption: {
      zh: '2026-08-25 的真实界面存档；不是当前在线画面，也不证明后续本地快照已经发布。',
      en: 'Actual interface archive dated August 25, 2026. It is not the current live view or proof that later local snapshots were published.',
    },
  },
  {
    id: 'translator',
    number: '02',
    anchor: '#case-translator',
    accent: '#B6A0DE',
    title: { zh: '医学翻译系统', en: 'Medical Translator' },
    question: {
      zh: '译得流畅，就能交付？',
      en: 'Fluent. But ready to deliver?',
    },
    intro: {
      zh: '规则出现 PASS 后，你会先查看规则结果，还是继续复核保存后的双语文档再谈交付？',
      en: 'After a rule-check PASS, would you focus on that result first or review the saved bilingual document before considering delivery?',
    },
    signal: {
      zh: '医学译文即使读起来流畅，也可能遗漏术语语义或表格内容；保存后的版式还可能与编辑过程不同。',
      en: 'Fluent medical translations may still miss terminology meaning or table content. The saved layout may also differ from the editing view.',
    },
    roles: [
      {
        title: { zh: '版本与依据', en: 'Version and evidence' },
        detail: {
          zh: '用 SHA-256 绑定源文件版本，区分批准术语与参考候选，避免旧载荷误配新文件。',
          en: 'Bind the source version with SHA-256 and distinguish approved terms from reference candidates to avoid matching stale payloads to new files.',
        },
      },
      {
        title: { zh: '规则与语义', en: 'Rules and semantics' },
        detail: {
          zh: '先检查数字、单位和编号，再核对实际语义复核记录；缺少复核的新译文仍应保留 REVIEW。',
          en: 'Check numbers, units and identifiers, then verify an actual semantic review record. New translations without review remain in REVIEW.',
        },
      },
      {
        title: { zh: '保存后验收', en: 'Saved-file review' },
        detail: {
          zh: '对保存后的文档检查英文、图片、表格和版式；复杂对象保留并标记确认，记忆默认只读。',
          en: 'Check source English, images, tables and layout in the saved document. Preserve and flag complex objects; memory stays read-only by default.',
        },
      },
    ],
    choices: [
      {
        id: 'rule-pass',
        label: { zh: '先查看规则 PASS', en: 'Inspect the rule PASS first' },
        response: {
          zh: '先看规则 PASS，便于确认数字、单位等已检查项目的状态；它只代表这一层通过，不能代替语义与保存后复核。',
          en: 'Inspecting a rule PASS clarifies the status of checked items such as numbers and units. It remains a stage-level result, not a substitute for semantic and saved-file review.',
        },
        preferred: false,
      },
      {
        id: 'saved-review',
        label: { zh: '继续保存后复核', en: 'Review the saved document' },
        response: {
          zh: '继续核对语义记录与保存后的内容、版式，更贴近实际交付对象；代价是增加检查步骤，发现疑点时仍需返工。',
          en: 'Reviewing semantic records and saved content and layout addresses the actual deliverable, but adds checks and may require rework when issues remain.',
        },
        preferred: true,
      },
    ],
    output: {
      zh: '交付目标是经过验收的双语 DOCX，而不是一段看似流畅的译文；本页只说明流程，没有可下载的已验收样例。',
      en: 'The delivery target is a checked bilingual DOCX, not merely fluent text. This walkthrough explains the process; it provides no verified sample for download.',
    },
    boundary: {
      zh: '这是预写流程说明，不执行翻译；规则 PASS 不等于语义正确，也不代表保存后的文档已经验收。',
      en: 'This is a prewritten walkthrough, not translation execution. A rule PASS proves neither semantic correctness nor acceptance of the saved document.',
    },
    evidenceImage: null,
    evidenceCaption: {
      zh: '这里展示的是公开流程说明，不是真实应用截图；未提供脱敏交付样例，也不展示私有原文或语料。',
      en: 'Public workflow documentation, not an application screenshot. No redacted deliverable sample is supplied; private source documents and corpora are not shown.',
    },
  },
  {
    id: 'enablement',
    number: '03',
    anchor: '#case-enablement',
    accent: '#D9B16F',
    title: { zh: '团队 AI 使用路径', en: 'Team AI Adoption' },
    question: {
      zh: '工具到手，怎样开始？',
      en: 'Tools installed. Where to begin?',
    },
    intro: {
      zh: '面对刚接触 AI 的同事，你会先提供工具清单供他探索，还是从一个具体任务带他开始？',
      en: 'For a colleague new to AI, would you offer a tool list to explore or start with one concrete task?',
    },
    signal: {
      zh: '新手的第一道障碍未必是 Prompt，也可能是环境配置、权限限制，或不知道哪项工作适合先尝试。',
      en: 'The first barrier may be setup, permissions or choosing a suitable first task—not prompting.',
    },
    roles: [
      {
        title: { zh: '任务拆解', en: 'Task framing' },
        detail: {
          zh: '先选一个边界清楚的具体任务，说明输入与交付要求；这里是教学路径，不是同事已独立完成的记录。',
          en: 'Choose a bounded task and clarify inputs and delivery requirements. This is a teaching path, not a record of independent completion.',
        },
      },
      {
        title: { zh: '上手路径', en: 'Getting started' },
        detail: {
          zh: '把环境配置与工具使用拆成可照做的步骤，并说明权限边界；历史培训截图不作为当前版本配置指南。',
          en: 'Break setup and tool use into followable steps with permission boundaries. Archived training screenshots are not current-version configuration guidance.',
        },
      },
      {
        title: { zh: '后续验证', en: 'Follow-up validation' },
        detail: {
          zh: '保留人的最终责任，再观察同事能否独立完成任务、卡在哪里；这项效果验证仍属于下一步工作。',
          en: 'Keep final accountability with people, then observe independent task completion and sticking points. This validation remains future work.',
        },
      },
    ],
    choices: [
      {
        id: 'tool-list',
        label: { zh: '先给工具清单', en: 'Offer a tool list' },
        response: {
          zh: '工具清单便于了解选择，适合已有任务和配置经验的人；但对初学者，选工具与决定如何开始仍要自己承担。',
          en: 'A tool list helps people with a task and setup experience explore options. Beginners still have to choose a tool and work out how to start.',
        },
        preferred: false,
      },
      {
        id: 'task-first',
        label: { zh: '从具体任务开始', en: 'Start with a concrete task' },
        response: {
          zh: '从一个具体任务开始，更容易把步骤和交付要求讲清楚；代价是覆盖面较窄，其他场景与环境仍需补充。',
          en: 'One concrete task makes steps and delivery requirements easier to explain, but narrows coverage. Other scenarios and setups need additional guidance.',
        },
        preferred: true,
      },
    ],
    output: {
      zh: '已完成两次内部分享，形成 22 页实战材料和 14 页配置指南；这说明有交付物，不等于团队已经形成稳定使用。',
      en: 'Completed outputs: two internal sessions, a 22-page practice deck and a 14-page setup guide. These are deliverables, not proof of sustained team use.',
    },
    boundary: {
      zh: '这是预写流程说明，不运行 Agent 或培训任务；分享次数与材料页数不能证明采用率、效率提升或组织推广成功。',
      en: 'This is a prewritten walkthrough, not an agent or training run. Session and page counts do not establish adoption, productivity gains or rollout success.',
    },
    evidenceImage: './assets/codex-team-training-cover.png',
    evidenceCaption: {
      zh: '真实培训材料封面，对应既有的 22 页入门实战材料；页数来自历史登记，并非本次交互生成或重新统计。',
      en: 'Actual training cover for the existing 22-page practice deck. The count comes from historical records, not generation or recounting in this interaction.',
    },
  },
]

/** Return the matching configuration; missing or unknown IDs fall back to tracker. */
export function getMission(id) {
  return missions.find((mission) => mission.id === id) ?? missions[0]
}

/**
 * Pure navigation: 0 signal → 1 roles → 2 decision → 3 artifact.
 * next cannot leave decision; only choose can enter artifact from decision.
 * Both choices advance equally: preferred is never a pass/fail condition.
 * The caller resolves a choice ID against getMission(id).choices, retains the
 * selection, and dispatches 'choose'. This function stores no choice or result.
 * Invalid current values return 0; unknown actions leave valid steps unchanged.
 *
 * @param {number} current Integer step in [0, 3].
 * @param {'next' | 'back' | 'reset' | 'choose'} action Navigation action.
 * @returns {number} The next step, always an integer in [0, 3].
 */
export function advanceStep(current, action) {
  if (!Number.isInteger(current) || current < 0 || current > 3) return 0

  switch (action) {
    case 'reset':
      return 0
    case 'back':
      return Math.max(0, current - 1)
    case 'next':
      return current < 2 ? current + 1 : current
    case 'choose':
      return current === 2 ? 3 : current
    default:
      return current
  }
}
