import request, { http } from "@/utils/request";
import { defineStore } from "pinia";
import { ref } from "vue";


//此处的exprot等价于结尾写一句 export default useUserStore。
export const useUserStore = defineStore('user', () => {
  //存数据，初始为空
  const nickname = ref('')

  //设置方法
  //设置nickname
  function setNickname(name:string) {
    nickname.value=name
  }

  //获取nickname
    async function getAndSetNickname() {
    try {
      const res = await http<string>({url:'/user',method:'get'})
      nickname.value = res
      return true
    } catch (error) {
      return false
    }
  }


  //清空Nickname
  function clearNickname() {
    nickname.value = ''
  }

  return {
    nickname,
    setNickname,
    getAndSetNickname,
    clearNickname
  }


})