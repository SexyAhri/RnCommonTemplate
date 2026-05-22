# RnCommonTemplate

一个开箱即用的 React Native 通用业务模板，基于 Expo、TypeScript、React Navigation、Zustand、React Query、Axios 和 AsyncStorage。

## 已集成能力

- TypeScript 严格模式与 `@/*` 路径别名
- 页面跳转路由：Stack + Bottom Tabs
- 全局状态管理：Zustand
- 统一接口请求：Axios 实例、拦截器、React Query
- 全局反馈：弹窗、加载、Toast
- 本地存储工具：字符串、JSON、常用 key、应用数据清理
- 登录态启动恢复：启动时读取本地 token/user 并恢复到 Zustand
- 通用页面容器：固定页头、滚动主体、非滚动主体、返回按钮、右侧操作位
- 页面状态组件：加载、空态、错误、列表底部状态
- 通用表单输入：输入框、错误提示、左右图标、密码显隐
- 微信式列表组件：分组、分区标题、列表行、设置开关行
- 基础校验工具：手机号、邮箱、必填、最小长度
- 基础主题：颜色、间距、圆角、字号
- 示例页面：首页、登录页、列表页、详情页、设置页

## 目录结构

```text
src
├── api          # 接口请求
├── assets      # 业务静态资源
├── components  # 公共组件
├── config      # 环境配置
├── navigation  # 路由导航
├── pages       # 页面
├── providers   # 全局 Provider
├── store       # 全局状态
├── styles      # 全局样式
├── types       # 通用类型
└── utils       # 工具函数
```

## 快速开始

```bash
npm install
npm run start
```

常用命令：

```bash
npm run android
npm run ios
npm run web
npm run typecheck
npm run lint
```

## 环境变量

复制 `.env.example` 为 `.env.local`，按项目修改接口地址：

```bash
EXPO_PUBLIC_API_BASE_URL=https://api.example.com
EXPO_PUBLIC_APP_ENV=development
```

## 常用示例

```ts
import { feedback } from '@/utils/feedback';
import { session } from '@/utils/session';

feedback.showLoading('提交中');
feedback.hideLoading();

feedback.showDialog({
  title: '确认操作',
  message: '是否继续？',
  cancelText: '取消',
  confirmText: '确定',
});

await session.save('token', { id: '1', name: 'Alex' });
await session.clear();
```

页面容器：

```tsx
import { Screen } from '@/components/Screen';

export function DemoPage() {
  return (
    <Screen title="页面标题" description="可选说明" scroll>
      {/* 主体内容自动处理安全区、滚动和间距 */}
    </Screen>
  );
}
```

返回按钮默认不显示，需要时显式打开：

```tsx
<Screen title="详情" showBack>
  {/* 详情内容 */}
</Screen>
```

主体左右间距默认是 `none`，也可以按页面需要设置：

```tsx
<Screen title="表单" contentPadding="normal">
  {/* 表单内容 */}
</Screen>
```

页面状态：

```tsx
import { StateView } from '@/components/StateView';

<StateView type="empty" description="暂时没有内容" />;
<StateView type="error" actionText="重试" onAction={refetch} />;
<StateView type="loading" />;
```

分页列表示例见 `src/pages/demo/DemoListPage.tsx`，里面演示了 React Query 分页、下拉刷新、加载更多、空态和详情页跳转。

登录表示例见 `src/pages/auth/LoginPage.tsx`，里面演示了：

- `AppInput` 输入框
- 表单校验
- 登录后写入 `session`
- 返回首页后恢复用户状态

列表/设置页推荐优先复用通用组件，避免每个页面重复写分隔线、字体和间距：

```tsx
import { ListGroup } from '@/components/list/ListGroup';
import { ListItem } from '@/components/list/ListItem';
import { SettingSwitchItem } from '@/components/list/SettingSwitchItem';

<ListGroup>
  <ListItem title="个人资料" value="已完善" onPress={openProfile} />
  <SettingSwitchItem title="消息通知" isLast />
</ListGroup>;
```
