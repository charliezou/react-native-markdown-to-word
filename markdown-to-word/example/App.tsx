import React, { useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  TextInput,
  ScrollView,
  SafeAreaView,
  TouchableOpacity,
} from 'react-native';
import { StatusBar } from 'expo-status-bar';
import {
  MarkdownToWordButton,
  MarkdownToWordProvider,
  useMarkdownToWord,
} from 'react-native-markdown-to-word';

// 示例Markdown内容
const SAMPLE_MARKDOWN = `# React Native Markdown to Word 📝

## 欢迎使用 🎉

这是一款强大的**Markdown转Word**库，专为React Native和Expo开发。

### 主要特性

- ✅ **完整的Markdown支持** - 标题、段落、列表、代码块、引用、表格等
- ✅ **Expo原生支持** - 无需额外配置，开箱即用
- ✅ **自定义文档样式** - 灵活配置字体、颜色、边距等
- ✅ **跨平台支持** - iOS & Android
- ✅ **TypeScript支持** - 完整的类型定义

## 代码示例

\`\`\`javascript
import { useMarkdownToWord } from 'react-native-markdown-to-word';

const { convert, isConverting } = useMarkdownToWord();

// 转换Markdown为Word
await convert(markdownContent, {
  documentTitle: '我的文档',
  fileName: 'export.docx',
  autoShare: true,
});
\`\`\`

## 支持的语法

### 文本格式

这是**粗体文本**，这是*斜体文本*，这是~~删除线~~。

### 列表

#### 无序列表
- 第一项
- 第二项
  - 子项 2.1
  - 子项 2.2
- 第三项

#### 有序列表
1. 第一步
2. 第二步
3. 第三步

### 引用

> 这是一段引用文本。
> 可以包含多行内容。

### 代码

行内代码：\`const hello = 'world';\`

代码块：
\`\`\`typescript
interface User {
  name: string;
  age: number;
}

const user: User = {
  name: 'Alice',
  age: 25,
};
\`\`\`

### 表格

| 功能 | 状态 | 说明 |
|------|------|------|
| 标题 | ✅ | H1-H6 |
| 列表 | ✅ | 有序/无序 |
| 表格 | ✅ | 完整支持 |
| 代码 | ✅ | 语法高亮 |

### 分割线

---

## 开始使用

点击下面的按钮将这段Markdown转换为Word文档！

*由 React Native Markdown to Word 强力驱动* ⚡
`;

/**
 * 主应用组件
 */
function MainApp() {
  const [markdown, setMarkdown] = useState(SAMPLE_MARKDOWN);
  const { result, isConverting, clear, getStatistics } = useMarkdownToWord();
  const [showStats, setShowStats] = useState(false);

  const handleClearResult = () => {
    clear();
  };

  const stats = getStatistics(markdown);

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="auto" />

      <View style={styles.header}>
        <Text style={styles.title}>Markdown转Word</Text>
        <Text style={styles.subtitle}>React Native Markdown to Word 示例</Text>
      </View>

      <ScrollView style={styles.content}>
        <View style={styles.inputSection}>
          <Text style={styles.sectionTitle}>Markdown输入</Text>
          <TextInput
            style={styles.input}
            multiline
            value={markdown}
            onChangeText={setMarkdown}
            placeholder="输入Markdown内容..."
            textAlignVertical="top"
          />
          
          <TouchableOpacity 
            style={styles.statsToggle}
            onPress={() => setShowStats(!showStats)}
          >
            <Text style={styles.statsToggleText}>
              {showStats ? '隐藏' : '显示'}统计信息
            </Text>
          </TouchableOpacity>

          {showStats && (
            <View style={styles.statsContainer}>
              <Text style={styles.statsTitle}>📊 文档统计</Text>
              <View style={styles.statsGrid}>
                <View style={styles.statItem}>
                  <Text style={styles.statValue}>{stats.wordCount}</Text>
                  <Text style={styles.statLabel}>单词</Text>
                </View>
                <View style={styles.statItem}>
                  <Text style={styles.statValue}>{stats.charCount}</Text>
                  <Text style={styles.statLabel}>字符</Text>
                </View>
                <View style={styles.statItem}>
                  <Text style={styles.statValue}>{stats.lineCount}</Text>
                  <Text style={styles.statLabel}>行数</Text>
                </View>
                <View style={styles.statItem}>
                  <Text style={styles.statValue}>{stats.headingCount}</Text>
                  <Text style={styles.statLabel}>标题</Text>
                </View>
                <View style={styles.statItem}>
                  <Text style={styles.statValue}>{stats.listCount}</Text>
                  <Text style={styles.statLabel}>列表</Text>
                </View>
                <View style={styles.statItem}>
                  <Text style={styles.statValue}>{stats.codeBlockCount}</Text>
                  <Text style={styles.statLabel}>代码块</Text>
                </View>
                <View style={styles.statItem}>
                  <Text style={styles.statValue}>{stats.tableCount}</Text>
                  <Text style={styles.statLabel}>表格</Text>
                </View>
                <View style={styles.statItem}>
                  <Text style={styles.statValue}>{stats.linkCount}</Text>
                  <Text style={styles.statLabel}>链接</Text>
                </View>
              </View>
            </View>
          )}
        </View>

        <View style={styles.buttonSection}>
          <MarkdownToWordButton
            markdown={markdown}
            title="导出为Word文档"
            options={{
              documentTitle: 'Markdown文档',
              fileName: 'markdown-export.docx',
            }}
            onSuccess={(filePath) => {
              console.log('导出成功:', filePath);
            }}
            onError={(error) => {
              console.error('导出失败:', error);
            }}
            buttonStyle={styles.convertButton}
          />

          {isConverting && (
            <Text style={styles.loadingText}>正在转换中...</Text>
          )}
        </View>

        {result?.success && (
          <View style={styles.resultContainer}>
            <View style={styles.resultHeader}>
              <Text style={styles.resultTitle}>转换成功 ✓</Text>
              <TouchableOpacity onPress={handleClearResult}>
                <Text style={styles.clearButton}>清除</Text>
              </TouchableOpacity>
            </View>
            <Text style={styles.resultText}>
              文件路径:
            </Text>
            <Text style={styles.filePath}>{result.filePath}</Text>
            <Text style={styles.resultText}>
              文件大小: {(result.fileSize / 1024).toFixed(2)} KB
            </Text>
          </View>
        )}

        {result?.error && (
          <View style={styles.errorContainer}>
            <Text style={styles.errorTitle}>转换失败 ✗</Text>
            <Text style={styles.errorText}>{result.error}</Text>
          </View>
        )}

        <View style={styles.tipsSection}>
          <Text style={styles.tipsTitle}>支持的功能</Text>
          <Text style={styles.tipsText}>
            • 标题 (H1-H6){'\n'}
            • 粗体、斜体、删除线{'\n'}
            • 无序列表和有序列表{'\n'}
            • 代码块和行内代码{'\n'}
            • 引用块{'\n'}
            • 表格{'\n'}
            • 分割线
          </Text>
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <Text style={styles.footerText}>
          React Native Markdown to Word © 2024
        </Text>
      </View>
    </SafeAreaView>
  );
}

