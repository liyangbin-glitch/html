<template>
  <div class="header-container">
    <div class="container">
      <div class="header">
        <!-- 倒计时 -->
        <div v-if="activeShow && isShowIsUseCoupon" class="countdown">
          <div class="countdown-title">{{ $t('nowStore.card.activity.countdown.title') }}</div>
          <div class="countdown-cards">
            <div class="countdown-card">
              <div class="countdown-time">{{ days }}</div>
              {{ $t('nowStore.card.activity.countdown.day') }}
            </div>
            <div class="countdown-dot">:</div>
            <div class="countdown-card">
              <div class="countdown-time">{{ hours }}</div>
              {{ $t('nowStore.card.activity.countdown.hour') }}
            </div>
            <div class="countdown-dot">:</div>
            <div class="countdown-card">
              <div class="countdown-time">{{ minutes }}</div>
              {{ $t('nowStore.card.activity.countdown.min') }}
            </div>
            <div class="countdown-dot">:</div>
            <div class="countdown-card">
              <div class="countdown-time">{{ seconds }}</div>
              {{ $t('nowStore.card.activity.countdown.sec') }}
            </div>
          </div>
        </div>
        <div v-if="productCodeMapping.isOnly" class="pricing-only" :class="{ 'only-off': onPermanentSale }">
          <div class="only-card">
            <div v-if="onPermanentSale" class="popular-icon popular-active-tip">
              <EduStar /><span>{{ $t('nowStore.card.activity.subject') }}</span>
            </div>
            <div class="only-info">
              <div class="only-title">{{ productMapping[permanentCode].storeTitle }}</div>
              <div class="only-des">{{ $t('nowStore.card.permanent.desc') }}</div>
              <div class="only-platform-container">
                <div class="only-platform">
                  <MacLogo v-if="productCodeMapping[permanentCode]?.platforms?.toLowerCase().indexOf('mac') !== -1" />
                  <WindowsLogo
                    v-if="productCodeMapping[permanentCode]?.platforms?.toLowerCase().indexOf('windows') !== -1" />
                  <IosLogo v-if="productCodeMapping[permanentCode]?.platforms?.toLowerCase().indexOf('ios') !== -1" />
                  <AndroidLogo
                    v-if="productCodeMapping[permanentCode]?.platforms?.toLowerCase().indexOf('android') !== -1" />
                </div>
                <div class="only-devices font-500">
                  {{ $t('nowStore.card.devices[0]') }}{{ productCodeMapping[permanentCode].maxDeviceNum }}{{
                    $t('nowStore.card.devices[2]') }}
                </div>
              </div>
              <div class="only-nota">
                <Gift />
                <span>{{ $t('nowStore.card.permanent.send') }}</span>
              </div>
            </div>
            <div class="only-buy">
              <div class="only-number-container">
                <div class="before-price"
                  :class="{ 'before-coupon-show': (isUseCoupon || !productCodeMapping[permanentCode]?.displayPrice) }">
                  <div class="before-price-number only-number">
                    {{ $t('nowStore.card.priceIcon') }}<span>{{ allPrice.permanentPrice }}</span>
                  </div>
                </div>
                <div class="really-price"
                  :class="{ 'really-coupon-show': (isUseCoupon || !productCodeMapping[permanentCode]?.displayPrice) }">
                  <div class="only-number">
                    <div class="number">
                      <div class="only-tip-discount" v-if="productCodeMapping[permanentCode]?.displayPrice">
                        <span>{{ $t('nowStore.card.activity.15') }}</span>{{ $t('nowStore.card.activity.offIcon') }}
                      </div>
                      <span class="number-price">
                        {{ $t('nowStore.card.priceIcon') }}<span>{{ allPrice.permanentDiscountPrice }}</span>
                      </span>
                    </div>
                  </div>
                  <div class="only-discount" v-if="productCodeMapping[permanentCode]?.displayPrice">
                    {{ $t('nowStore.card.priceIcon') }}<span>{{ allPrice.permanentPrice }}</span>
                  </div>
                </div>
              </div>
              <div class="only-year">{{ $t('nowStore.card.permanent.year') }}</div>
              <div class="only-tax">
                {{ $t('nowStore.card.permanent.tax') }}
              </div>
              <a :href="localHref('/store/checkout?code=advanced-permanent&coupon_code=' + coupon_code)"
                class="only-button">
                <div class="pricing-button-send">
                  <img src="/images/friday/store/gift.png" alt="gift">
                </div>
                <div class="pricing-button-container">
                  {{ getButtonText(productCodeMapping[permanentCode]?.typeOfPurchase!, false) }}
                </div>
              </a>
              <div class="only-safe">
                <Safe />{{ $t('nowStore.card.permanent.safe') }}
              </div>
            </div>
          </div>
        </div>
        <!-- 价格卡片 -->
        <div v-else class="pricing pricing-individual">
          <!-- 标准 -->
          <!-- :class="{ 'standard-off': onPermanentSale }" -->
          <div v-show="productCodeMapping[standardCode]?.isPossibleToPurchase === 1" class="card-container standard">
            <div class="card">
              <div class="pricing-title">{{ productMapping[standardCode].storeTitle }}</div>
              <div class="pricing-des">{{ $t('nowStore.card.standard.desc') }}</div>
              <div class="price-platform-container">
                <div class="price-platform">
                  <MacLogo v-if="productCodeMapping[standardCode]?.platforms?.toLowerCase().indexOf('mac') !== -1" />
                  <WindowsLogo
                    v-if="productCodeMapping[standardCode]?.platforms?.toLowerCase().indexOf('windows') !== -1" />
                  <IosLogo v-if="productCodeMapping[standardCode]?.platforms?.toLowerCase().indexOf('ios') !== -1" />
                  <AndroidLogo
                    v-if="productCodeMapping[standardCode]?.platforms?.toLowerCase().indexOf('android') !== -1" />
                </div>
                <div class="price-devices font-500">
                  {{ $t('nowStore.card.devices[0]') }}{{
                    productCodeMapping[standardCode].maxDeviceNum
                  }}{{ $t('nowStore.card.devices[1]') }}
                </div>
              </div>
              <div class="pricing-number-container">
                <div class="before-price"
                  :class="{ 'before-coupon-show': (isUseCoupon || !productCodeMapping[standardCode]?.displayPrice) }">
                  <div class="before-price-number pricing-number">
                    <div class="pricing-discount" v-if="productCodeMapping[standardCode]?.displayPrice">
                      {{ $t('nowStore.card.activity.5') }}{{ $t('nowStore.card.activity.offIcon') }}
                    </div>
                    {{ $t('nowStore.card.priceIcon') }}<span>{{ $t('nowStore.card.activity.stand_47') }}</span>
                  </div>
                  <div class="price-discount" v-if="productCodeMapping[standardCode]?.displayPrice">
                    {{ $t('nowStore.card.priceIcon') }}<span>{{ allPrice.standardPrice }}</span>{{
                      $t('nowStore.card.activity.yr') }}
                  </div>
                </div>
                <div class="really-price"
                  :class="{ 'really-coupon-show': (isUseCoupon || !productCodeMapping[standardCode]?.displayPrice) }">
                  <div class="pricing-number">
                    <div class="number">
                      <div class="pricing-discount" v-if="productCodeMapping[standardCode]?.displayPrice">
                        <span>{{ $t('nowStore.card.activity.5') }}</span>{{ $t('nowStore.card.activity.offIcon') }}
                      </div>
                      <span class="number-price">
                        {{ $t('nowStore.card.priceIcon') }}<span>{{ allPrice.standardDiscountPrice }}</span>
                      </span>
                    </div>
                  </div>
                  <div class="price-discount" v-if="productCodeMapping[standardCode]?.displayPrice">
                    {{ $t('nowStore.card.priceIcon') }}<span>{{ allPrice.standardPrice }}</span>{{
                      $t('nowStore.card.activity.yr') }}
                  </div>
                </div>
              </div>
              <div class="price-year" v-if="!productCodeMapping[standardCode]?.displayPrice">
                {{ $t('nowStore.card.activity.permanentYear[0]') }}{{ $t('nowStore.card.priceIcon')
                }}<span>{{ allPrice.standardPrice }}</span>{{ $t('nowStore.card.activity.permanentYear[1]') }}
              </div>
              <div class="price-year" v-else>{{ $t('nowStore.card.activity.year[0]') }}{{
                $t('nowStore.card.priceIcon')
              }}<span>{{ allPrice.standardPrice }}</span>{{ $t('nowStore.card.activity.year[1]') }}
              </div>
              <div class="pricing-tax">
                {{ $t('nowStore.card.standard.tax') }}
              </div>
              <a :href="localHref('/store/checkout?code=standard-annual-subscription&coupon_code=' + coupon_code)"
                class="pricing-button">
                {{ getButtonText(productCodeMapping[standardCode]?.typeOfPurchase!, true) }}
              </a>
              <div class="pricing-safe">
                <Safe />{{ $t('nowStore.card.standard.safe') }}
              </div>
              <a :href="localHref('/store#compare-nav')" class="pricing-learn">
                {{ $t('nowStore.card.standard.learn') }}
                <Arrow />
              </a>
            </div>
          </div>
          <!-- 高级 -->
          <div v-show="productCodeMapping[advancedCode]?.isPossibleToPurchase === 1" class="card-container advanced"
            :class="{ 'permanent-off': onPermanentSale }">
            <div class="card">
              <div v-if="onPermanentSale" class="popular-icon popular-active-tip">
                <EduStar /> <span>{{ $t('nowStore.card.activity.subject') }}</span>
              </div>
              <div v-else class="popular-icon">
                <Star /> {{ $t('nowStore.card.Popular') }}
              </div>
              <div class="pricing-title">{{ productMapping[advancedCode].storeTitle }}</div>
              <div class="pricing-des">{{ $t('nowStore.card.advanced.desc') }}</div>
              <div class="price-platform-container">
                <div class="price-platform">
                  <MacLogo v-if="productCodeMapping[advancedCode]?.platforms?.toLowerCase().indexOf('mac') !== -1" />
                  <WindowsLogo
                    v-if="productCodeMapping[advancedCode]?.platforms?.toLowerCase().indexOf('windows') !== -1" />
                  <IosLogo v-if="productCodeMapping[advancedCode]?.platforms?.toLowerCase().indexOf('ios') !== -1" />
                  <AndroidLogo
                    v-if="productCodeMapping[advancedCode]?.platforms?.toLowerCase().indexOf('android') !== -1" />
                </div>
                <div class="price-devices">
                  {{ $t('nowStore.card.devices[0]') }}{{ productCodeMapping[advancedCode].maxDeviceNum }}{{
                    $t('nowStore.card.devices[1]') }}
                </div>
              </div>
              <div class="pricing-number-container">
                <div class="before-price"
                  :class="{ 'before-coupon-show': (isUseCoupon || !isNotUpgrade(productCodeMapping[advancedCode].typeOfPurchase!)) }">
                  <div class="before-price-number pricing-number">
                    {{ $t('nowStore.card.priceIcon') }}<span>{{ allPrice.advancedPrice }}</span>
                  </div>
                </div>
                <div class="really-price"
                  :class="{ 'really-coupon-show': (isUseCoupon || !isNotUpgrade(productCodeMapping[advancedCode].typeOfPurchase!)) }">
                  <div class="pricing-number">
                    <div class="number">
                      <div v-if="isNotUpgrade(productCodeMapping[advancedCode].typeOfPurchase!)"
                        class="pricing-discount">
                        <span>{{ $t('nowStore.card.activity.20') }}</span>{{ $t('nowStore.card.activity.offIcon') }}
                      </div>
                      <span class="number-price">
                        {{ $t('nowStore.card.priceIcon') }}<span>{{ allPrice.advancedDiscountPrice }}</span>
                      </span>
                    </div>
                  </div>
                  <div v-if="isNotUpgrade(productCodeMapping[advancedCode].typeOfPurchase!)" class="price-discount">
                    {{ $t('nowStore.card.priceIcon') }}<span>{{ allPrice.advancedPrice }}</span>{{
                      $t('nowStore.card.activity.yr') }}
                  </div>
                </div>
              </div>
              <!-- 买断升级或者原价购买 -->
              <div
                v-if="productCodeMapping[advancedCode].typeOfPurchase === 3 || !productCodeMapping[advancedCode]?.displayPrice"
                class="price-year">
                {{ $t('nowStore.card.activity.permanentYear[0]') }}{{ $t('nowStore.card.priceIcon')
                }}<span>{{ allPrice.advancedDiscountPrice }}</span>{{ $t('nowStore.card.activity.permanentYear[1]') }}
              </div>
              <div v-else class="price-year">
                {{ $t('nowStore.card.activity.year[0]') }}{{ $t('nowStore.card.priceIcon')
                }}<span>{{ allPrice.advancedPrice }}</span>{{ $t('nowStore.card.activity.year[1]') }}
              </div>
              <div class="pricing-tax">
                {{ $t('nowStore.card.advanced.tax') }}
              </div>
              <div class="pricing-ai" :class="{ 'not-show-ai': userCookie && userCookie.isShowGetAiButton === '0' }">
                <AIIcon />
                <div class="ai-text">{{ $t('nowStore.card.advanced.ai[0]') }}</div>
                <div class="ai-desc">{{ $t('nowStore.card.advanced.ai[1]') }}</div>
              </div>
              <a :href="localHref('/store/checkout?code=advanced-annual-subscription&coupon_code=' + coupon_code)"
                class="pricing-button" :class="{ 'pricing-button-off': onPermanentSale }">
                <div class="pricing-button-send" v-if="isNotUpgrade(productCodeMapping[advancedCode].typeOfPurchase!)">
                  <img src="/images/friday/store/gift.png" alt="gift">
                </div>
                <div class="pricing-button-container">
                  {{ getButtonText(productCodeMapping[advancedCode]?.typeOfPurchase!, true) }}
                </div>
              </a>
              <div class="pricing-safe">
                <Safe />{{ $t('nowStore.card.advanced.safe') }}
              </div>
              <a :href="localHref('/store#compare-nav')" class="pricing-learn">
                {{ $t('nowStore.card.advanced.learn') }}
                <Arrow />
              </a>
            </div>
          </div>
          <!-- 买断 -->
          <div class="card-container permanent" :class="{ 'permanent-off': onPermanentSale }">
            <div class="card">
              <div v-if="onPermanentSale" class="popular-active-tip popular-icon">
                <EduStar /> <span>{{ $t('nowStore.card.activity.subject') }}</span>
              </div>
              <div class="pricing-title">{{ productMapping[permanentCode].storeTitle }}</div>
              <div class="pricing-des">{{ $t('nowStore.card.permanent.desc') }}</div>
              <div class="price-platform-container">
                <div class="price-platform">
                  <MacLogo v-if="productCodeMapping[permanentCode]?.platforms?.toLowerCase().indexOf('mac') !== -1" />
                  <WindowsLogo
                    v-if="productCodeMapping[permanentCode]?.platforms?.toLowerCase().indexOf('windows') !== -1" />
                  <IosLogo v-if="productCodeMapping[permanentCode]?.platforms?.toLowerCase().indexOf('ios') !== -1" />
                  <AndroidLogo
                    v-if="productCodeMapping[permanentCode]?.platforms?.toLowerCase().indexOf('android') !== -1" />
                </div>
                <div class="price-devices font-500">
                  {{ $t('nowStore.card.devices[0]') }}{{ productCodeMapping[permanentCode].maxDeviceNum }}{{
                    $t('nowStore.card.devices[2]') }}
                </div>
              </div>
              <div class="pricing-number-container">
                <div class="before-price"
                  :class="{ 'before-coupon-show': (isUseCoupon || !productCodeMapping[permanentCode]?.displayPrice) }">
                  <div class="before-price-number pricing-number">
                    {{ $t('nowStore.card.priceIcon') }}<span>{{ allPrice.permanentPrice }}</span>
                  </div>
                </div>
                <div class="really-price"
                  :class="{ 'really-coupon-show': (isUseCoupon || !productCodeMapping[permanentCode]?.displayPrice) }">
                  <div class="pricing-number">
                    <div class="number">
                      <div class="pricing-discount" v-if="productCodeMapping[permanentCode]?.displayPrice">
                        <span>{{ $t('nowStore.card.activity.15') }}</span>{{ $t('nowStore.card.activity.offIcon') }}
                      </div>
                      <span class="number-price">
                        {{ $t('nowStore.card.priceIcon') }}<span>{{ allPrice.permanentDiscountPrice }}</span>
                      </span>
                    </div>
                  </div>
                  <div class="price-discount" v-if="productCodeMapping[permanentCode]?.displayPrice">
                    {{ $t('nowStore.card.priceIcon') }}<span>{{ allPrice.permanentPrice }}</span>
                  </div>
                </div>
              </div>
              <div class="price-year">{{ $t('nowStore.card.permanent.year') }}</div>
              <div class="pricing-tax">
                {{ $t('nowStore.card.permanent.tax') }}
              </div>
              <a :href="localHref('/store/checkout?code=advanced-permanent&coupon_code=' + coupon_code)"
                class="pricing-button">
                <div class="pricing-button-send">
                  <img src="/images/friday/store/gift.png" alt="gift">
                </div>
                <div class="pricing-button-container">
                  {{ getButtonText(productCodeMapping[permanentCode]?.typeOfPurchase!, false) }}
                </div>
              </a>
              <div class="pricing-safe">
                <Safe />{{ $t('nowStore.card.permanent.safe') }}
              </div>
              <a :href="localHref('/store#compare-nav')" class="pricing-learn">
                {{ $t('nowStore.card.permanent.learn') }}
                <Arrow />
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
    <div class="coupon-dialog">
      <el-dialog ref="dialog" v-model="showIsUseCoupon" center align-center :show-close="false" :lock-scroll="false"
        :before-close="closeDialog">
        <div class="coupon-img" @click="closeDialog">
          <picture class="banner-img">
            <source v-if="$i18n.locale === 'zh-cn'" type="image/png" :srcset="dialogLink.zh">
            <source v-else-if="$i18n.locale === 'zh-tw'" type="image/png" :srcset="dialogLink.tw">
            <source v-else type="image/png" :srcset="dialogLink.en">
            <img fetchpriority="high" decoding="async" :src="dialogLink.en" alt="ad-dialog">
          </picture>
        </div>
        <div class="dialog-close">
          <div class="close" @click="closeDialog">
            <KSvgIcon name="base-x" />
          </div>
        </div>
      </el-dialog>
    </div>
  </div>
