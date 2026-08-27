-- ============================================
-- 简化 RLS 策略：已登录用户可读写所有数据
-- ============================================

-- resume_data 表：允许已认证用户读写
DROP POLICY IF EXISTS insert_resume ON public.resume_data;
DROP POLICY IF EXISTS update_resume ON public.resume_data;
DROP POLICY IF EXISTS delete_resume ON public.resume_data;
DROP POLICY IF EXISTS anon_select_resume ON public.resume_data;

CREATE POLICY select_resume ON public.resume_data FOR SELECT USING (true);
CREATE POLICY insert_resume ON public.resume_data FOR INSERT WITH CHECK (auth.uid() IS NOT NULL);
CREATE POLICY update_resume ON public.resume_data FOR UPDATE USING (auth.uid() IS NOT NULL);
CREATE POLICY delete_resume ON public.resume_data FOR DELETE USING (auth.uid() IS NOT NULL);

-- user_roles 表：允许已认证用户读写
DROP POLICY IF EXISTS users_select_own_roles ON public.user_roles;
DROP POLICY IF EXISTS users_insert_roles ON public.user_roles;
DROP POLICY IF EXISTS users_update_roles ON public.user_roles;
DROP POLICY IF EXISTS users_delete_roles ON public.user_roles;

CREATE POLICY select_roles ON public.user_roles FOR SELECT USING (true);
CREATE POLICY insert_roles ON public.user_roles FOR INSERT WITH CHECK (auth.uid() IS NOT NULL);
CREATE POLICY update_roles ON public.user_roles FOR UPDATE USING (auth.uid() IS NOT NULL);
CREATE POLICY delete_roles ON public.user_roles FOR DELETE USING (auth.uid() IS NOT NULL);

-- visitor_stats 表：允许匿名插入，已认证用户查询
DROP POLICY IF EXISTS anon_insert_visitor_stats ON public.visitor_stats;
DROP POLICY IF EXISTS admin_select_visitor_stats ON public.visitor_stats;

CREATE POLICY insert_stats ON public.visitor_stats FOR INSERT WITH CHECK (true);
CREATE POLICY select_stats ON public.visitor_stats FOR SELECT USING (auth.uid() IS NOT NULL);
