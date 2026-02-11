import React, { createContext, useContext, ReactNode } from 'react';
import { useMarkdownToWord } from '../hooks/useMarkdownToWord';
import type {
  ConversionOptions,
  ConversionResult,
  ParserOptions,
  Token,
} from '../types';

/**
 * Context类型定义
 */
interface MarkdownToWordContextType {
  /** 是否正在转换中 */
  isConverting: boolean;
  /** 转换结果 */
  result: ConversionResult | null;
  /** 转换进度 (0-100) */
  progress: number;
  /** 错误信息 */
  error: string | null;
  /** 开始转换 */
  convert: (markdown: string, options?: ConversionOptions) => Promise<ConversionResult>;
  /** 仅解析 */
  parseOnly: (markdown: string) => Token[];
  /** 清除结果 */
  clear: () => void;
}

/**
 * 创建Context
 */
const MarkdownToWordContext = createContext<MarkdownToWordContextType | undefined>(undefined);

/**
 * 使用MarkdownToWord Context的Hook
 */
export const useMarkdownToWordContext = (): MarkdownToWordContextType => {
  const context = useContext(MarkdownToWordContext);

  if (context === undefined) {
    throw new Error(
      'useMarkdownToWordContext must be used within a MarkdownToWordProvider'
    );
  }

  return context;
};

/**
 * Provider属性
 */
interface MarkdownToWordProviderProps {
  children: ReactNode;
  parserOptions?: ParserOptions;
}

/**
 * MarkdownToWord Provider组件
 *
 * 为子组件提供Markdown转Word的能力，在应用顶层包裹使用
 *
 * @example
 * ```tsx
 * // App.tsx
 * export default function App() {
 *   return (
 *     <MarkdownToWordProvider>
 *       <MyApp />
 *     </MarkdownToWordProvider>
 *   );
 * }
 *
 * // 任意子组件
 * const MyComponent = () => {
 *   const { convert, isConverting } = useMarkdownToWordContext();
 *   // ...
 * };
 * ```
 */
export const MarkdownToWordProvider: React.FC<MarkdownToWordProviderProps> = ({
  children,
  parserOptions,
}) => {
  const markdownToWord = useMarkdownToWord(parserOptions);

  const value: MarkdownToWordContextType = {
    isConverting: markdownToWord.isConverting,
    result: markdownToWord.result,
    progress: markdownToWord.progress,
    error: markdownToWord.error,
    convert: markdownToWord.convert,
    parseOnly: markdownToWord.parseOnly,
    clear: markdownToWord.clear,
  };

  return (
    <MarkdownToWordContext.Provider value={value}>
      {children}
    </MarkdownToWordContext.Provider>
  );
};

export default MarkdownToWordProvider;
