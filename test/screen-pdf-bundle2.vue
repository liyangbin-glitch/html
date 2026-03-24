<template>
  <div class="order-wrapper">
    <store-header />
    <Order :product="product" :productName="$t('order.bundle.filmage.title')" :slogan="$t('order.bundle.filmage.key')"
      :note="$t('order.bundle.filmage.des')" :unitPrice="unitPrice" :cnUnitPrice="cnUnitPrice"
      :oriUnitPrice="oriUnitPrice" :cnOriUnitPrice="cnOriUnitPrice" :nowPrice="nowPrice" :cnNowPrice="cnNowPrice"
      :nowOriPrice="nowOriPrice" :cnNowOriPrice="cnNowOriPrice" :couponPrice="couponPrice"
      :couponDiscount="couponDiscount" :onSale="onSale" :appCode="app_code_mac" :productCode="productCode" :team="false"
      :userNum="1" :isBundle="2" @handleEmit="handleEmit" />
  </div>
</template>

<script setup lang="ts">
import { pdf_order_back_to_school_two } from '~/seo'
import StoreHeader from '~/components/store/StoreHeader.vue'
import Order from '~/components/store/Order.vue'

const $config = useRuntimeConfig().public
const i18n = useI18n()
const localHref = useLocalPath()
const route = useRoute()

const app_code_windows = $config.app_code_windows
const productCode = ref('com.brother.pdfreaderpro.mac.product_3+com.filmage.screen.mac')
const couponDiscount = ref<any>(null)
const couponPrice = ref(0)
const product = ref('PDF Reader Pro for Mac (with PDF to Office)')
const app_code_mac = $config.app_code_mac

const onSale = ref(true)

const unitPrice = ref(onSale.value ? 49.98 : 109.98)
const cnUnitPrice = ref(onSale.value ? 318 : 707)
const oriUnitPrice = ref(109.98)
const cnOriUnitPrice = ref(707)

const nowPrice = ref(onSale.value ? 49.98 : 109.98)
const cnNowPrice = ref(onSale.value ? 318 : 707)
const nowOriPrice = ref(109.98)
const cnNowOriPrice = ref(707)

// let title = pdf_order_back_to_school_two.title
// let description = pdf_order_back_to_school_two.description
// let keywords = pdf_order_back_to_school_two.keywords
// if (i18n.locale.value === 'zh-cn') {
//   title = pdf_order_back_to_school_two.cn.title
//   description = pdf_order_back_to_school_two.cn.description
//   keywords = pdf_order_back_to_school_two.cn.keywords
// }
const title = pdf_order_back_to_school_two[i18n.locale.value].title
const keywords = pdf_order_back_to_school_two[i18n.locale.value].keywords
const description = pdf_order_back_to_school_two[i18n.locale.value].description

const SeoHeader = useLanSeoHeader(title, description, keywords)
useHead(SeoHeader)
useHead({
  script: [
    {
      src: 'https://www.paypalobjects.com/api/checkout.js',
      defer: true
    },
    {
      hid: 'Paddle',
      src: 'https://cdn.paddle.com/paddle/paddle.js',
      defer: true
    }
  ]
})
const handleEmit = (name: string, val: any) => {
  switch (name) {
    case 'nowPrice':
      nowPrice.value = val
      break
    case 'cnNowPrice':
      cnNowPrice.value = val
      break
    case 'nowOriPrice':
      nowOriPrice.value = val
      break
    case 'cnNowOriPrice':
      cnNowOriPrice.value = val
      break
    case 'couponPrice':
      couponPrice.value = val
      break
    case 'couponDiscount':
      couponDiscount.value = val
      break
    default:
      break
  }
}
</script>
