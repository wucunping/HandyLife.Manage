<template>
  <div class="login-bg" :style="{ backgroundImage: `url(${wallpaper})` }">
    <div class="topbar">
      <div class="topbar-left">
        <el-button-group>
          <el-button size="small" type="primary" plain :disabled="align==='left'" @click="align='left'">居左</el-button>
          <el-button size="small" type="primary" plain :disabled="align==='center'" @click="align='center'">居中</el-button>
          <el-button size="small" type="primary" plain :disabled="align==='right'" @click="align='right'">居右</el-button>
        </el-button-group>
      </div>
      <div class="topbar-right">
        <el-switch v-model="bing" active-text="必应壁纸" />
        <el-button size="small" plain @click="nextWallpaper">更换壁纸</el-button>
        <el-select v-model="lang" size="small" style="width: 92px">
          <el-option label="中文" value="zh" />
          <el-option label="EN" value="en" />
        </el-select>
      </div>
    </div>
    <div class="login-container" :class="`align-${align}`">
      <el-card class="login-card" shadow="hover">
        <div class="login-title">
          <h2>hello !</h2>
          <p>欢迎来到 HandyLife Manage</p>
        </div>
        <el-form ref="formRef" :model="form" :rules="rules" label-position="top">
          <el-form-item prop="username">
            <el-input v-model="form.username" placeholder="admin">
              <template #prefix>
                <el-icon><User /></el-icon>
              </template>
            </el-input>
          </el-form-item>
          <el-form-item prop="password">
            <el-input v-model="form.password" :type="showPwd ? 'text' : 'password'" placeholder="••••••••">
              <template #prefix>
                <el-icon><Lock /></el-icon>
              </template>
              <template #suffix>
                <el-icon class="clickable" @click="showPwd = !showPwd"><View /></el-icon>
              </template>
            </el-input>
          </el-form-item>
          <el-form-item prop="captchaInput">
            <div class="captcha-row">
              <el-input v-model="form.captchaInput" placeholder="验证码" />
              <div class="captcha-box" @click="regenCaptcha">
                <span class="captcha-text">{{ captcha }}</span>
              </div>
            </div>
          </el-form-item>
          <el-form-item>
            <el-button type="primary" size="large" style="width: 100%" :loading="loading" @click="onLogin">登 录</el-button>
          </el-form-item>
        </el-form>
        <div class="actions">
          <el-button link>注册</el-button>
          <el-button link>忘记密码</el-button>
        </div>
      </el-card>
    </div>
  </div>
  
</template>

<script setup lang="ts">
import { reactive, ref, computed, onMounted } from 'vue'
import { ElMessage } from 'element-plus'
import { useRouter } from 'vue-router'
import { User, Lock, View } from '@element-plus/icons-vue'

const router = useRouter()

const formRef = ref()
const loading = ref(false)
const showPwd = ref(false)

const form = reactive({
  username: '',
  password: '',
  captchaInput: '',
})

const rules = {
  username: [{ required: true, message: '请输入用户名', trigger: 'blur' }],
  password: [{ required: true, message: '请输入密码', trigger: 'blur' }],
  captchaInput: [
    {
      validator: (_: unknown, value: string, cb: (error?: Error) => void) => {
        if (!value) return cb(new Error('请输入验证码'))
        if (value.toLowerCase() !== captcha.value.toLowerCase()) return cb(new Error('验证码不正确'))
        cb()
      },
      trigger: 'blur',
    },
  ],
}

const wallpapers = [
  'https://images.unsplash.com/photo-1501785888041-af3ef285b470?q=80&w=1920&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1491557345352-5929e343eb89?q=80&w=1920&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1482192596544-9eb780fc7f66?q=80&w=1920&auto=format&fit=crop',
]
const idx = ref(0)
const bing = ref(true)
const lang = ref<'zh' | 'en'>('zh')
const wallpaper = computed(() => {
  if (bing.value) return `https://source.unsplash.com/random/1920x1080?landscape&sig=${idx.value}`
  return wallpapers[idx.value % wallpapers.length]
})
const nextWallpaper = () => {
  idx.value += 1
}

const align = ref<'left' | 'center' | 'right'>('center')

const charset = 'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghjkmnpqrstuvwxyz2345678'
const captcha = ref('')
const gen = () => {
  let s = ''
  for (let i = 0; i < 4; i++) s += charset[Math.floor(Math.random() * charset.length)]
  return s
}
const regenCaptcha = () => {
  captcha.value = gen()
}
onMounted(() => regenCaptcha())

const onLogin = async () => {
  loading.value = true
  try {
    await formRef.value.validate()
    ElMessage.success('登录成功')
    router.push('/app/home/workbench')
  } catch (e) {
  } finally {
    loading.value = false
  }
}
</script>

<style scoped>
.login-bg {
  position: fixed;
  inset: 0;
  background-size: cover;
  background-position: center;
}
.login-bg::before {
  content: '';
  position: absolute;
  inset: 0;
  background: linear-gradient(180deg, rgba(255,255,255,0.35), rgba(255,255,255,0.5));
  backdrop-filter: blur(1px);
}
.topbar {
  position: absolute;
  inset: 16px 16px auto 16px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  z-index: 2;
}
.login-container {
  position: relative;
  z-index: 1;
  height: 100vh;
  display: flex;
  align-items: center;
  padding: 24px;
}
.align-left { justify-content: flex-start; }
.align-center { justify-content: center; }
.align-right { justify-content: flex-end; }
.login-card {
  width: 780px;
  max-width: 95vw;
  border-radius: 16px;
}
.login-title { text-align: left; margin-bottom: 12px; }
.login-title h2 { font-size: 32px; margin: 0; }
.login-title p { color: #666; margin: 8px 0 0; }
.captcha-row { display: flex; gap: 8px; align-items: center; }
.captcha-box {
  width: 160px;
  height: 44px;
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #f0f5ff;
  cursor: pointer;
}
.captcha-text { font-size: 22px; letter-spacing: 6px; user-select: none; }
.actions { display: flex; gap: 8px; justify-content: space-between; }
.clickable { cursor: pointer; }
</style>
