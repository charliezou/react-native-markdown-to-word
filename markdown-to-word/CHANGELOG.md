# 更新日志

所有显著的更改都会记录在此文件中。

格式基于 [Keep a Changelog](https://keepachangelog.com/zh-CN/1.0.0/)，
并且本项目遵循 [语义化版本](https://semver.org/lang/zh-CN/)。

## [未发布]

## [1.0.0] - 2024-XX-XX

### 新增

- ✨ 初始版本发布
- ✅ 完整的Markdown解析支持
  - 标题 (H1-H6)
  - 粗体和斜体
  - 无序列表和有序列表
  - 代码块和行内代码
  - 引用块
  - 表格
  - 分割线
- 🎨 可自定义的文档样式
  - 页面边距
  - 字体大小和颜色
  - 对齐方式
  - 代码块背景色
  - 表格样式
- 🔧 多种使用方式
  - useMarkdownToWord Hook
  - MarkdownToWordButton 组件
  - MarkdownToWordProvider 上下文
  - MarkdownToWord 类直接调用
- 📱 完整的TypeScript类型定义
- 📖 详细的文档和示例项目

### 依赖

- marked ^9.0.0
- react-native-fs ^2.20.0
- react-native-share ^9.0.0

## 规划功能

以下功能将在未来版本中考虑添加：

- [ ] 图片嵌入和Base64图片支持
- [ ] 数学公式支持（LaTeX）
- [ ] 任务列表复选框
- [ ] 脚注支持
- [ ] 目录生成
- [ ] 页眉页脚自定义
- [ ] 自动分页控制
- [ ] 多语言字体支持优化
- [ ] 性能优化（大文档处理）
