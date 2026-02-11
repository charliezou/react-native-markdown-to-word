# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [2.0.0] - 2024-02-11

### 🎉 重大更新

#### Added
- ✅ **完整的 Expo 支持** - 使用 `expo-file-system` 和 `expo-sharing` 替代原生模块
- ✅ **无需开发构建** - 可以直接在 Expo Go 中运行
- ✅ **统计信息功能** - 新增 `getStatistics()` 方法获取文档统计
- ✅ **文档验证** - 新增 `validateMarkdown()` 方法验证 Markdown 内容
- ✅ **进度跟踪** - Hook 中新增 `progress` 状态
- ✅ **改进的示例应用** - 更丰富的功能展示和更好的 UI

#### Changed
- 🔄 **依赖更新** - 从 `react-native-fs` 和 `react-native-share` 迁移到 Expo 模块
- 🔄 **API 优化** - 改进了 Hook 的返回值结构
- 🔄 **文档完善** - 大幅扩展了 README 文档，添加了详细的 API 说明

#### Removed
- ❌ 移除了对 `react-native-fs` 的依赖
- ❌ 移除了对 `react-native-share` 的依赖

### 📝 迁移指南

如果你从 1.x 版本升级到 2.0.0，需要进行以下更改：

#### 1. 更新依赖

**旧版本 (1.x):**
```bash
npm install react-native-fs react-native-share
```

**新版本 (2.0.0):**
```bash
npx expo install expo-file-system expo-sharing
```

#### 2. API 保持兼容

好消息！所有的 API 都保持向后兼容，你不需要修改任何代码。

```typescript
// 这些代码在 2.0.0 中仍然可以正常工作
const { convert, isConverting } = useMarkdownToWord();
await convert(markdown, { fileName: 'doc.docx' });
```

#### 3. 新功能（可选）

你可以使用新增的功能：

```typescript
const { getStatistics, validate } = useMarkdownToWord();

// 获取统计信息
const stats = getStatistics(markdown);

// 验证 Markdown
const isValid = validate(markdown);
```

### 🐛 Bug Fixes
- 修复了文件路径处理的问题
- 改进了错误处理机制
- 优化了内存使用

### 🚀 性能优化
- 优化了文件写入性能
- 减少了不必要的重新渲染
- 改进了大文档的处理速度

## [1.0.0] - 2024-01-01

### Added
- 初始版本发布
- 基本的 Markdown 转 Word 功能
- 支持标题、段落、列表、代码块、表格等
- React Hook 和组件支持
- TypeScript 类型定义
