import React from 'react';
import {
  TouchableOpacity,
  Text,
  StyleSheet,
  ActivityIndicator,
  ViewStyle,
  TextStyle,
} from 'react-native';
import { useMarkdownToWord } from '../hooks/useMarkdownToWord';
import type { ConversionOptions, ParserOptions } from '../types';

/**
 * MarkdownToWordButton 组件属性
 */
interface MarkdownToWordButtonProps {
  /** Markdown文本内容 */
  markdown: string;
  /** 按钮标题 */
  title?: string;
  /** 转换选项 */
  options?: ConversionOptions;
  /** 解析器选项 */
  parserOptions?: ParserOptions;
  /** 转换成功回调 */
  onSuccess?: (filePath: string) => void;
  /** 转换失败回调 */
  onError?: (error: string) => void;
  /** 自定义按钮样式 */
  buttonStyle?: ViewStyle;
  /** 自定义文字样式 */
  textStyle?: TextStyle;
  /** 是否禁用 */
  disabled?: boolean;
  /** 加载中显示的文字 */
  loadingText?: string;
}

/**
 * Markdown转Word按钮组件
 *
 * 一个即用的按钮组件，点击后将Markdown转换为Word文档
 *
 * @example
 * ```tsx
 * <MarkdownToWordButton
 *   markdown={markdownContent}
 *   title="导出为Word"
 *   onSuccess={(path) => console.log('保存成功:', path)}
 *   onError={(error) => console.error('转换失败:', error)}
 * />
 * ```
 */
export const MarkdownToWordButton: React.FC<MarkdownToWordButtonProps> = ({
  markdown,
  title = '转换为Word',
  options,
  parserOptions,
  onSuccess,
  onError,
  buttonStyle,
  textStyle,
  disabled = false,
  loadingText = '转换中...',
}) => {
  const { convert, isConverting } = useMarkdownToWord(parserOptions);

  const handlePress = async () => {
    const result = await convert(markdown, options);

    if (result.success && result.filePath) {
      onSuccess?.(result.filePath);
    } else if (result.error) {
      onError?.(result.error);
    }
  };

  const isDisabled = disabled || isConverting || !markdown;

  return (
    <TouchableOpacity
      style={[styles.button, buttonStyle, isDisabled && styles.disabledButton]}
      onPress={handlePress}
      disabled={isDisabled}
      activeOpacity={0.7}
    >
      {isConverting ? (
        <ActivityIndicator color="#FFFFFF" size="small" />
      ) : (
        <Text style={[styles.text, textStyle]}>
          {isConverting ? loadingText : title}
        </Text>
      )}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  button: {
    backgroundColor: '#007AFF',
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    minWidth: 120,
  },
  disabledButton: {
    backgroundColor: '#B0B0B0',
    opacity: 0.7,
  },
  text: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
});

export default MarkdownToWordButton;
