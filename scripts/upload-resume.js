// 上传简历PDF到Supabase Storage
const fs = require('fs');

const SUPABASE_URL = "https://pczurr73nrfw3e3s.database.meoo.xyz";
const ANON_KEY = "eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJvbGUiOiJhbm9uIiwiaWF0IjoxNzg0NTMzNjMwLCJleHAiOjEzMjk1MTczNjMwfQ.Rq6tRk38_FN1VU0TqcZMYiUdbuZWwsREzz4ScbpTuI4";

// 管理员账号
const email = "1791303902@qq.com";
const password = "admin123456";

async function login() {
  const response = await fetch(`${SUPABASE_URL}/auth/v1/token?grant_type=password`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'apikey': ANON_KEY
    },
    body: JSON.stringify({ email, password })
  });
  const data = await response.json();
  if (data.access_token) {
    console.log('登录成功');
    return data.access_token;
  }
  throw new Error('登录失败: ' + JSON.stringify(data));
}

async function uploadResume(token) {
  const pdfBuffer = fs.readFileSync('/home/user-files/陆俊屹个人简历_CN_1_.pdf');

  const response = await fetch(`${SUPABASE_URL}/storage/v1/object/resumes/lu-junyi-resume.pdf`, {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'application/pdf',
      'x-upsert': 'true'
    },
    body: pdfBuffer
  });

  const data = await response.json();
  if (response.ok) {
    console.log('上传成功:', data);
    return data;
  }
  throw new Error('上传失败: ' + JSON.stringify(data));
}

async function main() {
  try {
    const token = await login();
    await uploadResume(token);
    console.log('简历上传完成！');
  } catch (err) {
    console.error('错误:', err.message);
  }
}

main();