</template>

<script setup lang='ts'>
import Cookie from 'js-cookie'
import { KSvgIcon } from '@kdan-cs/vue-ui'
import 'element-plus/theme-chalk/base.css'
import 'element-plus/theme-chalk/el-dialog.css'
import 'element-plus/theme-chalk/el-overlay.css'
import AIIcon from '../assets/images/store/ai_card.svg?component'
import { ElDialog } from 'element-plus'

import AndroidLogo from '../assets/images/logo/android.svg?component'
import IosLogo from '../assets/images/logo/ios_round.svg?component'
import WindowsLogo from '../assets/images/home/change/windowsLogo.svg?component'
import MacLogo from '../assets/images/home/change/macLogo.svg?component'
import Safe from '../assets/images/store/safe.svg?component'
import Arrow from '../assets/images/store/arrow.svg?component'
import Star from '../assets/images/store/popular_star.svg?component'
import EduStar from '../assets/images/store/clock.svg?component'
import Gift from '../assets/images/store/product/gift.svg?component'

import type {
  ProductItem,
} from '~/type/index';

let userCookie: any = useCookie('pro_user')
const localHref = useLocalPath()
const productMapping: Record<string, any> = useProductMapping()

const props = defineProps({
  onPermanentSale: {
    default: false
  },
  isShowIsUseCoupon: {
    default: false
  },
  coupon_code: {
    default: ''
  },
  productCodeMapping: {
    default: () => {
      return {} as Record<string, ProductItem>
    }
  }
})
const i18n = useI18n()
const route = useRoute()
const lanEnv = useLanEnv(i18n.locale.value)
const emit = defineEmits(['goToOrder'])

