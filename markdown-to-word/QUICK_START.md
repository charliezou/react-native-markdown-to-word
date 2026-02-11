# 快速开始指南

## 🚀 5分钟上手 React Native Markdown to Word

### 1. 安装

```bash
# 安装主库
npm install react-native-markdown-to-word

# 安装 Expo 依赖
npx expo install expo-file-system expo-sharing
```

### 2. 基础使用

```typescript
import React, { useState } from 'react';
import { View, Button } from 'react-native';
import { useMarkdownToWord } from 'react-native-markdown-to-word';

export default function App() {
  const { convert, isConverting } = useMarkdownToWord();
  
  const markdown = `
# 我的文档

这是一个**简单**的示例。

- 列表项 1
- 列表项 2
  `;

  const handleExport = async () => {
    const result = await convert(markdown, {
      documentTitle: '我的第一个文档',
      fileName: 'my-first-doc.docx',
      autoShare: true, // 自动打开分享对话框
    });

    if (result.success) {
      console.log('导出成功！', result.filePath);
    } else {
      console.error('导出失败：', result.error);
    }
  };

  return (
    <View style={{ flex: 1, justifyContent: 'center', padding: 20 }}>
      <Button 
        title={isConverting ? '转换中...' : '导出为Word'}
        onPress={handleExport}
        disabled={isConverting}
      />
    </View>
  );
}
```

### 3. 使用按钮组件（更简单）

```typescript
import React from 'react';
import { View } from 'react-native';
import { MarkdownToWordButton } from 'react-native-markdown-to-word';

export default function App() {
  const markdown = '# Hello World\n\n这是我的文档。';

  return (
    <View style={{ flex: 1, justifyContent: 'center', padding: 20 }}>
      <MarkdownToWordButton
        markdown={markdown}
        title="导出为Word"
        options={{
          documentTitle: '我的文档',
          fileName: 'document.docx',
          autoShare: true,
        }}
        onSuccess={(path) => console.log('成功:', path)}
        onError={(error) => console.error('失败:', error)}
      />
    </View>
  );
}
```

### 4. 高级功能

#### 获取文档统计

```typescript
const { getStatistics } = useMarkdownToWord();

const stats = getStatistics(markdown);
console.log(`
  单词数: ${stats.wordCount}
  字符数: ${stats.charCount}
  标题数: ${stats.headingCount}
  表格数: ${stats.tableCount}
`);
```

#### 自定义样式

```typescript
await convert(markdown, {
  styles: {
    defaultFontSize: 24, // 12pt
    headings: {
      h1: {
        fontSize: 48, // 24pt
        bold: true,
        color: '#000000',
      },
    },
  },
});
```

### 5. 运行示例应用

```bash
# 克隆或下载项目
cd example

# 安装依赖
npm install

# 启动
npx expo start
```

## 📱 支持的平台

- ✅ iOS (模拟器和真机)
- ✅ Android (模拟器和真机)
- ✅ Expo Go
- ✅ Expo 开发构建

## 🎯 支持的 Markdown 语法

| 语法 | 示例 |
|------|------|
| 标题 | `# H1` `## H2` ... `###### H6` |
| 粗体 | `**粗体**` |
| 斜体 | `*斜体*` |
| 删除线 | `~~删除~~` |
| 列表 | `- 项目` 或 `1. 项目` |
| 代码 | `` `code` `` 或 ` ```code block``` ` |
| 引用 | `> 引用文本` |
| 表格 | `\| 列1 \| 列2 \|` |
| 分割线 | `---` |

## 💡 常见用例

### 用例 1: 笔记应用

```typescript
// 用户编辑 Markdown 笔记，导出为 Word
const { convert } = useMarkdownToWord();

const exportNote = async (noteContent: string, noteTitle: string) => {
  await convert(noteContent, {
    documentTitle: noteTitle,
    fileName: `${noteTitle}.docx`,
    autoShare: true,
  });
};
```

### 用例 2: 报告生成

```typescript
// 生成业务报告
const generateReport = async (data: any) => {
  const markdown = `
# 月度报告

## 销售数据
- 总销售额: ${data.totalSales}
- 订单数: ${data.orderCount}

## 趋势分析
${data.analysis}
  `;

  await convert(markdown, {
    documentTitle: '月度报告',
    fileName: `report-${new Date().toISOString()}.docx`,
  });
};
```

### 用例 3: 文档编辑器

```typescript
// 完整的 Markdown 编辑器
function MarkdownEditor() {
  const [markdown, setMarkdown] = useState('');
  const { convert, isConverting, getStatistics } = useMarkdownToWord();

  const stats = getStatistics(markdown);

  return (
    <View>
      <TextInput
        multiline
        value={markdown}
        onChangeText={setMarkdown}
        placeholder="输入 Markdown..."
      />
      <Text>字数: {stats.wordCount}</Text>
      <Button
        title="导出"
        onPress={() => convert(markdown, { autoShare: true })}
        disabled={isConverting}
      />
    </View>
  );
}
```

## 🔧 故障排除

### 问题: 无法导入模块

**解决方案:**
```bash
# 确保安装了所有依赖
npx expo install expo-file-system expo-sharing
```

### 问题: 文件保存失败

**解决方案:**
- 检查文件名是否有效
- 确保有足够的存储空间
- 使用 `autoShare: true` 让用户选择保存位置

### 问题: 在 Expo Go 中无法运行

**解决方案:**
- 确保使用的是最新版本的 Expo Go
- 检查 Expo SDK 版本兼容性（推荐 SDK 52+）

## 📚 更多资源

- [完整 API 文档](./README.md)
- [示例应用](./example/)
- [版本变更](./CHANGELOG.md)
- [重构总结](./REFACTOR_SUMMARY.md)

## 🎉 开始使用

现在你已经准备好了！开始构建你的 Markdown 转 Word 应用吧！

如有问题，请查看文档或提交 Issue。
