<template>
  <div class="store-wrapper">
    <Header :store="true" :mode="mode" @menuShow="handleMenu" :isWindows="platform.isWindows || platform.isAndroid" />
    <div class="store-content">
      <!-- 个人 -->
      <div :class="{ 'individual-switch': mode === 'individual' }">
        <!-- 头部 -->
        <SwitchProduct :mode="mode" @command="changeMode($event)"></SwitchProduct>
      </div>
      <!-- <Esign v-show="mode === 'esign'" :productCodeMapping="productCodeMapping" /> -->
      <div v-show="mode !== 'esign'">
        <div :class="{ 'individual-container': mode === 'individual' }">
          <!-- <ProSwitch :mode="mode" @command="changeMode" /> -->
          <!-- pc个人 -->
          <div v-show="mode === 'individual'">
            <img class="store_left" src="/images/friday/store/store_left.png" alt="store_left">
            <img class="store_right" src="/images/friday/store/store_right.png" alt="store_right">
            <!-- 价格卡片 -->
            <IndividualCard :onPermanentSale="onPermanentSale" :isShowIsUseCoupon="mode === 'individual'"
              :productCodeMapping="productCodeMapping" :coupon_code="coupon_code" />
          </div>
          <!-- 教育 -->
          <div v-if="mode === 'education'">
            <!-- 教育价格卡片 -->
            <EduCard @goToOrder="goToOrder" :productCodeMapping="productCodeMapping" />
            <!-- 教育邮箱框 -->
            <EduModal :modalShow="modalShow" :product="product" @eduModalStatus="modalShow = false" />
          </div>
        </div>
        <!-- 比较表 -->
        <Compare :onPermanentSale="onPermanentSale && mode === 'individual'" :mode="mode" @goToOrder="goToOrder"
          :productCodeMapping="productCodeMapping" @changeDialogRecommend="dialogRecommend = true"
          :coupon_code="coupon_code" />
        <!-- 奖章 -->
        <Awards />
        <!-- 底部faq -->
        <div ref="faq">
          <StoreFaq :mode="mode" :isWindows="platform.isWindows || platform.isAndroid" />
        </div>
      </div>
      <!-- 立即使用 -->
      <GetProduct :isWindows="platform.isWindows || platform.isAndroid" :isMac="platform.isMac || platform.isIOS" />
    </div>
    <Footer :showLang="true" :enableGifDialog="false" />
    <ProductNotAllow :dialogVisible="showProductNotAllow" :isPermanentBuy="isPermanentBuy"
      :isSubscription="isSubscription" @closeDialog="closeProductNotAllow" />
  </div>
</template>

<script setup lang="ts">
import { pdf_store } from '~/seo'
import { storePageSchema } from '~/utils/schemaJson'
import Header from '~/components/common/Header.vue'
import Footer from '~/components/common/Footer.vue'
import SwitchProduct from '~/components/store/SwitchProduct.vue'
import StoreFaq from '~/components/store/mac/StoreFaq.vue'
import GetProduct from '~/components/GetProduct.vue'
import IndividualCard from '~/components/store/IndividualCard.vue'
import Compare from '~/components/store/Compare.vue'
import ProductNotAllow from '~/components/store/ProductNotAllow.vue'
import Awards from '~/components/homepage/Awards.vue'
// 教育
import EduModal from '~/components/store/EduModal.vue'
import EduCard from '~/components/store/EduCard.vue'
// 签署
// import Esign from '~/components/store/esign/Index.vue'
// import ProSwitch from '~/components/store/ProSwitch.vue'

const route = useRoute()
const i18n = useI18n()

defineI18nRoute({
  locales: ['zh-cn', 'en', 'zh-tw', 'de', 'ru', 'id', 'fr', 'ja', 'ko', 'es']
})
const platform = usePlatform()
let title = pdf_store[i18n.locale.value].title
let description = pdf_store[i18n.locale.value].description
const SeoHeader = useLanSeoHeader(title, description, '')
useHead(SeoHeader)
useHead({
  script: [
    {
      type: 'application/ld+json',
      tagPosition: 'bodyClose',
      innerHTML: storePageSchema
    }
  ]
})

