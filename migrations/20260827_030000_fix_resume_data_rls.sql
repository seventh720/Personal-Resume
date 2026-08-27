-- ============================================
-- 修复 resume_data 表的 RLS 策略，允许特定邮箱用户写入
-- ============================================

-- 删除旧的写入策略
DROP POLICY IF EXISTS admins_insert_resume ON public.resume_data;
DROP POLICY IF EXISTS admins_update_resume ON public.resume_data;
DROP POLICY IF EXISTS admins_delete_resume ON public.resume_data;

-- 创建新的写入策略：允许管理员或特定邮箱用户写入
CREATE POLICY insert_resume ON public.resume_data
FOR INSERT WITH CHECK (
  auth.uid() IN (
    SELECT user_id FROM public.user_roles WHERE role = 'admin'
    UNION
    SELECT id FROM auth.users WHERE email = '1791303902@qq.com'
  )
);

CREATE POLICY update_resume ON public.resume_data
FOR UPDATE USING (
  auth.uid() IN (
    SELECT user_id FROM public.user_roles WHERE role = 'admin'
    UNION
    SELECT id FROM auth.users WHERE email = '1791303902@qq.com'
  )
)
WITH CHECK (
  auth.uid() IN (
    SELECT user_id FROM public.user_roles WHERE role = 'admin'
    UNION
    SELECT id FROM auth.users WHERE email = '1791303902@qq.com'
  )
);

CREATE POLICY delete_resume ON public.resume_data
FOR DELETE USING (
  auth.uid() IN (
    SELECT user_id FROM public.user_roles WHERE role = 'admin'
    UNION
    SELECT id FROM auth.users WHERE email = '1791303902@qq.com'
  )
);
