<template>
  <div class="shop">
    <!-- 头部导航 -->
    <div class="header">
      <div class="h-left">
        <span>商品首页</span>
      </div>
      <div class="h-right">
        <span @click="shopcart">购物车</span>|
        <span @click="goto">退出登录</span>
      </div>
    </div>

    <div class="search">
      <div class="s-left">
      </div>
      <div class="w">
        <span></span>
      </div>
      <div class="s-right">
        <a-input-search v-model:value="mysearch" placeholder="请输入关键词" @search="toSearch()" class="input-with-select" style="width:400px;"/>
      </div>
    </div>

    <!-- 分类选择 -->
    <div class="choice">
      <!-- 全部分类 -->
      <div class="title">
        <span>全部分类：</span>
        <span class="span" @click="change1(index),filtershops(item.id)" :class="{change:index == indexOf1}"
          v-for="(item,index) in type" :key="index">{{item.name}}</span>
      </div>
      <!-- 排序方式 -->
      <div class="title">
        <span>排序方式：</span>
        <span class="span" @click="change2(index),filtershops1(index)" :class="{change:index == indexOf2}"
          :key="item.index" v-for="(item,index) in sort">{{item}}</span>
      </div>
    </div>

    <a-divider></a-divider>

    <div>
      <a-row :gutter="24" class="row" style="box-sizing:border-box;margin:0 35px;">
        <div v-for="item in shops" :key="item.id">
          <a-col :span="24" class="col">
            <div class="grid-content bg-purple col-bc">
              <img :src="item.url" disabled/>
              <div class="price">
                <div>{{item.name}}</div>
                <span>￥{{item.price}}</span>
                <div>
                  <router-link :to="{name: 'shopdetail', params: {id: JSON.stringify(item)}}">商品详情</router-link>
                  <span>&nbsp;&nbsp;&nbsp;</span>
                  <a-button @click="add1(item)" size="small" danger >添加购物车</a-button>
                </div>
              </div>
            </div>
          </a-col>
        </div>
      </a-row>
      <a-row class="top-x">
        <a-col :span="8"><div></div></a-col>
        <a-col :span="7"><div></div></a-col>
        <a-col :span="4"><div></div></a-col>
      </a-row>
    </div>
  </div>
</template>
  
<script>
import { Input, Button, Row, Col, Divider, InputSearch } from 'ant-design-vue';

import { useCart } from '@/store/cartstore';
import { RouterLink, useRouter } from 'vue-router';
import { storeToRefs } from 'pinia';
import { message, Modal } from 'ant-design-vue';
import axios from 'axios'
import Mock from 'mockjs'
import { ref, reactive,watchEffect,onMounted,onBeforeMount } from 'vue'

