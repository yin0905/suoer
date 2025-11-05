import { defineStore } from "pinia";
import { reactive ,computed, ref} from "vue";

import bao1 from "/img/bao1.jpg"
import bao2 from "/img/bao2.jpg"
import bao3 from "/img/bao3.jpg"
import bao4 from "/img/bao4.jpg"
import xiao from "/img/xiao.jpg"
import xiao1 from "/img/xiao1.jpg"
import wink from "/img/wink.jpg"
import wink1 from "/img/wink1.jpg"
import chan from "/img/chan.jpg"
import ku from "/img/ku.jpg"

export const useCart=defineStore('cart',()=>{
  //商品数据
  const flag=1
  const shop = reactive([
    {
      id: 1,
      url: bao1,
      name: "小豆包",
      price: 58,
      belong: 1,
      description:"附有毛绒带 1 条，背带 1 条，包带 2 个扣环和内拉链口袋"
    },
    {
      id: 2,
      url: bao2,
      name: "中呆包",
      price: 78,
      belong: 1,
      description:"附有毛绒带 1 条，背带 1 条，包带 4 个扣环和内拉链口袋"
    },
    {
      id: 3,
      url: bao3,
      name: "大呆包",
      price: 108,
      belong: 1,
      description:"附有毛绒带 2 条，背带 2 条，包带 6 个扣环和内拉链口袋"
    },
    {
      id: 4,
      url: bao4,
      name: "帆布包",
      price: 50,
      belong: 1,
      description:"背带大货加宽，包带内拉链口袋"
    },

    {
      id: 5,
      url: xiao,
      name: "笑琑",
      price: 58,
      belong: 2,
      description:"可装骨架，外赠pv娃用奶嘴，娃用姓名牌，原配娃衣（1娃1份）"
    },
    {
      id: 6,
      url: xiao1,
      name: "笑琑（炸毛版）",
      price: 63,
      belong: 2,
      description:"可装骨架，外赠pv娃用奶嘴，娃用姓名牌，原配娃衣（1娃1份）"
    },
    {
      id: 7,
      url: wink,
      name: "wink琑",
      price: 58,
      belong: 2,
      description:"可装骨架，外赠pv娃用奶嘴，娃用姓名牌，原配娃衣（1娃1份）"
    },
    {
      id: 8,
      url: wink1,
      name: "wink琑（炸毛版）",
      price: 63,
      belong: 2,
      description:"可装骨架，外赠pv娃用奶嘴，娃用姓名牌，原配娃衣（1娃1份）"
    },
    {
      id: 9,
      url: chan,
      name: "馋琑",
      price: 58,
      belong: 2,
      description:"可装骨架，外赠pv娃用奶嘴，娃用姓名牌，原配娃衣（1娃1份）"
    },
    {
      id: 10,
      url: ku ,
      name: "哭琑",
      price: 58,
      belong: 2,
      description:"可装骨架，外赠pv娃用奶嘴，娃用姓名牌，原配娃衣（1娃1份）"
    },
  ])
  const getCart=()=>{
    if(sessionStorage.carts){
      return JSON.parse(sessionStorage.carts)
    }
    else  return []
  }
  const carts=reactive(getCart())
  // 总价
  const total=computed(()=>{
    let t=0
    carts.forEach(item => {
       t += item.item.price*item.num
    });
    return t;
  })
  //总数量
  const number=computed(()=>{
    let n = 0;
    carts.forEach(item => {
        n += item.num
    })
    return n    
  })
  // 添加商品
  const add=(item)=>{
    let flag = false;
    // 加购去重（通过id判断）
    carts.forEach(i => {
      if (i.item.id == item.id) {
        i.num++;
        flag = true;
      }
    })
    if (flag == false) {
      carts.push({
        num: 1, // 添加数量默认为1
        item, // 添加购物车商品数据
        ckd: false, // 添加复选框初始化状态为false
      })
    }
    console.log(carts)
    saveCart()
  }
  // 删除商品
  const del=(index)=>{
    carts.splice(index, 1)
    saveCart()
  }
  /* 改变购物车商品数目 */
  const changeNum=(index)=>{
    carts.num = index
    saveCart()
  }
  /* 结算商品 */
  const dels=(index)=>{
    carts.splice(index)
    saveCart()
  }
  const saveCart=()=>{
      sessionStorage.carts=JSON.stringify(carts)
  }
  return{shop,carts,total,number,add,del,changeNum,dels,/* pay, */saveCart}
})