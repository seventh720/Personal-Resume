-- ============================================
-- 修复 user_roles 表的 RLS 策略，允许管理员写入
-- ============================================

-- 删除旧策略（如果存在）
DROP POLICY IF EXISTS users_insert_roles ON public.user_roles;
DROP POLICY IF EXISTS users_update_roles ON public.user_roles;
DROP POLICY IF EXISTS users_delete_roles ON public.user_roles;

-- 允许已认证用户插入自己的角色记录
CREATE POLICY users_insert_roles ON public.user_roles
FOR INSERT WITH CHECK (user_id = auth.uid());

-- 允许已认证用户更新自己的角色记录
CREATE POLICY users_update_roles ON public.user_roles
FOR UPDATE USING (user_id = auth.uid())
WITH CHECK (user_id = auth.uid());

-- 允许已认证用户删除自己的角色记录
CREATE POLICY users_delete_roles ON public.user_roles
FOR DELETE USING (user_id = auth.uid());
