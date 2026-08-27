-- ============================================
-- 修复 resume_data 表的 RLS 策略 v2 - 允许已认证用户写入
-- ============================================

-- 删除旧策略
DROP POLICY IF EXISTS insert_resume ON public.resume_data;
DROP POLICY IF EXISTS update_resume ON public.resume_data;
DROP POLICY IF EXISTS delete_resume ON public.resume_data;
DROP POLICY IF EXISTS admins_insert_resume ON public.resume_data;
DROP POLICY IF EXISTS admins_update_resume ON public.resume_data;
DROP POLICY IF EXISTS admins_delete_resume ON public.resume_data;

-- 允许已认证用户写入（简化策略）
CREATE POLICY insert_resume ON public.resume_data
FOR INSERT WITH CHECK (auth.uid() IS NOT NULL);

CREATE POLICY update_resume ON public.resume_data
FOR UPDATE USING (auth.uid() IS NOT NULL)
WITH CHECK (auth.uid() IS NOT NULL);

CREATE POLICY delete_resume ON public.resume_data
FOR DELETE USING (auth.uid() IS NOT NULL);
