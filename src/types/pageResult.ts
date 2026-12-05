export interface PageResult<T>{
  total:number
  pageSize:number
  totalPageNum:number
  pageNum:number
  list:T[]
}