const userCookie = useCookie('pro_user') as Ref<Record<string, string> | undefined>
const coupon_code = ''
const GetNewProductInfo = await useGetNewProduct(userCookie?.value?.id, coupon_code, 1, 0)
const productCodeMapping = ref(GetNewProductInfo.productCodeMapping)

const onPermanentSale = ref(true)
const menuShow = ref(false)
const mode = ref('individual')

let queryMode = route.query.mode
switch (queryMode) {
  case 'edu':
    mode.value = 'education'
    break
  // case 'esign':
  //   mode.value = 'esign'
  //   break
}

const changeMode = (modes: string) => {
  mode.value = modes
}
const handleMenu = (menuShows: any) => {
  menuShow.value = menuShows
}
// 教育
const product = ref('')
const modalShow = ref(false)

const showEduModal = (products: string) => {
  modalShow.value = true
  product.value = products
}

const isPermanentBuy = ref(false)
const isSubscription = ref(false)
const showProductNotAllow = ref(false)
// 跳转
const goToOrder = (codeValue: string) => {
  showEduModal(codeValue)
}
const closeProductNotAllow = () => {
  isPermanentBuy.value = false
  isSubscription.value = false
  showProductNotAllow.value = false
}


const dialogRecommend = ref(false)

</script>

<style lang="scss" scoped>
.store-wrapper {
  font-family: "Ubuntu", "Helvetica", Arial, "PingFang-SC-Regular", "ArialMT", "微软雅黑", "Microsoft YaHei", "Helvetica Neue", Helvetica, sans-serif;

  :deep(header) {
    position: relative;
  }

  .store-content {
    text-align: center;
  }

  @media screen and (max-width: 929px) {
    :deep(header) {
      position: fixed;
    }
  }
}

@keyframes shake-horizontal {
  0% {
    transform: rotateZ(0deg);
  }

  25% {
    transform: rotateZ(3deg);
  }

  50% {
    transform: rotateZ(0deg);
  }

  75% {
    transform: rotateZ(-3deg);
  }

  100% {
    transform: rotateZ(0deg);
  }
}
:deep(.individual-container) {
  position: relative;
  overflow: hidden;
  background: linear-gradient(180deg, #1C1301 0%, #080467 100%);

  .store_left {
    position: absolute;
    left: 10%;
    top: 50%;
    transform: translate(-50%, -50%);
  }

  .store_right {
    position: absolute;
    right: 15%;
    top: 50%;
    transform: translate(50%, -50%);
  }
}

:deep(.individual-switch) {
  .store-top-banner {
    background: linear-gradient(180deg, #08247A 0%, #1C1301 100%);

    .title {
      color: #FFFFFF;
      position: relative;
      display: inline-flex;
      margin: 0 20px 0px;

      .happy {
        display: block;
        width: 88px;
        position: absolute;
        top: 10px;
        left: -150px;
      }

      .store_icon {
        display: block;
        width: 64px;
        animation: shake-horizontal 0.4s ease-out infinite;
      }

      .AI {
        display: block;
        width: 88px;
        position: absolute;
        top: 0;
        right: -150px;
      }
    }

    .inline-br {
      display: block;
    }

    .banner-desc {
      color: #FFFFFFCC;
      position: relative;
      display: inline-block;
    }

    .product {

      .tab {
        color: #FFFFFF;
      }

      .active {
        color: #FFFFFF;

        &::after {
          background: #8E00FF;
        }
      }
    }
  }
}

@media screen and (max-width: 929px) {
  :deep(.individual-container) {
    position: relative;
    overflow: hidden;
    background: linear-gradient(180deg, #1C1301 0%, #080467 100%);

    .store_left {
      display: none;
    }

    .store_right {
      display: none;
    }
  }

  :deep(.individual-switch) {
    .store-top-banner {

      .title {
      align-items: center;

        .store_icon {
          width: 40px;
          margin-right: 4px;
        }
        .happy,
        .AI{
          display: none;
        }
      }

      .banner-desc {
        .AI {
          display: none;
        }
      }
    }
  }
}
</style>