const standardCode = ref(props.onPermanentSale ? 'standardAnnualSubscription' : 'standardAnnualSubscription')
const advancedCode = ref(props.onPermanentSale ? 'advancedAnnualSubscription' : 'advancedAnnualSubscription')
const permanentCode = ref(props.onPermanentSale ? 'advancedPermanent' : 'advancedPermanent')

const allPrice = computed(() => {
  let standardPrice = Number(props.productCodeMapping[standardCode.value].price)
  let advancedPrice = Number(props.productCodeMapping[advancedCode.value].price)
  let permanentPrice = Number(props.productCodeMapping[permanentCode.value].price)
  let standardMonthPrice = (standardPrice / 12).toFixed(2)
  let advancedMonthPrice = (advancedPrice / 12).toFixed(2)
  let standardDiscountPrice = Number(props.productCodeMapping[standardCode.value].displayPrice) || standardPrice
  let advancedDiscountPrice = Number(props.productCodeMapping[advancedCode.value].displayPrice) || advancedPrice
  let permanentDiscountPrice = Number(props.productCodeMapping[permanentCode.value].displayPrice) || permanentPrice
  let standardDiscountMonthPrice = (Number(standardDiscountPrice) / 12).toFixed(2)
  let advancedDiscountMonthPrice = (Number(advancedDiscountPrice) / 12).toFixed(2)
  if (lanEnv.isZh) {
    standardPrice = Number(props.productCodeMapping[standardCode.value].cnyPrice)
    advancedPrice = Number(props.productCodeMapping[advancedCode.value].cnyPrice)
    permanentPrice = Number(props.productCodeMapping[permanentCode.value].cnyPrice)
    standardMonthPrice = (standardPrice / 12).toFixed(2)
    advancedMonthPrice = (advancedPrice / 12).toFixed(2)
    standardDiscountPrice = Number(props.productCodeMapping[standardCode.value].cnyDisplayPrice) || standardPrice
    advancedDiscountPrice = Number(props.productCodeMapping[advancedCode.value].cnyDisplayPrice) || advancedPrice
    permanentDiscountPrice = Number(props.productCodeMapping[permanentCode.value].cnyDisplayPrice) || permanentPrice
    standardDiscountMonthPrice = (Number(standardDiscountPrice) / 12).toFixed(2)
    advancedDiscountMonthPrice = (Number(advancedDiscountPrice) / 12).toFixed(2)
  }
  return {
    standardPrice,
    advancedPrice,
    permanentPrice,
    standardMonthPrice,
    advancedMonthPrice,
    standardDiscountPrice,
    advancedDiscountPrice,
    permanentDiscountPrice,
    standardDiscountMonthPrice,
    advancedDiscountMonthPrice,
  }
})

