# 在线交互前端

**[打开页面](https://706-youth-space.github.io/Post-AI-risk-in-2040/)**

静态HTML、CSS与浏览器原生ES模块，无npm依赖、构建步骤、后台账号或外部脚本。页面从仓库根目录发布，所有站内文件路径均相对根入口，适用于GitHub Pages项目路径。

## 文件与数据

| 文件 | 用途 |
| --- | --- |
| [index.html](../index.html) | 入口、导航、旗舰介绍、合作与赛期 |
| [styles.css](styles.css) | 桌面与窄屏布局、交互状态、低动态偏好 |
| [app.js](app.js) | 数据读取、场景和研究筛选、详情、关注、假设与分享 |
| [event-lab.js](event-lab.js) | 公开事件分支、浏览器记录及Markdown复盘 |
| [world-visual.js](world-visual.js) | 轨道／地方工业概念图，不运行物理模型 |
| [postai-logo.png](postai-logo.png) | 项目提供的后AI研究所标识，保留原图 |
| [scenarios.json](../data/scenarios.json) | 场景索引与关联关系 |
| [assets.json](../data/assets.json) | 研究资产与核验状态 |
| [events.json](../data/events.json) | 公开分支及定性后果 |
| [assumptions.json](../data/assumptions.json) | 假设、待定参数和模型边界 |

完整场景按需读取[scenarios目录](../scenarios)。JSON仍是交互内容的单一数据来源；新增或修改条目后，先运行`python3 tools/validate.py`核对结构和引用。首页静态旗舰摘要、赛期与文案也应随正式方案更新。

## 本地预览

从仓库根目录通过任意静态HTTP服务预览。一个常见方式是：

```bash
python3 -m http.server 8000
```

然后在浏览器打开`http://localhost:8000/`。直接打开`file://`文件不适用于ES模块和JSON读取。受管开发环境应使用该环境提供的预览服务。

## 发布

GitHub仓库的 **Settings → Pages** 采用 **Deploy from a branch**，选择 **main / (root)**。根目录的`.nojekyll`使静态文件直接发布。提交后由GitHub Pages更新网站；仓库About的Website指向上述页面。

没有专用构建工作流或第三方运行时。改动静态文件或JSON后，核查部署成功，再在公开URL验证场景详情和事件练习。

## 交互与存储

- 场景可按类型、关键词及关注状态筛选；关注清单可导出Markdown。
- 场景详情可分享`#scenario/S01`形式的链接，读取完整场景，并跳转相关资产和假设。
- 资产可组合证据状态、关联场景和关键词筛选。
- 事件练习展示公开分支中的原文后果，无概率、分数或隐藏模拟。当前浏览器最多保留最近200条选择及选择时的内容快照。
- 关注与事件记录使用独立的`localStorage`键。存储不可用时，在页面提示临时保留；清空／重置和导出在浏览器完成。页面不上传这些选择。
- 本地导出由Blob生成，不需要网络服务。不提供账号、报名提交、跨设备同步或正式比赛评测。

## 维护检查

```bash
node --check web/app.js
node --check web/event-lab.js
node --check web/world-visual.js
python3 tools/validate.py
```

发布前在浏览器检查：筛选计数与空结果、关注和导出、场景完整文档与关联跳转、事件选择与刷新保留、研究筛选与分页、手机宽度菜单和弹窗。使用Tab与Escape检查键盘路径；系统低动态设置下画布应静止。结构校验不能代替这些界面检查。

## 内容边界

2040是架空设定；十万星与40亿人分别属于情景规模和研究量级。33项公开目录已核验不等于运行复测，7项历史线索与4项本次设计按原始状态呈现。16项假设均未冻结为运行默认值，历史工程预设没有进入模拟。候选资源方向与暂拟赛期不代表已确认品牌承诺或正式公告。
