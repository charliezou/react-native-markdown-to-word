# Markdown to Word 示例项目

这是一个展示 `react-native-markdown-to-word` 库用法的示例项目。

## 快速开始

### 前置要求

- Node.js >= 16
- React Native开发环境已配置
- iOS: Xcode (仅Mac)
- Android: Android Studio

### 安装步骤

1. 进入示例项目目录

```bash
cd example
```

2. 安装依赖

```bash
npm install
# 或
yarn install
```

3. 如果使用Expo

```bash
npx expo start
```

4. 如果使用React Native CLI

```bash
# iOS
cd ios && pod install && cd ..
npx react-native run-ios

# Android
npx react-native run-android
```

## 项目结构

```
example/
  ├── App.tsx           # 主应用组件
  ├── package.json      # 项目依赖
  ├── tsconfig.json     # TypeScript配置
  ├── app.json          # Expo配置
  └── README.md         # 本文件
```

## 功能说明

示例应用展示了以下功能：

1. **Markdown编辑** - 在输入框中编辑Markdown内容
2. **样式预览** - 实时查看支持的Markdown语法
3. **文档导出** - 点击按钮将Markdown转换为Word文档
4. **结果展示** - 显示转换结果和文件路径

## 已支持的Markdown语法

- 标题 (H1-H6)
- 粗体和斜体
- 无序列表和有序列表
- 代码块和行内代码
- 引用块
- 表格
- 分割线

## 注意事项

- iOS模拟器可能需要配置权限
- Android真机需要在设置中允许存储权限
- 生成的Word文件保存在应用的私有目录中

## 故障排除

### iOS构建失败

```bash
cd ios
pod deintegrate
pod install
cd ..
npx react-native run-ios
```

### Android构建失败

```bash
cd android
./gradlew clean
cd ..
npx react-native run-android
```

## 更多信息

查看主库的README获取完整文档：
- [主库README](../README.md)