const getButtonText = (type: number, isSubscribe: boolean) => {
  if (type === 2) {
    return i18n.t('nowStore.card.renew')
  } else if (type === 3 || type === 4) {
    return i18n.t('nowStore.card.upgrade')
  } else {
    if (isSubscribe) {
      return i18n.t('nowStore.card.subscribe')
    }
    return i18n.t('nowStore.card.purchase')
  }
}
const isNotUpgrade = (type: number,) => {
  if (type === 3 || type === 4) {
    return false
  }
  if (!props.productCodeMapping[advancedCode.value]?.displayPrice) {
    return false
  }
  return true
}

// 送优惠卷
const dialogLink = ref({
  en: '/images/friday/store/popup_en.png',
  zh: '/images/friday/store/popup_cn.png',
  tw: '/images/friday/store/popup_tw.png'
})
const isUseCoupon = ref(false)
const showIsUseCoupon = ref(false)
const closeDialog = () => {
  isUseCoupon.value = true
  showIsUseCoupon.value = false
}
const activeShow = ref(false)
const days = ref('00')
const hours = ref('00')
const minutes = ref('00')
const seconds = ref('00')
const updateCountdown = () => {
  // 活动结束时间（年、月（从0开始计数）、日、时、分、秒）
  var endTime: any = new Date('2026-01-22T10:00:00+08:00') // 北京时间
  // 开始展示时间
  const starTime = new Date('2026-01-19T10:00:00+08:00')

  // 获取本地时间
  var now: any = new Date()

  if (now < starTime) {
    activeShow.value = false
    return
  }

  // 计算时间差（单位为毫秒）
  var timeDifference = endTime - now
  if (timeDifference >= 0) {
    activeShow.value = true
    days.value = String(Math.floor(timeDifference / (1000 * 60 * 60 * 24))).padStart(2, '0')
    hours.value = String(Math.floor((timeDifference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60))).padStart(2, '0')
    minutes.value = String(Math.floor((timeDifference % (1000 * 60 * 60)) / (1000 * 60))).padStart(2, '0')
    seconds.value = String(Math.floor((timeDifference % (1000 * 60)) / 1000)).padStart(2, '0')
  } else {
    activeShow.value = false
    days.value = '00'
    hours.value = '00'
    minutes.value = '00'
    seconds.value = '00'
  }
  // 更新倒计时每秒钟一次
  setTimeout(updateCountdown, 1000)
}
onMounted(() => {
  updateCountdown()
  if (route.query.notShowCoupon === '1') {
    closeDialog()
    return
  }
  // 弹窗
  const currentDate = new Date() // 获取当前时间
  const targetThreeDate = new Date('2026-01-19T10:00:00+08:00')
  const targetTwoDate = new Date('2026-01-20T10:00:00+08:00')
  const targetOneDate = new Date('2026-01-21T10:00:00+08:00')
  if (currentDate < targetThreeDate) {
    showIsUseCoupon.value = true
  } else if (currentDate < targetTwoDate) {
    dialogLink.value.en = '/images/friday/store/popup_en_3.png'
    dialogLink.value.zh = '/images/friday/store/popup_cn_3.png'
    dialogLink.value.tw = '/images/friday/store/popup_tw_3.png'
  } else if (currentDate < targetOneDate) {
    dialogLink.value.en = '/images/friday/store/popup_en_2.png'
    dialogLink.value.zh = '/images/friday/store/popup_cn_2.png'
    dialogLink.value.tw = '/images/friday/store/popup_tw_2.png'
  } else {
    dialogLink.value.en = '/images/friday/store/popup_en_1.png'
    dialogLink.value.zh = '/images/friday/store/popup_cn_1.png'
    dialogLink.value.tw = '/images/friday/store/popup_tw_1.png'
  }
  showIsUseCoupon.value = true
})
</script>

