/**
 * 支持的Markdown块级元素类型
 */
export type MarkdownBlockType =
  | 'heading'
  | 'paragraph'
  | 'code'
  | 'blockquote'
  | 'list'
  | 'list_item'
  | 'hr'
  | 'table'
  | 'space';

/**
 * 支持的Markdown行内元素类型
 */
export type MarkdownInlineType =
  | 'text'
  | 'strong'
  | 'em'
  | 'codespan'
  | 'link'
  | 'image'
  | 'del';

/**
 * 解析后的Token
 */
export interface Token {
  type: MarkdownBlockType | MarkdownInlineType;
  raw: string;
  text?: string;
  depth?: number;
  lang?: string;
  items?: Token[];
  tokens?: Token[];
  href?: string;
  title?: string;
  ordered?: boolean;
  header?: string[];
  rows?: string[][];
}

/**
 * 文档样式配置选项
 */
export interface DocumentStyles {
  // 页面边距
  margins?: {
    top?: number;
    right?: number;
    bottom?: number;
    left?: number;
  };
  // 默认字体大小
  defaultFontSize?: number;
  // 标题样式
  headings?: {
    h1?: TextStyle;
    h2?: TextStyle;
    h3?: TextStyle;
    h4?: TextStyle;
    h5?: TextStyle;
    h6?: TextStyle;
  };
  // 段落样式
  paragraph?: TextStyle & {
    lineSpacing?: number;
  };
  // 代码块样式
  codeBlock?: TextStyle & {
    backgroundColor?: string;
    borderColor?: string;
    borderWidth?: number;
  };
  // 引用块样式
  blockquote?: TextStyle & {
    borderColor?: string;
    borderWidth?: number;
    backgroundColor?: string;
  };
  // 列表样式
  list?: {
    bulletStyle?: 'disc' | 'circle' | 'square' | 'decimal' | string;
    indentSize?: number;
  };
  // 链接样式
  link?: TextStyle & {
    underline?: boolean;
  };
  // 表格样式
  table?: {
    headerBackgroundColor?: string;
    cellPadding?: number;
    borderColor?: string;
    borderWidth?: number;
  };
}

/**
 * 文本样式
 */
export interface TextStyle {
  fontSize?: number;
  fontFamily?: string;
  bold?: boolean;
  italic?: boolean;
  color?: string;
  alignment?: 'left' | 'center' | 'right' | 'justify';
}

/**
 * 转换选项
 */
export interface ConversionOptions {
  // 文档样式
  styles?: DocumentStyles;
  // 是否包含元信息
  includeMetadata?: boolean;
  // 文档标题
  documentTitle?: string;
  // 文档作者
  documentAuthor?: string;
  // 自定义页眉
  header?: string;
  // 自定义页脚
  footer?: string;
  // 是否在转换完成后自动分享
  autoShare?: boolean;
  // 文件名
  fileName?: string;
}

/**
 * 转换结果
 */
export interface ConversionResult {
  // 生成的Word文档路径
  filePath: string;
  // 文件大小（字节）
  fileSize: number;
  // 是否成功
  success: boolean;
  // 错误信息（如果失败）
  error?: string;
}

/**
 * 解析器选项
 */
export interface ParserOptions {
  // 是否启用GFM（GitHub Flavored Markdown）
  gfm?: boolean;
  // 是否换行符作为<br />
  breaks?: boolean;
  // 是否启用表格支持
  tables?: boolean;
  // 是否启用HTML标签处理
  sanitize?: boolean;
}

/**
 * 图片数据
 */
export interface ImageData {
  src: string;
  alt?: string;
  width?: number;
  height?: number;
  base64?: string;
}

/**
 * 表格单元格
 */
export interface TableCell {
  text: string;
  alignment?: 'left' | 'center' | 'right';
  colspan?: number;
  rowspan?: number;
}

/**
 * 表格行
 */
export interface TableRow {
  cells: TableCell[];
  isHeader?: boolean;
}

/**
 * Word文档元素
 */
export interface DocumentElement {
  type: 'paragraph' | 'heading' | 'table' | 'list' | 'image' | 'pageBreak' | 'section';
  content?: string;
  style?: TextStyle;
  level?: number;
  rows?: TableRow[];
  items?: string[];
  ordered?: boolean;
  imageData?: ImageData;
}
