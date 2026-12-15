# 尘白恒约 · DSH 版

DeepSeek Harness 的《尘白禁区》同人窗口伴侣，内置 30 位角色，支持 DeepSeek API 与 Codex 订阅读数。

A Snowbreak fan-made companion for DeepSeek Harness with DeepSeek API balance and Codex subscription quota.

## 安装

鸿蒙手机 DSHM 可在插件安装入口填写 `github:ak471220/dsh-snowbreak-vow`，安装后启用「尘白恒约」。与桌面端共用一个包。手机适配已在 DSH Web 触屏模拟环境验证，鸿蒙真机验证待完成。

手机上轻点人物查看额度，再点一下听悄悄话。长按约半秒打开设置，拖动可调整位置。手机立绘大小单独保存。自动模式在手机上找不到模型选择器时默认显示 DeepSeek，可在设置中手动选择来源。

在 DSH 的「插件」页面选择「添加插件」，粘贴 [GitHub 最新版安装地址](https://github.com/ak471220/dsh-snowbreak-vow/releases/latest/download/dsh-snowbreak-vow.tgz)。也可以从 [发行页](https://github.com/ak471220/dsh-snowbreak-vow/releases/latest) 下载 `.tgz` 后选择本地文件。安装后启用插件。已在 DSH 0.2.2-rc.5 的桌面端和 Web 端验证。

## 使用

- 单击人物打开额度卡，再点一次查看悄悄话。拖动人物可在窗口内挪动，松手时靠近边缘会按立绘可见范围吸附。悄悄话按文字高度贴近人物。
- 额度卡和悄悄话在 15 秒无操作后收起，操作卡片会重新计时。伴侣设置可持续打开。
- 在伴侣设置的「额度来源」中，「自动」按当前会话的模型提供方切换读数，也可以手动选 DeepSeek 或 Codex。
- DeepSeek 使用 DSH 配置的官方 API 凭据查询余额。卡片仅显示余额、今日预估费用及峰谷时段。计费用量自插件启用起记录，由 DeepSeek 官方 API 提供方的用量事件统计。额度卡按北京时间显示高峰或低峰，以及下一时段倒计时。随包内置 2026、2027 年假期表。 [DeepSeek API 计费时段](https://api-docs.deepseek.com/zh-cn/quick_start/pricing/)
- Codex 由 DSH 的 `dsh-codex-subscription` 提供读数，需要先启用该插件并登录 Codex。
- 右键人物打开恒约伴侣设置。可以切换角色、调节大小和镜像、关闭点击声。每个角色可独立选择额度背景和透明 PNG 或 WebP 待机立绘。

角色偏好、自定义背景和自定义立绘保存在当前 DSH 界面的本地存储。DeepSeek 今日 Token 汇总保存在当前 DSH 服务端的数据目录。

## 开发

需要 Node.js 24 或更新版本。执行 `npm run build` 生成 `lib/`，再执行 `npm run verify` 检查安装包清单和图片元数据。推送与 `package.json` 版本一致的 `vX.Y.Z` 标签后，GitHub Actions 会构建并在该版本的发行页上传 `dsh-snowbreak-vow.tgz`。GitHub Release 成功后，publish.yml 会校验同一个安装包并通过 npm Trusted Publishing 发布至 npm，随后核对公开包的完整性。需要补发时，可从默认分支手动运行该工作流，填写已有 Release 标签。

《尘白禁区》同人项目，角色及相关游戏元素归各自权利方所有。

在恒约伴侣设置中选择角色，填写「自定义悄悄话」并保存。每行一句，按顺序显示。清空并保存可恢复这位角色的默认台词。台词保存在本机。

在「恒约伴侣 → 伴侣与背景轮换」可分别开启随机换人和额度背景轮播，间隔为 5 到 86400 秒。默认固定角色并使用她的专属背景。轮播图库支持多选添加及逐张移除，留空会回到角色背景。角色设置期间暂停换人。两种间隔和图库均保存在本机。

在「恒约伴侣 → 伴侣提醒」可分别开关低额度、耗尽后恢复和 DeepSeek 低峰提醒，30 位伴侣各有三句专属提示。DSH 界面打开时按选定来源检查读数，默认低额度线为 Codex 20%、DeepSeek 5 元或 1 美元，阈值可改。低峰提醒按北京时间在高峰转入低峰时触发。编辑设置时到达的提醒会在收起界面后显示。

在「恒约伴侣」选择角色，可单独设置她对你的称呼，留空并保存恢复默认。自定义悄悄话可使用 {称呼}。卡罗琳、陶、米拉、萨菲尔、恒沙默认称呼「分析员」，优格默认称呼「分析员哥哥」，瑟茜和露娜默认称呼「主管」。

额度卡的「今日预估」统计本机 DSH 的 DeepSeek 账号登录和官方 API Key 回复。账号登录会补读本机当天的会话记录，并与实时事件去重；API Key 沿用插件启用以来的本地账本。账号登录用量按 API 单价折算，可能与账户实际扣款不同。根据回复完成时间、模型、缓存与输入输出量，按 2026-12-10 核对的[人民币价格](https://api-docs.deepseek.com/zh-cn/quick_start/pricing/)和[美元价格](https://api-docs.deepseek.com/quick_start/pricing/)估算，以官方账单为准。旧版只记录 Token 总数；缺少明细或单价时显示「待计价」或「部分预估」。

展开 DeepSeek 卡片期间约每 10 秒查询官方余额。两次成功读数之间出现变化时，同币种旁显示带符号的「较上次」净变化，包含同一账户其他应用、充值等影响。切换凭据或重启后重新建立比较基准。