<style lang="scss" scoped>
.header-container {
  padding-bottom: 52px;

  .countdown {
    margin-top: 4px;

    .countdown-title {
      font-weight: 600;
      font-size: 20px;
      line-height: 32px;
      text-align: center;
      background: linear-gradient(90deg, #FFFFFF -3.99%, #FFC5FE 95.56%);
      background-clip: text;
      text-fill-color: transparent;
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
    }

    .countdown-cards {
      margin-top: 8px;
      display: flex;
      justify-content: center;

      .countdown-dot {
        font-size: 18px;
        font-weight: 700;
        line-height: 20.68px;
        color: #FFFFFF;
        margin: 10px 5px;
      }

      .countdown-card {
        font-weight: 500;
        font-size: 10px;
        line-height: 12px;
        color: #fff;
        text-align: center;


        .countdown-time {
          font-weight: 700;
          font-size: 24px;
          line-height: 28px;
          color: #FFFFFF;
          padding: 9px 16px;
          background: url('/images/backschool/store/time.png') center center/100% 100%;
          margin-bottom: 5px;
        }
      }
    }
  }

  .pricing {
    margin-top: 28px;
    display: flex;
    justify-content: center;

    .card-container {
      width: 32%;
      max-width: 360px;
      position: relative;
      padding: 8px;
      border-radius: 16px;

      &::before {
        content: '';
        position: absolute;
        top: 0;
        right: 0;
        left: 0;
        bottom: 0;
        // z-index: -1;
        border-radius: inherit;
        background: #E6F2FF;
      }
    }

    .card {
      position: relative;
      background: #fff;
      border-radius: 12px;
      padding: 32px 15px 24px;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      height: 100%;
      text-align: left;

      .popular-icon {
        position: absolute;
        top: 0px;
        right: 50%;
        transform: translate(50%, 0);
        padding: 2px 16px 6px;
        line-height: 20px;
        background: url('~/assets/images/store/permanent_off.png') center center/100% 100%;
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 14px;
        font-weight: 700;
        color: #FFFFFF;
        white-space: nowrap;

        svg {
          margin-right: 4px;
        }
      }

      .popular-active-tip {
        background: url('~/assets/images/store/popular_off.png') center center/100% 100%;
        font-weight: 600;
      }

      .pricing-title {
        font-size: 24px;
        font-weight: 700;
        line-height: 36px;
        text-align: center;
        color: #101828;
      }

      .pricing-des {
        margin-top: 4px;
        font-size: 16px;
        line-height: 24px;
        text-align: center;
        color: #4F5862;
      }

      .price-platform-container {
        margin-top: 24px;
        padding-bottom: 24px;
        border-bottom: 1px solid #F1F1F2;
        display: flex;
        align-items: center;
        justify-content: center;

        .price-platform {
          display: flex;
          align-items: center;
          border-right: 1px #0000000F solid;

          svg {
            margin-right: 16px;
          }
        }

        .price-devices {
          font-size: 14px;
          font-weight: 500;
          line-height: 28px;
          color: #000000;
          margin-left: 16px;
          text-align: center;
        }
      }

      .pricing-number-container {
        margin-top: 16px;
        height: 145px;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        text-align: center;

        .before-price {

          position: absolute;
          top: 50%;
          right: 50%;
          transform: translate(50%, -100%);
          transition: all 0.5s ease-in-out;

          &.before-coupon-show {
            transform: translate(50%, -200%);
            opacity: 0;
          }

          .before-price-number {
            font-weight: 500;
            font-size: 48px;
            line-height: 64px;
            color: #0773ED;
          }
        }

        .really-price {
          opacity: 0;
          transform: translate(0, 100%);
          transition: all 0.5s ease-in-out;

          &.really-coupon-show {
            opacity: 1;
            transform: translate(0, 0%);
          }
        }

        .pricing-number {
          display: flex;
          align-items: flex-end;
          color: #0773ED;
          position: relative;
          justify-content: center;
          width: 100%;

          .pricing-discount {
            position: absolute;
            top: 12px;
            right: 0%;
            transform: translate(50%, -100%);
            padding: 1px 5px 6px;
            font-size: 11px;
            line-height: 16px;
            color: #FF6F26;
            background: url('/images/store/union@2x.png') center center/100% 100%;

            span {
              font-size: 14px;
              line-height: 20px;
              font-weight: 700;
            }
          }

          .number {
            font-size: 48px;
            font-weight: 500;
            line-height: 64px;
            display: flex;
            flex-direction: column;
            position: relative;

            .number-price {
              transition: all .88s;
              width: 100%;
              text-align: right;
            }
          }

          .text {
            font-size: 24px;
            line-height: 36px;
            margin-bottom: 8px;
          }
        }

        .pricing-number-mid {
          font-size: 14px;
          line-height: 20px;
          color: #DB10FE;
          margin-bottom: 4px;
          text-decoration: line-through;

          &.sta-pricing-number-mid {
            color: #8E00FF;
          }
        }

        .price-discount {
          font-size: 16px;
          line-height: 24px;
          color: #0773ED;
          text-decoration: line-through;
        }

        .price-before-discount {
          font-size: 16px;
          line-height: 24px;
          text-align: center;
          text-decoration: line-through;
          color: #888C94;
        }
      }

      .price-year {
        font-size: 14px;
        line-height: 20px;
        text-align: center;
        color: #101828;
      }

      .pricing-tax {
        margin-top: 12px;
        font-size: 12px;
        line-height: 16px;
        color: #7E868F;
        text-align: center;
      }

      .pricing-ai {
        margin-top: 12px;
        display: flex;
        align-items: center;
        justify-content: center;

        .ai-text {
          margin: 0 4px;
          font-size: 12px;
          font-weight: 700;
          line-height: 20px;
          background: linear-gradient(104.82deg, #5193FF -8.37%, #D547F7 100%);
          background-clip: text;
          text-fill-color: transparent;
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }

        .ai-desc {
          background: #8E9CB233;
          padding: 0 8px;
          border-radius: 4px;
          border: 1px solid #8E9CB21A;
          font-size: 8px;
          font-weight: 700;
          line-height: 16px;
          color: #8E9CB2;
        }
      }

      .not-show-ai {
        opacity: 0;
      }

      .pricing-button {
        margin-top: 64px;
        display: block;
        width: 100%;
        border: 1px solid #3091FF;
        text-align: center;
        line-height: 48px;
        border-radius: 6px;
        font-size: 18px;
        font-weight: 500;
        color: #065CBC;

        &:hover {
          background: #F5FAFF;
          color: #3091FF;
        }

        &:active {
          background: #E6F2FF;
          color: #065CBC;
        }
      }

      .pricing-safe {
        display: flex;
        justify-content: center;
        font-size: 12px;
        line-height: 16px;
        color: #B7BABF;
        margin-top: 8px;
        padding-bottom: 24px;
        border-bottom: 1px solid #F1F1F2;

        svg {
          margin-right: 4px;
        }
      }

      .pricing-learn {
        margin-top: 20px;
        display: flex;
        justify-content: space-between;
        align-items: center;
        font-size: 14px;
        font-weight: 500;
        line-height: 20px;
        color: #101828;
        cursor: pointer;

        &:hover {
          color: #0773ED;
        }

        svg {
          width: 12px;
          height: 12px;
          transform: rotate(90deg);
          transition: all ease .3s;
        }
      }
    }

    .advanced {
      &::before {
        background: #FB7246;
      }

      .card {

        .pricing-number-container {

          .pricing-number {
            color: #FB754A;

            .number {
              font-size: 64px;
              line-height: 80px;
            }
          }

          .price-discount {
            color: #FB6514;
          }
        }

        .pricing-button {
          margin-top: 32px;
          border-color: #FB6514;
          color: #fff;
          background: #FB6514;

          &:hover {
            border-color: #FF8340;
            background: #FF8340;
          }

          &:active {
            border-color: #D85006;
            background: #D85006;
          }
        }
      }
    }

    .standard-off {
      &::before {
        background: #8E00FF;
        box-shadow: 0px 0px 32px 0px #9B00FF;
      }

      .card {
        .pricing-number-container {
          .before-price {
            .before-price-number {
              color: #8E00FF;
            }
          }

          .pricing-number {
            color: #8E00FF;
          }

          .price-discount {
            color: #101828;
          }
        }

        .pricing-button {
          border: 1px solid #8E00FF;
          color: #8E00FF;

          &:hover {
            background: #FCEBFF;
          }

          &:active {
            background: #F9D6FF;
          }
        }
      }
    }

    .permanent-off {

      &::before {
        background: linear-gradient(270deg, #B20FD6 0%, #551FFF 100%);
      }

      .card {
        .pricing-number-container {

          .before-price {
            color: #581FFD;
          }

          .pricing-number {
            color: #581FFD;
          }

          .price-discount {
            color: #101828;
          }
        }


        .pricing-button {
          position: relative;
          z-index: 2;
          border: unset;



          // 渐变圆角边框
          &::before {
            content: '';
            display: block;
            top: 0;
            left: 0;
            right: 0;
            bottom: 0;
            margin: -2px;
            position: absolute;
            border-radius: inherit;
            background: linear-gradient(180deg, #FFFFFF 0%, rgba(255, 255, 255, 0) 100%);
          }

          .pricing-button-send {
            position: absolute;
            top: 11px;
            transform: translate(0, -100%);
            right: 0;
            z-index: 1;

            img {
              width: 60px;
            }
          }

          .pricing-button-container {
            color: #fff;
            box-shadow: 0px 2px 4px 0px #EF95FF inset, 0px -4px 4px 0px #3B01454D inset;
            position: relative;
            z-index: 2;
            border-radius: inherit;
            background: linear-gradient(270deg, #FDBB8D 0%, #EB8CF3 50%, #8341FF 100%);

            &:hover {
              background: linear-gradient(270deg, #FECEB3 0%, #F2AFF6 50%, #AF7FFF 100%);
            }
          }
        }
      }
    }

    .card-container+.card-container {
      margin-left: 24px;
    }
  }

  .pricing-only {
    max-width: 730px;
    margin: 24px auto 0;
    padding: 8px;
    border-radius: 20px;
    position: relative;
    text-align: center;

    &::before {
      content: '';
      position: absolute;
      top: 0;
      right: 0;
      left: 0;
      bottom: 0;
      // z-index: -1;
      border-radius: inherit;
      background: #E6F2FF;
    }

    .only-card {
      position: relative;
      display: flex;
      justify-content: space-around;
      align-items: center;
      border-radius: 8px;
      padding: 20px 20px;
      background: #FFFFFF;

      .popular-icon {
        position: absolute;
        top: 0px;
        left: 20px;
        transform: translate(0%, 0);
        padding: 0 14px;
        line-height: 20px;
        background: url('~/assets/images/store/permanent_off.png') center center/100% 100%;
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 14px;
        font-weight: 700;
        color: #FFFFFF;
        white-space: nowrap;

        svg {
          margin-right: 4px;
        }
      }

      .popular-active-tip {
        background: url('~/assets/images/store/popular_off.png') center center/100% 100%;
      }

      .only-info {
        padding-right: 24px;
        flex: 1;

        .only-title {
          font-size: 24px;
          font-weight: 700;
          line-height: 36px;
          color: #101828;
        }

        .only-des {
          font-size: 16px;
          line-height: 24px;
          color: #4F5862;
          margin-top: 12px;
        }

        .only-platform-container {
          margin-top: 20px;
          display: flex;
          align-items: center;
          justify-content: center;

          .only-platform {
            border-right: 1px #0000000F solid;

            svg {
              margin-right: 16px;
            }
          }

          .only-devices {
            font-size: 14px;
            font-weight: 500;
            line-height: 20px;
            color: #000000;
            margin-left: 16px;
          }
        }

        .only-nota {
          margin-top: 20px;
          display: flex;
          align-items: center;
          background: #FEFAF5;
          border-radius: 8px;
          padding: 4px 12px;
          text-align: left;
          font-size: 12px;
          line-height: 16px;
          color: #404653;

          svg {
            flex-shrink: 0;
            margin-right: 12px;
          }
        }
      }

      .only-buy {
        flex: 1;
        padding-left: 24px;
        border-left: #F1F1F2 1px solid;

        .only-number-container {
          height: 120px;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          position: relative;

          .before-price {
            font-weight: 500;
            font-size: 48px;
            line-height: 64px;
            color: #0773ED;
            position: absolute;
            top: 50%;
            right: 50%;
            transform: translate(50%, -50%);
            transition: all 0.5s ease-in-out;

            &.before-coupon-show {
              transform: translate(50%, -200%);
              opacity: 0;
            }
          }

          .really-price {
            opacity: 0;
            transform: translate(0, 100%);
            transition: all 0.5s ease-in-out;

            &.really-coupon-show {
              opacity: 1;
              transform: translate(0, 0%);
            }
          }


          .only-number {
            display: flex;
            align-items: flex-end;
            color: #0773ED;
            position: relative;
            justify-content: center;
            width: 100%;
            margin-top: 20px;

            .only-tip-discount {
              position: absolute;
              top: 12px;
              right: 0%;
              transform: translate(50%, -100%);
              padding: 1px 5px 6px;
              font-size: 11px;
              line-height: 16px;
              color: #FF6F26;
              background: url('/images/store/union@2x.png') center center/100% 100%;

              span {
                font-size: 14px;
                line-height: 20px;
                font-weight: 700;
              }
            }

            .number {
              font-size: 48px;
              font-weight: 500;
              line-height: 64px;
              display: flex;
              flex-direction: column;
              position: relative;

              .number-price {
                transition: all .88s;
                width: 100%;
                text-align: right;
              }
            }

            .text {
              font-size: 24px;
              line-height: 36px;
              margin-bottom: 8px;
            }
          }

          .only-number-active {

            .number {

              .number-price {
                opacity: 0;
                transform: translateY(-100%);
              }
            }
          }

          .pricing-number-mid {
            font-size: 14px;
            line-height: 20px;
            color: #DB10FE;
            margin-bottom: 4px;
          }

          .only-discount {
            font-size: 16px;
            line-height: 24px;
            color: #0773ED;
            text-decoration: line-through;
          }
        }

        .only-year {
          font-size: 14px;
          line-height: 20px;
          color: #101828;
          margin-top: 8px;
        }

        .only-tax {
          font-size: 12px;
          line-height: 16px;
          color: #888C94;
          margin-top: 8px;
        }

        .only-button {
          margin-top: 8px;
          display: block;
          width: 100%;
          border: 1px solid #3091FF;
          text-align: center;
          line-height: 48px;
          border-radius: 6px;
          font-size: 18px;
          font-weight: 500;
          color: #065CBC;

          &:hover {
            background: #F5FAFF;
            color: #3091FF;
          }
        }

        .only-safe {
          display: flex;
          justify-content: center;
          text-align: left;
          margin-top: 8px;
          font-size: 12px;
          line-height: 16px;
          color: #888C94;

          svg {
            margin-right: 4px;
          }
        }
      }
    }
  }

  .only-off {
    &::before {
      background: linear-gradient(270deg, #B20FD6 0%, #551FFF 100%);
    }

    .only-card {

      .only-buy {

        .only-number-container {
          .before-price {
            color: #581FFD;
          }

          .only-number {
            color: #581FFD;
          }

          .only-discount {
            color: #101828;
          }
        }

        .only-button {
          position: relative;
          z-index: 2;
          border: unset;
          margin-top: 20px;


          // 渐变圆角边框
          &::before {
            content: '';
            display: block;
            top: 0;
            left: 0;
            right: 0;
            bottom: 0;
            margin: -2px;
            position: absolute;
            border-radius: inherit;
            background: linear-gradient(180deg, #FFFFFF 0%, rgba(255, 255, 255, 0) 100%);
          }

          .pricing-button-send {
            position: absolute;
            top: 11px;
            transform: translate(0, -100%);
            right: 0;
            z-index: 1;

            img {
              width: 60px;
            }
          }

          .pricing-button-container {
            color: #fff;
            box-shadow: 0px 2px 4px 0px #EF95FF inset, 0px -4px 4px 0px #3B01454D inset;
            position: relative;
            z-index: 2;
            border-radius: inherit;
            background: linear-gradient(270deg, #FDBB8D 0%, #EB8CF3 50%, #8341FF 100%);

            &:hover {
              background: linear-gradient(270deg, #FECEB3 0%, #F2AFF6 50%, #AF7FFF 100%);
            }
          }
        }
      }
    }
  }

  .coupon-dialog {
    position: relative;

    :deep(.el-dialog) {
      border-radius: 0px;
      padding: 0px;
      width: 100%;
      max-width: 712px;
      background: transparent;
      box-shadow: unset;
      overflow: hidden;

      .el-dialog__header {
        display: none;
      }

      .el-dialog__body {
        padding: 0;
        word-break: normal;
      }
    }

    .coupon-img {
      img {
        width: 100%;
        cursor: pointer;
      }
    }

    .dialog-close {
      position: absolute;
      top: 15%;
      right: 10%;
      display: flex;
      justify-content: center;

      .close {
        cursor: pointer;
        padding: 8px;
        background: #FFFFFF4D;
        border-radius: 50%;
        color: #fff;

        &:hover {
          background: #ffffff81;
        }
      }
    }
  }
}

@media screen and (max-width: 1279px) and (min-width: 929px) {
  .header-container {

    .pricing {

      .card {
        padding: 32px 10px 24px;

        .price-platform-container {

          .price-platform {

            svg {
              margin-right: 6px;
            }
          }

          .price-devices {
            margin-left: 6px;
          }
        }

        .pricing-number-container {

          .pricing-number {

            .number {
              font-size: 30px;
              line-height: 50px;
            }

            .text {
              font-size: 20px;
            }
          }
        }
      }

      .advanced,
      .permanent-off {

        .card {

          .pricing-number-container {

            .pricing-number {

              .number {
                font-size: 38px;
                line-height: 50px;
              }

              .text {
                line-height: 30px;
              }
            }
          }
        }
      }
    }
  }
}

@media screen and (max-width: 929px) {
  .header-container {

    .countdown {
      flex-direction: column;
      align-items: center;
      margin-top: 16px;

      .countdown-title {
        margin-top: 0px;
        margin-right: 0px;
        margin-bottom: 16px;
      }
    }

    .pricing {
      margin-top: 16px;
      flex-direction: column;
      align-items: center;

      .card-container {
        width: 100%;
        max-width: 400px;
      }

      .advanced,
      .permanent-off {
        order: 1;
      }

      .standard {
        margin-top: 24px;
        order: 3;
      }

      .permanent {
        margin-top: 24px;
        order: 2;
      }

      .card {
        padding: 32px 10px 24px;

        .price-platform-container {

          .price-platform {

            svg {
              margin-right: 6px;
            }
          }

          .price-devices {
            margin-left: 6px;
          }
        }

        .pricing-number-container {
          height: auto;
          margin-top: 24px;

          .pricing-number {

            .number {
              font-size: 42px;
              line-height: 54px;
            }

            .text {
              font-size: 20px;
              margin-bottom: 4px;
            }
          }
        }
      }

      .advanced,
      .permanent-off {

        .card {

          .pricing-number-container {

            .pricing-number {
              .pricing-discount {
                top: 10px;
              }

              .number {
                font-size: 58px;
                line-height: 60px;
              }

              .text {
                line-height: 30px;
              }
            }
          }
        }
      }

      .card-container+.card-container {
        margin-left: 0px;
      }
    }

    .pricing-only {
      margin: 24px auto 0;
      max-width: 400px;

      .only-card {
        flex-direction: column;
        align-items: unset;
        padding: 32px 13px;

        .only-info {
          padding-right: 0px;
          padding-bottom: 24px;
        }

        .only-buy {
          padding-left: 0;
          padding-top: 24px;
          border-left: unset;
          border-top: #F1F1F2 1px solid;

          .only-number-container {
            height: auto;

            .only-number {

              .number {
                font-size: 42px;
                line-height: 54px;
              }

              .text {
                font-size: 20px;
                margin-bottom: 4px;
              }
            }
          }
        }
      }
    }

    .coupon-dialog {
      .dialog-close {

        .close {
          padding: 4px;
        }
      }
    }
  }
}
</style>