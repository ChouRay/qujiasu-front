import request from '@/utils/request'
import { ProductCatalogMetadataVO, type ProductCatalogVO } from '@/types/product'

// 获取产品目录分类（含产品列表）
export function getProductCatelog() {
  return request<any, ProductCatalogVO[]>({
    url: '/api/product-catalog',
    method: 'GET'
  })
}


export function getProductMetadata( id: number) {
  return request<any, ProductCatalogMetadataVO>({
    url: `/api/product-metadata/${id}`,
    method: 'GET'
  })
}
