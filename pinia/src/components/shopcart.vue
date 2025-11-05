<template>
  <div>
    <div class="header">
      <div class="h-left">
        <span>我的购物车</span>
      </div>
      <div class="h-right">
        <span @click="home">商品首页</span>|
        <span @click="goto()">退出登录</span>
      </div>
    </div>

    <!-- 购物清单 -->
    <div class="title">
      <div class="p">购物清单</div>
      <div class="spxx">
        <div class="xx">
          <span>商品</span>
          <div class="right">
            <div>名称</div>
            <div>单价</div>
            <div>数量</div>
            <div>小计</div>
            <div>删除</div>
          </div>
        </div>
      </div>
      <!-- 每一个商品 -->
      <div class="spxx" v-for="(item,index) in list" :key="index">
        <div class="xx">
          <span><img :src="item.item.url" width="100px" height="100px"></span>
          <div class="right">
            <div>{{ item.item.name }}</div>
            <div>￥{{ item.item.price}}</div>
            <div>
             <InputNumber id="inputNumber" v-model:value="item.num" :min="1" :max="10" @change="val => changeNum1(item, val)"/>
            </div>
            <div>￥{{ item.item.price*item.num }}</div>
            <div class="delete" @click="del1(index)">删除</div>
          </div>
        </div>
      </div>

      <div class="bottom" style="float:right">
        <span>总计 <a class="a">{{ number }}份</a></span>
        <span>应付 <a class="a">{{ total }}元</a></span>
        <Button type="primary" @click="dels1">现在结算</Button>
      </div>
    </div>
    <Row class="top-xxx">
      <Col :span="8"><div></div></Col>
      <Col :span="7"><div></div></Col>
      <Col :span="4"><div></div></Col>
    </Row>
  </div> 
</template>

<script>
import { Checkbox, InputNumber, Button, Row, Col } from 'ant-design-vue';

import { useCart} from '@/store/cartstore';
import { useRouter } from 'vue-router';
import { storeToRefs } from 'pinia';
import {message, Modal } from 'ant-design-vue';
import axios from 'axios'
import Mock1 from 'mockjs'
import { ref } from 'vue'

export default {
  name: "shopcart",
  components:{
    Checkbox, InputNumber, Button, Row, Col
  },
  setup() {
    const router = useRouter();
    const usecart = useCart();
    const { carts, total, number } = storeToRefs(usecart);
    const { del , dels, changeNum } = usecart;
    // 创建响应式引用
    const num = ref(1); // 商品数量
    const price = ref(83); // 商品价格
    const list = carts; // 购物车数据
    // 向shop组件跳转的方法
    const home = () => {
      router.push('/shop');
    };
    // 退出登录事件
    const goto = () => {
      Modal.confirm({
        title: '提示',
        content: '是否退出登录？',
        okText: '确定',
        cancelText: '取消',
        type: 'warning',
        onOk() {
          // 用户点击确定按钮后的操作
          localStorage.setItem('loggined', false) // 修改为本地存储loggined为false
          message.success('退出成功!');
          router.push('/'); // 导航到首页
        },
        onCancel() {
          // 用户点击取消按钮后的操作
          message.info('取消退出');
        }
      });
    };
    // 删除商品事件
    const del1 = (index) => {
      Modal.confirm({
        title: '提示',
        content: '是否删除该商品？',
        okText: '确定',
        cancelText: '取消',
        type: 'warning',
        onOk() {
          // 用户点击确定按钮后的操作
          message.success('删除成功!');
          del(index);
        },
        onCancel() {
          // 用户点击取消按钮后的操作
          message.error('取消删除!');
        }
      });
    };
    // 结算商品事件
    const dels1 = () => {
      Modal.confirm({
        title: '提示',
        content: '是否结算全部商品？',
        okText: '确定',
        cancelText: '取消',
        type: 'warning',
        onOk() {
          // 用户点击确定按钮后的操作
          axios.post('payment').then(res => {
            if (res.data.data.message === '支付成功') {
              message.success("支付成功");
              dels(0); 
            } else {
              message.error("支付失败");
            }
          }).catch(err => {
            console.error(err);
            // 支付失败的处理逻辑
          });
        },
        onCancel() {
          // 用户点击取消按钮后的操作
          message.error('取消支付!');
        }
      });
    };

    Mock1.mock('payment', 'post', () => {
      const length = carts.value.length
      if (length === 0) {
        return {
          data: {
            message:'支付失败',
            paymentTime: Mock1.Random.now()
          }
        }
      }else{ 
        return {
          data: {
            message: '支付成功',
            paymentTime: Mock1.Random.now()
          }
        }
      }
    })

    const changeNum1 = (n) => {
      changeNum(n); 
    };

    return {
      num,
      price,
      list,
      total,
      number,
      home,
      goto,
      del1,
      dels1,
      changeNum1
    };
  },
}
</script>

<style scoped>
  /* 头部 */
  .header {
    box-sizing: border-box;
    height: 60px;
    width: 100%;
    /* padding: 100px; */
    padding: 0 100px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    background-color: #f08285;
    color: #fffdfd;
    font-size: 20px;
  }

  .h-left>span {
    margin: 0 10px;
    cursor: pointer;
    color: rgb(82, 173, 143);
    font-size: 33px;
    font-weight: 300px;
  }
  .h-right>span {
    margin: 0 10px;
    cursor: pointer;
  }

  .top-xxx{
    height: 70px;
    width: 100%;
      background: #f08285;
      color: #000000;
      display: flex;
      justify-content: center;
      align-items: flex-end;
    }
  .top{
    height: 70px;
    background: #f08285;
    color: #ffffff;
    text-align: center;
    display: flex;
    justify-content: center;
    align-items: center;
  }
  .title{
    margin: 90px;
    border: 1px solid #000;
    border-radius: 10px;
  }
  .p{
    padding: 20px 20px 10px 20px;
  }
  .spxx{
    padding: 5px 20px;
    font-size: 14px;
    display: flex;
    align-items: center;
    /* background: rgb(255, 188, 224); */
  }
  .xx{
    width: 100%;
    display: flex;
    justify-content: space-between;
  }
  .xx span{
    margin-left: 50px;
  }
  .right{
    display: flex;
    justify-content: center;
    align-items: center;
  }
  .right div{
    display: flex;
    justify-content: center;
    width: 150px;
    height: 40px;
  }
  .delete{
    color: #ff7957;
  }
  .youhui{
    padding: 10px 20px;
  }
  .youhui button{
    border-radius: 5px;
    margin-left: 10px;
  }
  .a{
    color: #ff7957;
  }
  .bottom{
    display: flex;
    justify-content: right;
    align-items: center;
    padding: 0 60px 20px 0;
  }
  .bottom span{
    margin-right: 20px;
  }
</style>
