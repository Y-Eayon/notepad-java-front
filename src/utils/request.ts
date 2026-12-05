import axios, { type AxiosRequestConfig } from "axios";


//此处为axios的全局配置，其他的用到axios请求的实例直接导入使用request.即可生效设置
const request = axios.create(
  {
    timeout:5000,
    //默认请求携带cookie
    withCredentials:true
  }
) 

//拦截器，因为后端即使有异常也会正常返回，只能通过返回数据的status字段判断是否有异常
//上述表述不完全正确
//因为我后端使用了@ResponseStatus注解，导致如果有错误会传真实状态码
//所以有异常返回的状态码就真的不是200
request.interceptors.response.use(

//(response)=>{}等效于function(response){}
(response)=>{
  const res  = response.data 
  if(res.status === 200){
    //剥离一层，直接给所有请求返回数据本身
    return res.result
  }else{
    //如果状态码为200但确实有异常，则手动抛出错误让其catch到
    return Promise.reject(new Error(res.message))
  }
},
(error)=>{
  //如果没有正常返回则此处手动报错
  return Promise.reject(new Error(error.response.data.message))
}

)

//此处意识到ts更符合主流的开发技术，于是改用ts
//但是ts有特点，所有变量必须声明其类型，赋值也会进行类型校验
//但是向后端发送的请求获取的结果并不一致，可能会是空，可能是对象，也可能会是字符串类型
//直接使用request发送请求的返回值就是any，因为前文提到并不确定
//但是这样的返回值不能被赋值给变量因为类型不明确
//于是要对返回的结果进行处理，让它拥有明确的类型
//参考java里的泛型
export function http<T = any>(config: AxiosRequestConfig):Promise<T>{
  return request(config) as unknown as Promise<T>
}



//没有导出的语句别的文件就无法使用
export default request