# 产品列表应用

这是一个简单的产品列表应用，专为 **Spec-Driven Development (SDD) 培训练习** 设计。

## 📖 项目简介

这个项目提供了一个功能完整的产品浏览基础应用，包含：

✅ **已实现功能**：
- 产品列表展示
- 产品详情查看
- 产品分类筛选
- RESTful API
- 完整的单元测试和集成测试

🎯 **练习目标**：
学员将在此基础上，使用 **vibedev-specs MCP 工具**，通过规格驱动开发的方式添加"点赞产品"功能。

## 🚀 快速开始

```bash
# 1. 安装依赖
npm install

# 2. 初始化数据库
npm run init-db

# 3. 运行测试
npm test

# 4. 启动服务器
npm start

# 5. 访问应用
open http://localhost:3000
```

详细步骤请查看 [QUICK_START.md](./QUICK_START.md)

## 技术栈

- **后端**: Node.js + Express
- **数据库**: SQLite (使用 sql.js)
- **前端**: 原生 HTML/CSS/JavaScript
- **测试**: Node.js 内置测试框架

## 项目结构

```
ProductList/
├── src/
│   ├── db/
│   │   ├── database.js      # 数据库连接
│   │   └── init.js          # 数据库初始化脚本
│   ├── models/
│   │   ├── product.js       # 产品数据模型
│   │   └── product.test.js  # 产品模型测试
│   ├── routes/
│   │   ├── products.js      # 产品路由
│   │   └── products.test.js # 路由测试
│   └── server.js            # Express 服务器
├── public/
│   ├── index.html           # 前端页面
│   ├── styles.css           # 样式文件
│   └── app.js               # 前端 JavaScript
├── package.json
└── README.md
```

## 快速开始

### 1. 安装依赖

```bash
npm install
```

### 2. 初始化数据库

```bash
npm run init-db
```

这将创建 SQLite 数据库并插入示例产品数据。

### 3. 启动服务器

```bash
npm start
```

或者使用开发模式（自动重启）：

```bash
npm run dev
```

### 4. 访问应用

打开浏览器访问：http://localhost:3000

## API 接口

### 获取所有产品

```
GET /api/products
```

响应示例：
```json
{
  "success": true,
  "data": [
    {
      "id": 1,
      "name": "MacBook Pro",
      "description": "强大的笔记本电脑，适合专业人士使用",
      "price": 12999,
      "image_url": "https://via.placeholder.com/300x200?text=MacBook+Pro",
      "category": "电子产品",
      "created_at": "2025-10-20 10:00:00"
    }
  ]
}
```

### 获取单个产品

```
GET /api/products/:id
```

### 按分类获取产品

```
GET /api/products/category/:category
```

## 运行测试

```bash
npm test
```

## 练习任务

作为网站用户，我想要能够"点赞"我喜欢的产品，表达我的喜爱，并且更容易以后找到它们。

### 练习提示

学员需要考虑：

1. **数据库设计**
   - 需要新建什么表？
   - 表之间的关系是什么？
   - 需要哪些字段？

2. **API 设计**
   - 需要哪些新的 API 端点？
   - 请求和响应的格式是什么？
   - 如何处理重复点赞？

3. **前端实现**
   - 点赞按钮的 UI 如何设计？
   - 如何显示点赞状态？
   - 如何查看已点赞的产品？

4. **测试**
   - 需要编写哪些测试用例？
   - 如何测试点赞功能？

## 🎓 培训练习

### 练习需求

**用户故事**：
> 作为一个网站用户，我想要能够"点赞"我喜欢的产品，表达我的喜爱，并且更容易以后找到它们。

### 使用 vibedev-specs MCP 工具

这是练习 Spec-Driven Development 的核心！

**步骤**：
1. 配置 vibedev-specs MCP（参见 [.cursorrules](./.cursorrules)）
2. 使用 MCP 工具细化需求规格
3. 设计 API 接口和数据库结构
4. 编写测试用例（TDD）
5. 实现功能
6. 验证和重构

**详细指南**：请查看 [TRAINING_GUIDE.md](./TRAINING_GUIDE.md)

## 📚 项目文档

- [README.md](./README.md) - 项目概览（本文件）
- [QUICK_START.md](./QUICK_START.md) - 快速开始指南
- [TRAINING_GUIDE.md](./TRAINING_GUIDE.md) - 培训练习详细指南
- [.cursorrules](./.cursorrules) - MCP 配置说明

## 🧪 测试

项目包含完整的测试套件：

```bash
npm test
```

测试覆盖：
- ✅ 产品模型测试（4个测试）
- ✅ API 路由测试（4个测试）

## 🛠️ 技术特点

- **零配置数据库**：使用 SQLite，无需安装额外数据库
- **纯 JavaScript**：使用 ES6+ 模块，无需编译
- **现代前端**：原生 JavaScript，响应式设计
- **测试友好**：内置测试支持，易于扩展

## 📝 许可证

MIT

