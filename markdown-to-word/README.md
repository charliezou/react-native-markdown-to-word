# React Native Markdown to Word

一个强大的React Native库，用于将Markdown文本转换为Microsoft Word文档（.docx格式）。

## 功能特性

- ✅ **完整的Markdown支持** - 支持标题、段落、列表、代码块、引用、表格等
- ✅ **样式自定义** - 灵活配置文档样式，包括字体、颜色、边距等
- ✅ **简单易用** - 提供Hook组件和简单的API
- ✅ **原生集成** - 使用React Native FS和Share实现文件操作
- ✅ **TypeScript支持** - 完整的类型定义
- ✅ **跨平台** - 支持iOS和Android平台

## 安装

```bash
npm install react-native-markdown-to-word
# 或
yarn add react-native-markdown-to-word
```

### 依赖安装

本库依赖以下包，请确保同时安装：

```bash
npm install react-native-fs react-native-share
```

## 快速开始

### 方法1: 使用Hook (推荐)

```typescript
import { useMarkdownToWord } from 'react-native-markdown-to-word';
import { Button, View, Text } from 'react-native';

const MyComponent = () => {
  const { convert, isConverting, result } = useMarkdownToWord();

  const handleConvert = async () => {
    const markdown = '# 标题\n\n这是内容。';
    const result = await convert(markdown, {
      documentTitle: '我的文档',
      fileName: 'document.docx',
      autoShare: true,
    });
  };

  return (
    <Button
      title="转换为Word"
      onPress={handleConvert}
      disabled={isConverting}
    />
  );
};
```

### 方法2: 使用组件

```typescript
import { MarkdownToWordButton } from 'react-native-markdown-to-word';

const MyComponent = () => (
  <MarkdownToWordButton
    markdown={markdownContent}
    title="导出为Word"
    options={{ fileName: 'export.docx' }}
    onSuccess={(filePath) => console.log(filePath)}
    onError={(error) => console.error(error)}
  />
);
```

### 方法3: 直接调用

```typescript
import { MarkdownToWord } from 'react-native-markdown-to-word';

const converter = new MarkdownToWord();
const result = await converter.convertMarkdown('# 标题\n\n内容');
```

## 支持的Markdown语法

| 语法 | 状态 |
|------|------|
| 标题 (H1-H6) | ✅ |
| 粗体/斜体 | ✅ |
| 删除线 | ✅ |
| 无序列表 | ✅ |
| 有序列表 | ✅ |
| 表格 | ✅ |
| 代码块 | ✅ |
| 行内代码 | ✅ |
| 引用 | ✅ |
| 分割线 | ✅ |
| 链接 | ✅ |

## API文档

### ConversionOptions

```typescript
interface ConversionOptions {
  styles?: DocumentStyles;      // 文档样式
  documentTitle?: string;       // 文档标题
  documentAuthor?: string;      // 文档作者
  fileName?: string;            // 文件名
  autoShare?: boolean;          // 自动分享
}
```

## 许可证

MIT License