/**
 * 包装在Provider中的应用
 */
export default function App() {
  return (
    <MarkdownToWordProvider>
      <MainApp />
    </MarkdownToWordProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f7fa',
  },
  header: {
    backgroundColor: '#0066CC',
    paddingVertical: 20,
    paddingHorizontal: 16,
    alignItems: 'center',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#ffffff',
  },
  subtitle: {
    fontSize: 14,
    color: '#cce6ff',
    marginTop: 4,
  },
  content: {
    flex: 1,
    padding: 16,
  },
  inputSection: {
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 8,
  },
  input: {
    backgroundColor: '#ffffff',
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    padding: 12,
    minHeight: 250,
    fontSize: 14,
    lineHeight: 20,
    color: '#333',
  },
  statsToggle: {
    marginTop: 8,
    alignSelf: 'flex-end',
  },
  statsToggleText: {
    color: '#0066CC',
    fontSize: 14,
    textDecorationLine: 'underline',
  },
  statsContainer: {
    backgroundColor: '#f8f9fa',
    borderRadius: 8,
    padding: 16,
    marginTop: 12,
    borderWidth: 1,
    borderColor: '#e0e0e0',
  },
  statsTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 12,
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  statItem: {
    width: '23%',
    alignItems: 'center',
    marginBottom: 12,
    backgroundColor: '#ffffff',
    padding: 8,
    borderRadius: 6,
  },
  statValue: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#0066CC',
  },
  statLabel: {
    fontSize: 12,
    color: '#666',
    marginTop: 4,
  },
  buttonSection: {
    alignItems: 'center',
    marginVertical: 16,
  },
  convertButton: {
    backgroundColor: '#0066CC',
    paddingHorizontal: 32,
    paddingVertical: 14,
    borderRadius: 8,
    minWidth: 200,
  },
  loadingText: {
    marginTop: 12,
    color: '#0066CC',
    fontSize: 14,
  },
  resultContainer: {
    backgroundColor: '#e8f5e9',
    borderRadius: 8,
    padding: 16,
    marginTop: 8,
  },
  resultHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  resultTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2e7d32',
  },
  clearButton: {
    color: '#2e7d32',
    fontSize: 14,
    textDecorationLine: 'underline',
  },
  resultText: {
    fontSize: 14,
    color: '#1b5e20',
    marginBottom: 4,
  },
  filePath: {
    fontSize: 12,
    color: '#4caf50',
    marginBottom: 8,
    fontFamily: 'monospace',
  },
  errorContainer: {
    backgroundColor: '#ffebee',
    borderRadius: 8,
    padding: 16,
    marginTop: 8,
  },
  errorTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#c62828',
    marginBottom: 8,
  },
  errorText: {
    fontSize: 14,
    color: '#d32f2f',
  },
  tipsSection: {
    backgroundColor: '#ffffff',
    borderRadius: 8,
    padding: 16,
    marginTop: 16,
    borderWidth: 1,
    borderColor: '#e0e0e0',
  },
  tipsTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 8,
  },
  tipsText: {
    fontSize: 14,
    color: '#666',
    lineHeight: 22,
  },
  footer: {
    backgroundColor: '#ffffff',
    paddingVertical: 12,
    borderTopWidth: 1,
    borderTopColor: '#e0e0e0',
  },
  footerText: {
    textAlign: 'center',
    fontSize: 12,
    color: '#999',
  },
});
