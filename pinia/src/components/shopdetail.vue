<template>
    <div class="shop-detail">
      <Card>
        <div v-if="product">
          <h2>{{ product.name }}</h2>
          <img :src="product.url" alt="Product Image" disabled/>
          <p>价格: ￥{{ product.price }}</p>
          <p>描述: {{ product.description }}</p>
          <div class="btn">
            <Button @click="add1(product)" size="small" danger plain>添加购物车</Button>
            <span>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</span>
            <Button @click="back()" size="small" danger >返回</Button>
          </div>      
        </div>
        <div v-else>
          <p>商品不存在或加载中...</p >
            <Button @click="back()" size="large" danger >返回</Button>
        </div>
      </Card>
    </div>
  </template>
  
<script>
import { Card, Image, Button } from 'ant-design-vue';
import { ref } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { useCart } from '@/store/cartstore';
import { message } from 'ant-design-vue';

  export default {
    name: 'shopdetail',
    components: {
      Card,
      Image,
      Button,
    },
    setup() {
      const route = useRoute();
      const router=useRouter()
      const cartStore = useCart();
      const { add } = cartStore;
      console.log(route.params.id)
      const param = ref(route.params.id)
      const product = JSON.parse(param.value)
      console.log(product)

      const add1 = (item) => {
        const logged = localStorage.getItem('loggined') === 'true';
        if (logged) {
          add(item);
          message.success("添加购物车成功");
        } else {
          message.error("添加购物车失败");
        }
      };
      const back = () => {
        const logged = localStorage.getItem('loggined') === 'true';
        if(logged) {
          router.push("/shop");
        } else {
          router.push("/home");
        }
      };

      return {
        product,
        add1,
        back,
      };
    },
  };
  </script>
  
  <style scoped>
  .shop-detail {
    max-width: 800px;
    margin: 0 auto;
    padding: 10px;
  }
  
  .btn {
    text-align: center;
  }
  
  h2 {
    color: #333;
    text-align: center;
    font-size: 26px;
    margin-top: 0px;
    margin-bottom: 20px;
    padding: 3px;
    background-color: #e7d5a7;
    border-radius: 3px;
    box-shadow: 0 0 20px #ead7a8;
  }
  
  p {
    color: #666;
    line-height: 1.5;
  }
  
  img {
    max-width: 100%;
    height: auto;
    margin-bottom: 20px;
  }
  </style>