<template>
  <div class="login">
    <a-form @submit="submitLogin" class="loginContainer">
      <h3 class="loginTitle">登录</h3>
      <a-form-item label="用户名">
        <a-input
          placeholder="请输入用户名"
          v-model:value="username"
        />
      </a-form-item>
      <a-form-item label="密码">
        <a-input-password
          placeholder="请输入密码"
          v-model:value="password"
        />
      </a-form-item>
      <a-form-item>
        <span class="logintext" @click="register">
          <a>去注册</a >
        </span>
      </a-form-item>
      <a-form-item>
        <a-checkbox v-model="checked" class="loginRemember">记住我</a-checkbox>
      </a-form-item>
      <a-form-item>
        <a-button type="primary" html-type="submit" block>登录</a-button>
      </a-form-item>
    </a-form>
  </div>
</template>

<script>
import { Form, Input, Button, Checkbox, InputPassword, FormItem } from 'ant-design-vue';

import axios from 'axios'
import Mock from 'mockjs'
import { message } from 'ant-design-vue'
import {ref} from 'vue'
import { useRouter } from 'vue-router';

export default {
  name: "login",
  components: {
    'a-form': Form,
    'a-input': Input,
    'a-button': Button,
    'a-checkbox': Checkbox,
    'a-input-password': InputPassword,
    'a-form-item': FormItem
  },
  setup(){
    const router=useRouter()
    let username=ref('')
    let password = ref('')
    const register=()=>{
      router.push('/register')
    }
    /* 登录功能 */
    const submitLogin=()=>{
      const acc = {
        user: username.value,
        pwd: password.value,
      }
      axios.post('login', {user: username.value, pwd: password.value
      }).then(res => {
        if (res.data.flag) {
          localStorage.setItem('loggined', true) // 修改为本地存储loggined为true
          message.success(res.data.msg);
          router.push('/shop');
        } else {
          message.error(res.data.msg);
          username.value = ''
          password.value = ''
        }
      }).catch(err => {
        console.log(err);
      })
    }
    return {username,password,register,submitLogin}
  }
}

// 模拟登录接口
Mock.mock('login', 'post', function (options) {
  const {user,pwd}= JSON.parse(options.body)
  const userlist = JSON.parse(sessionStorage.getItem('usersInfo'))
   if(user=='' || pwd==''){
    return {
      flag: false,
      msg: '请输入用户名和密码！'
    }
  } 
  if(userlist==null){
    return {
      flag: false,
      msg: '错误,该账户还未注册！'
    }
  }
  let existUser = false
  let existUsername = false
  let i=ref(0)
  for(i=0;i<userlist.length;i++)
  {
    if(userlist[i].username==user && userlist[i].password==pwd)
    {
      existUser=true;
      break;
    }
  }
  for(i=0;i<userlist.length;i++)
  {
    if(userlist[i].username==user)
    {
      existUsername=true;
      break;
    }
  }
  if (existUser) {
    return {
      flag: true,
      msg: '登录成功！'
    }
  } else {
    if(existUsername) {
      return {
        flag: false,
        msg: '输入的密码有误！'
      }      
    } else {
      return {
        flag: false,
        msg: '错误,该账户还未注册！'
      }       
    }
  }
})
</script>

<style scoped>
.login{
  display: flex;
  justify-content: center;
  align-items: center;
  height: 644px;
  background-image: url("../img/login.jpg");
  background-size: 100%;
}
.loginContainer{
  border-radius: 15px;
  background-clip: padding-box;
  opacity: 0.9;
  width: 350px;
  padding: 15px 35px 15px 35px;
  background: #ececec;
  border: 1px solid #eaeaea;
  box-shadow: 0 0 25px #fffa9d;
}
.loginTitle{
  margin: 0 auto 40px auto;
  text-align: center;
}
.logintext{
  float: right;
  color: x#000000;
  text-decoration-line: none;
  cursor: pointer;
}
.loginRemember{
  float: left;
  margin: 0 0 15px 0;
}
</style>