export default {
  name: "shop",
  components: {
    'a-input':Input, 
    'a-button':Button, 
    'a-row':Row, 
    'a-col':Col, 
    'a-divider':Divider,
    'a-rount-link':RouterLink,
    'a-input-search':InputSearch,
  },
  setup() {
    // 引入路由
    const router = useRouter(); 
    const cartStore = useCart();
    const { shop } = storeToRefs(cartStore);
    const { add } = cartStore;
    // 响应式引用
    /* 判断显示第几个系列 */
    const indexOf1 = ref(0);
    /* 判断显示第几个排序 */
    const indexOf2 = ref(0);
    const mysearch = ref('');
    const activeIndex = ref('0');
    /* 商品分类 */
    const type = ref([
      {
        id: 0,
        name: "全部"
      },
      {
        id: 1,
        name: "琑包"
      },
      {
        id: 2,
        name: "琑娃"
      }
    ]);
    /* 排序分类 */
    const sort = ref(["全部", "价格"]);
    /* 商品列表 */
    const shops = ref([]);
    let searchshops = ref([]);

    // 改变系列的索引
    const change1 = (index) => {
      indexOf1.value = index;
    };
    /* 更改所选的排序索引 */
    const change2 = (index) => {
      indexOf2.value = index;
    };
    /* 退出登录功能 */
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
    /* 向shopcart组件跳转 */
    const shopcart = () => {
      router.push('/shopcart');
    };
    /* 搜索商品 */
    const toSearch = () => {
      if (mysearch.value === '') {
        message.info( '请输入关键词再搜索哟！');
      } else {
        axios({
          url:'getbbb',
          method:'post',
          data:mysearch.value,
        }).then((res) => { 
          console.log(shops)
        })
      }
    };
    Mock.mock('getbbb', 'post', function (options) {
      const a=JSON.stringify(options.body)
        const account = JSON.parse(a)
        searchshops = shop.value.filter(item => {
          return item.name.includes(account)
        }
      ) 
      shops.value.splice(0,shops.value.length)
      shops.value.push(...searchshops)
      shops.value.forEach(obj => {
        console.log(obj); // 输出整个对象
      });
      return account
    })
    /* 获取商品列表 */
    const fetchProducts = () => {
      axios.get('getbbb')
        .then(response => {
          console.log('111'+response.data)
        })
        .catch(error => {
          console.error('Error fetching products:', error);
        });
    };
    /* 处理选择的事件 */
    const handleSelect = (key, keyPath) => {
      console.log(key, keyPath);
    };
    const mysort = (i) => { //  a[i] - b[i]为正序，倒叙为  b[i] - a[i]
      return function(a, b) {
        return a[i] - b[i];
      };
    };    
    /* 过滤筛选所选的商品 */
    const filtershops = (id) => {
      if (id === 0) {
        shops.value.splice(0,shops.value.length);
        shops.value.slice(0);
        shops.value.push(...shop.value);
      } else {
        /* 通过换系列来筛选商品 */
        const res = shop.value.filter(item => item.belong === id);
        shops.value.splice(0, shops.value.length, ...res);
      }
    };
    // 过滤筛选排序
    const filtershops1 = (index) => {
      /* 如果是首次加载 */
      if (index === 0) {
        shops.value.splice(0, shops.value.length, ...shop.value.slice(0,shops.value.length));
      }
      if (index === 1) {
        shops.value.sort(mysort("price"));
      }
    };
    /* 添加购物车 */
    const add1 = (item) => {
      const logged = localStorage.getItem('loggined') === 'true';
      if (logged) {
        add(item);
        message.success("添加购物车成功");
      } else {
        message.error("添加购物车失败");
      }
    };

    // 监听shops的变化，可能需要根据实际情况调整
    watchEffect(() => {
      console.log('shops updated:', shops.value);
    });
    // 在组件挂载时获取商品列表
    fetchProducts();
    // 在组件挂载后获取商品数据
    onMounted(fetchProducts);
    // 在组件挂载之前执行的操作
    onBeforeMount(() => {
      fetchProducts();
    });    
    // 在组件挂载后执行的操作
    onMounted(() => {
      filtershops(0);
      filtershops1(0);
    });
    
    return {
      indexOf1,
      indexOf2,
      mysearch,
      activeIndex,
      type,
      sort,
      shops,
      searchshops,
      change1,
      change2,
      goto,
      shopcart,
      toSearch,
      fetchProducts,
      handleSelect,
      mysort,
      filtershops,
      filtershops1,
      add1
    };
  },
};
</script>
  
<style scoped>
  .top-x{
      height: 70px;
      background: #f08285;
      color: #000000;
      display: flex;
      justify-content: center;
      align-items: center;
    }
  .w {
      height: 60px;
      width: 100%;
  }

  .shop {
    background: rgb(255, 249, 252);
    box-sizing: border-box;
  }

  .top {
    height: 70px;
    background: #f08285;
    color: #ffffff;
    text-align: center;
    display: flex;
    justify-content: center;
    align-items: center;
  }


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

  /* 搜索 */
  .search {
    height: 100px;
    width: 100%;
    box-sizing: border-box;
    padding: 0 100px;
    display: flex;
    align-items: center;
    justify-content: space-between;
  }

  .s-left>img {
    width: 150px;
  }

  .choice {
    padding: 40px 0 20px 30px;
  }

  .title {
    margin-top: 10px;
  }

  .span {
    border: 1px solid #ffffff;
    margin-right: 20px;
    padding: 2px 10px;
    border-radius: 5px;
    cursor: pointer;
  }

  /* 分类图标背景颜色 */
  .change {
    background: #f08285;
  }

  .col {
    display: flex;
    align-items: center;
    justify-content: center;
    margin-bottom: 20px;
  }

  .col img {
    border-radius: 10px;
    width: 250px;
    height: 250px;
    margin-top: 10px;
  }

  .col-bc {
    background: #ffffff;
    border: 1px solid #e3e3e3;
    border-radius: 10px;
  }

  .col-bc:hover {
    border: 1px solid rgb(252, 136, 136);
    box-shadow: 0 0 20px rgb(252, 136, 136);
  }

  .price {
    text-align: center;
    margin-bottom: 20px;
  }

  .price span {
    color: #ffaa7f;
  }

  .swiper-container {
    width: 100%; /* 或100% */
    height: 600px; /* 一个确定的高度 */
  }

  .swiper-wrapper {
    width: 100%; /* 与容器宽度一致 */
    height: 500px; /* 与容器高度一致 */
    /* 其他样式 */
  }
  .swiper-slide {
    text-align: center;
    font-size: 18px;
    background: #fff;
    display: flex;
    justify-content: center;
    align-items: center;
  }
  .swiper-slide>img {
    height: 450px;
    width: 100%;
  }
  .swiper-pagination {
    height: 100px;
    width: 100%;
  }

  .copyright {
    width: 100%;
    height: 300px;
    background-color: #f08285;
  }
</style>