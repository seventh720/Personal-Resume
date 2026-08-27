# 需求文档

## 改动目标
修复HeroSection编辑模式消失问题，参考其他section的正确实现模式。

## 现状 vs 目标
- 现状：HeroSection编辑后消失，使用useEffect同步editData
- 目标：与其他section一致，使用条件渲染编辑/查看模式，不使用额外的useEffect同步

## 改动点说明
1. 删除useEffect同步editData的逻辑
2. 直接使用 `isEditing` 条件渲染编辑表单或查看内容
3. 编辑表单直接使用 `editData`，查看模式直接使用 `data`
4. 保存按钮放在标题区域

## 涉及文件
- src/components/HeroSection.tsx

## 验收标准
- [ ] 进入编辑模式正常显示表单
- [ ] 编辑后可以正常保存
- [ ] 保存后正常显示查看模式