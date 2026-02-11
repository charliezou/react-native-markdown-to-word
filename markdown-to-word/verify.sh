#!/bin/bash

# React Native Markdown to Word - 验证脚本
# 用于验证重构后的代码是否正常工作

echo "🔍 开始验证 React Native Markdown to Word..."
echo ""

# 颜色定义
GREEN='\033[0;32m'
RED='\033[0;31m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# 检查函数
check_step() {
    if [ $? -eq 0 ]; then
        echo -e "${GREEN}✅ $1${NC}"
        return 0
    else
        echo -e "${RED}❌ $1${NC}"
        return 1
    fi
}

# 1. 检查主库构建
echo "📦 步骤 1: 检查主库构建..."
cd /Users/charlie/codeby/app01/markdown-to-word
npm run build > /dev/null 2>&1
check_step "主库构建成功"
echo ""

# 2. 检查 dist 目录
echo "📂 步骤 2: 检查 dist 目录..."
if [ -d "dist" ] && [ -f "dist/index.js" ] && [ -f "dist/index.d.ts" ]; then
    echo -e "${GREEN}✅ dist 目录存在且包含必要文件${NC}"
else
    echo -e "${RED}❌ dist 目录缺失或不完整${NC}"
fi
echo ""

# 3. 检查依赖
echo "📚 步骤 3: 检查依赖配置..."
if grep -q "expo-file-system" package.json && grep -q "expo-sharing" package.json; then
    echo -e "${GREEN}✅ Expo 依赖配置正确${NC}"
else
    echo -e "${RED}❌ Expo 依赖配置有误${NC}"
fi
echo ""

# 4. 检查文档
echo "📖 步骤 4: 检查文档文件..."
docs=("README.md" "CHANGELOG.md" "QUICK_START.md" "REFACTOR_SUMMARY.md")
for doc in "${docs[@]}"; do
    if [ -f "$doc" ]; then
        echo -e "${GREEN}✅ $doc 存在${NC}"
    else
        echo -e "${RED}❌ $doc 缺失${NC}"
    fi
done
echo ""

# 5. 检查 example 应用
echo "📱 步骤 5: 检查 example 应用..."
cd example
if [ -f "package.json" ] && [ -f "App.tsx" ]; then
    echo -e "${GREEN}✅ example 应用文件完整${NC}"
else
    echo -e "${RED}❌ example 应用文件缺失${NC}"
fi

if grep -q "expo-file-system" package.json && grep -q "expo-sharing" package.json; then
    echo -e "${GREEN}✅ example 依赖配置正确${NC}"
else
    echo -e "${RED}❌ example 依赖配置有误${NC}"
fi
echo ""

# 6. 检查源代码
echo "💻 步骤 6: 检查源代码..."
cd ..
if grep -q "expo-file-system/legacy" src/file-utils.ts; then
    echo -e "${GREEN}✅ file-utils.ts 使用正确的 Expo API${NC}"
else
    echo -e "${RED}❌ file-utils.ts API 配置有误${NC}"
fi

if grep -q "expo-sharing" src/file-utils.ts; then
    echo -e "${GREEN}✅ file-utils.ts 使用 expo-sharing${NC}"
else
    echo -e "${RED}❌ file-utils.ts 未使用 expo-sharing${NC}"
fi
echo ""

# 7. 检查 TypeScript 配置
echo "⚙️  步骤 7: 检查 TypeScript 配置..."
if [ -f "tsconfig.json" ]; then
    echo -e "${GREEN}✅ tsconfig.json 存在${NC}"
else
    echo -e "${RED}❌ tsconfig.json 缺失${NC}"
fi
echo ""

# 8. 统计信息
echo "📊 步骤 8: 项目统计..."
echo "源文件数量: $(find src -name "*.ts" -o -name "*.tsx" | wc -l | tr -d ' ')"
echo "文档文件数量: $(find . -maxdepth 1 -name "*.md" | wc -l | tr -d ' ')"
echo "dist 文件数量: $(find dist -name "*.js" -o -name "*.d.ts" 2>/dev/null | wc -l | tr -d ' ')"
echo ""

# 总结
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo -e "${GREEN}🎉 验证完成！${NC}"
echo ""
echo "下一步操作："
echo "1. 运行 example 应用测试功能"
echo "   cd example && npx expo start"
echo ""
echo "2. 在真机或模拟器上测试"
echo "   - 测试 Markdown 转换"
echo "   - 测试文件保存"
echo "   - 测试文件分享"
echo ""
echo "3. 发布新版本"
echo "   npm publish"
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
