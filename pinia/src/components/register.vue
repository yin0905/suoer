<template>
  <div class="register">
    <a-form  @submit="submitRegister" class="registerContainer">
      <h3 class="registerTitle">注册</h3>
      <a-form-item label="用户名" has-feedback>
        <a-input
          placeholder="请输入用户名"
          v-model:value="username"
        />
      </a-form-item>
      <a-form-item label="密码" has-feedback>
        <a-input-password
          placeholder="请输入密码"
          v-model:value="password"
        />
      </a-form-item>
      <a-form-item>
        <span class="registertext" @click="login">
          <a>去登录</a>
        </span>
      </a-form-item>
      <a-form-item>
        <a-button type="primary" html-type="submit" block>注册</a-button>
      </a-form-item>
    </a-form>
  </div>
</template>

<script>
import { Form, Input, Button, InputPassword, message, FormItem } from 'ant-design-vue';
import { reactive,ref } from 'vue';
import { useRouter } from 'vue-router';

export default {
  name: "register",
  components: {
    'a-form': Form,
    'a-input': Input,
    'a-button': Button,
    'a-input-password': InputPassword,
    'a-form-item':FormItem
  },
 setup(){
  const router=useRouter()
  let username=ref('')
  let password=ref('')
    /* 登录组件跳转 */
    const login=()=>{
      router.push('/login')
    }
    /* 注册用户功能 */
    const submitRegister=()=>{
      let usersInfo1=reactive([]);
      if(window.sessionStorage.usersInfo)
      {
        usersInfo1 = JSON.parse(window.sessionStorage.usersInfo)
      } else {
        usersInfo1=[];
      }
      const user = {
        username: username.value,
        password: password.value,
      }
      let isExist=false;
      let i=ref(0);
      if(user.username==''||user.password=='') {
        message.error('请输入用户名和密码！')
      } else {
        for(i=0;i<usersInfo1.length;i++) {
          if(usersInfo1[i].username==user.username)
          {
            isExist=true;
            break;
          }
        }
        if (isExist) {
          message.error('该用户已存在，请重新输入！')
          username.value = ''
          password.value = ''
          return
        }
        usersInfo1.push(user)
        window.sessionStorage.usersInfo=JSON.stringify(usersInfo1)
        message.success('注册成功！')
        username.value = ''
        password.value= ''
        router.push('/login')
      }
    }
    return{
      username,password,login,submitRegister
    }
  }
}
</script>

<style scoped>
.register{
  display: flex;
  justify-content: center;
  align-items: center;
  height: 644px;
  background-image: url("../img/login.jpg");
  background-size: 100%;
}
.registerContainer{
  border-radius: 15px;
  background-clip: padding-box;
  opacity: 0.9;
  width: 350px;
  padding: 15px 35px 15px 35px;
  background: #ececec;
  border: 1px solid #eaeaea;
  box-shadow: 0 0 25px #fffa9d;
}
.registerTitle{
  margin: 0 auto 40px auto;
  text-align: center;
}
.registertext{
  float: right;
  color: #000000;
  text-decoration-line: none;
  cursor: pointer
}
</style>
