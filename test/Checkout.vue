<template>
  <main>
    <div class="order-container">
      <div class="container">
        <div class="store-back">
          <span @click="goBack">
            <Left />
            {{ $t('order.please.back') }}
          </span>
        </div>
        <div class="store-content">
          <!-- 左侧产品 -->
          <div class="product-container">
            <div v-show="isSureInfo" class="product-forbid"></div>
            <div class="product-top">
              <div class="order-title">{{ $t('order.title') }}</div>
              <div class="product-info">
                <div>
                  <div class="product-title">{{ productMapping[props.code]?.orderTitle }}</div>
                  <!-- 买断 -->
                  <div class="product-desc" v-if="paymentModel === 2">
                    {{ $t('nowOrder.product.permanent.desc') }}
                  </div>
                  <!-- 优惠 -->
                  <div class="product-desc" v-else-if="priceAll.savePrice">
                    {{ $t('nowOrder.product.savaDes[0]') }}
                    <span v-show="payCurrency === 'USD'">${{ priceAll.price }}</span>
                    <span v-show="payCurrency !== 'USD'">￥{{ priceAll.cnyPrice }}</span>
                    {{ $t('nowOrder.product.savaDes[1]') }}
                  </div>
                  <!-- 原价或者买断升级 -->
                  <div class="product-desc" v-else>
                    <span v-show="payCurrency === 'USD'">${{ priceAll.price }}</span><span
                      v-show="payCurrency !== 'USD'">￥{{ priceAll.cnyPrice }}</span>{{ isAI ?
                        $t('nowOrder.product.AI.desc') : $t('nowOrder.product.originalDes') }}
                  </div>
                </div>
                <div v-if="priceAll.price" class="product-nota">
                  <!-- 买断多个 -->
                  <template v-if="paymentModel === 2">
                    <span v-show="payCurrency === 'USD'">
                      ${{ priceAll.batchPrice ? priceAll.batchPrice : priceAll.price }}
                    </span>
                    <span v-show="payCurrency !== 'USD'">
                      ￥{{ priceAll.cnyBatchPrice ? priceAll.cnyBatchPrice : priceAll.cnyPrice }}
                    </span>
                  </template>
                  <template v-else-if="isPermanentUpgrade">
                    <span v-show="payCurrency === 'USD'">
                      ${{ priceAll.price }}
                    </span>
                    <span v-show="payCurrency !== 'USD'">
                      ￥{{ priceAll.cnyPrice }}
                    </span>
                  </template>
                  <template v-else-if="priceAll.batchPrice || isSendAI">
                    <span v-show="payCurrency === 'USD'">
                      ${{ priceAll.batchPrice }}
                    </span>
                    <span v-show="payCurrency !== 'USD'">
                      ￥{{ priceAll.cnyBatchPrice }}
                    </span><template v-if="isAI">{{ $t('nowOrder.content.firstMonth') }}</template><template v-else>{{
                      $t('nowOrder.content.firstYear') }}</template>
                  </template>
                  <template v-else>
                    <span v-show="payCurrency === 'USD'">${{ priceAll.price }}</span>
                    <span v-show="payCurrency !== 'USD'">￥{{ priceAll.cnyPrice }}</span>
                  </template>
                </div>
              </div>
              <div v-if="isShowSendAISchool" class="product-send-school">
                <span>* {{ $t('nowStore.card.activity.order[0]') }}</span>{{ $t('nowStore.card.activity.order[1]') }}
              </div>
              <div v-if="paymentModel === 2 && isEducation !== 1" class="product-number">
                <client-only>
                  <el-input-number v-model="amount" :disabled="RepeatNumberClick" :step="1" step-strictly :min="1"
                    @change="changeAmount" />
                </client-only>
                <div v-show="amount >= 2" class="number-more">
                  {{ $t('nowOrder.content.more[0]') }}<a :href="localHref('/store/lynxpdfeditor')">{{
                    $t('nowOrder.content.more[1]') }}</a>
                </div>
              </div>
            </div>
            <div class="product-bottom">
              <!-- 优惠卷,团队购买，教育，赠送ai，升级不能用 -->
              <div class="coupon-container" v-if="amount === 1 && isEducation !== 1 && !isSendAI && !isUpgrade">
                <a v-show="!couponShow" href="javascript:void(0);" class="coupon-input-btn"
                  @click="couponShow = !couponShow">{{
                    $t('order.coupon.title') }}</a>
                <div v-show="couponShow" class="coupon-content">
                  <input v-model.trim="coupon_code" class="coupon-code"
                    :class="{ err: couponErr, isDisabled: isDisabled }" name="data[coupon_code]" type="text"
                    :placeholder="$t('order.coupon.placeholder')" :disabled="isDisabled" @focus="clearErr('coupon')">
                  <img v-show="couponErr" loading="lazy" class="errImg" src="~/assets/images/store/Oval.png" alt="Oval"
                    @click="clearErr('coupon')">
                  <button class="coupon-apply-btn" :class="[isDisabled ? 'disabled' : '']" :disabled="isDisabled"
                    @click="checkCouponCode">{{ isDisabled ? $t('order.coupon.applied') : $t('order.coupon.apply')
                    }}</button>
                  <p class="text-danger">{{ couponErr }}</p>
                </div>
              </div>
              <!-- 价格区域 -->
              <div class="price-container">
                <div class="price-text">
                  <div class="list-price-text">{{ $t('order.listPrice') }}</div>
                  <div v-show="priceAll.savePrice" class="save-price-text">{{ $t('order.save') }}</div>
                  <div class="total-text">{{ $t('order.total') }}</div>
                </div>
                <div class="price-num">
                  <div v-show="priceAll.price" class="list-price-num">
                    <span v-show="payCurrency === 'USD'" class="list-price right">USD {{ (Math.round((priceAll.price *
                      amount) * 100) / 100).toFixed(2) }}</span>
                    <span v-show="payCurrency !== 'USD'" class="list-price right">CNY {{ (Math.round((priceAll.cnyPrice
                      *
                      amount) * 100) / 100).toFixed(2) }}</span>
                  </div>
                  <div v-show="priceAll.savePrice" class="save-price-num">
                    <span v-show="payCurrency === 'USD'" class="save-price right">USD {{ priceAll.savePrice?.toFixed(2)
                    }}</span>
                    <span v-show="payCurrency !== 'USD'" class="save-price right">CNY {{
                      priceAll.cnySavePrice?.toFixed(2)
                      }}</span>
                  </div>
                  <div v-show="priceAll.totalPrice || isSendAI" class="total-num">
                    <span v-show="payCurrency === 'USD'" class="total-price right">USD {{
                      Number(priceAll.totalPrice).toFixed(2) }}</span>
                    <span v-show="payCurrency !== 'USD'" class="total-price right">CNY {{
                      Number(priceAll.cnyTotalPrice).toFixed(2) }}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <!-- 分割线 -->
          <div class="price-line"></div>
          <!-- 右侧购买 -->
          <div class="info-container">
            <div class="info-top">
              <div class="info-title">{{ $t('nowOrder.content.email') }}</div>
              <div class="info-desc">{{ $t('nowOrder.content.desc') }}</div>
              <div class="info-personal">
                <div class="input-info">
                  <div class="input-info-left">{{ $t('techWindowsStore.contact.email') }} <span>*</span></div>
                  <div class="change" @click="showChangeEmail = true"
                    v-if="userCookie && isEducation !== 1 && !isSendAI">
                    <Change />{{ $t('nowOrder.content.Change') }}
                  </div>
                </div>
                <input v-model.trim="email" type="email" name="email" class="email" :class="{ err: errEmail }"
                  :placeholder="$t('nowOrder.content.codeEmailPlaceholder')" :disabled="userCookie"
                  @focus="clearErr('email')" @blur="checkEmail">
                <div v-show="errEmail" class="errMessage">{{ errEmail }}</div>
              </div>
              <!-- 验证码 -->
              <div class="info-personal" v-if="!userCookie">
                <div class="input-info">
                  <div class="input-info-left">{{ $t('nowOrder.content.Code') }}<span>*</span></div>
                </div>
                <div class="code-input">
                  <input v-model.trim="loginCode" name="email" class="email" :placeholder="$t('nowOrder.content.Code')"
                    :class="{ err: loginCodeErr }" @focus="clearErr('code')" @input="submitForm">
                  <div class="button" :class="{ 'bgColor': isCodeDisabled, 'bgNone': email === '' }" @click="sendEmail">
                    {{ buttonName }}
                  </div>
                </div>
                <div v-show="loginCodeErr" class="errMessage">{{ loginCodeErr }}</div>
              </div>
              <div class="info-content">
                <!-- 选择方式 -->
                <div class="method-container">
                  <div class="paypal-btn pay-btn" :class="{ active: payMethod === 'paypal' }"
                    @click="changPayMethod('paypal')">
                    <img loading="lazy" src="~/assets/images/store/order_box.png" alt="select pic">
                  </div>
                  <div v-show="paddleShow && isPaddleShowByProduct" class="card-btn pay-btn"
                    :class="{ active: payMethod === 'paddle' }" @click="changPayMethod('paddle')">
                    <img loading="lazy" src="~/assets/images/store/order_box.png" alt="select pic">
                  </div>
                  <div v-show="paymentModel === 2" class="wxpay-btn pay-btn pay-btn-cny"
                    :class="{ active: payMethod === 'wxpay' }" @click="changPayMethod('wxpay')">
                    <img loading="lazy" src="~/assets/images/store/order_box.png" alt="select pic">
                  </div>
                  <div v-show="paymentModel === 2" class="ali-btn pay-btn pay-btn-cny"
                    :class="{ active: payMethod === 'alipay' }" @click="changPayMethod('alipay')">
                    <img loading="lazy" src="~/assets/images/store/order_box.png" alt="select pic">
                  </div>
                </div>
                <!-- 购买区域 -->
                <!-- paypal -->
                <div v-show="!paypalLoading && payMethod === 'paypal' && paymentModel === 2" id="paypal-button">
                </div>
                <div v-show="!paypalLoading && payMethod === 'paypal' && paymentModel === 1"
                  id="paypal-button-subscript">
                </div>
                <div v-if="paypalLoading && payMethod === 'paypal'" class="load-container">
                  <svg class="load" x="0px" y="0px" viewBox="0 0 150 150">
                    <circle id="loading-inner" cx="75" cy="75" r="50" />
                  </svg>
                </div>
                <!-- 订单未确定 -->
                <div v-show="!isSureInfo">
                  <div v-if="payMethod === 'paddle'" class="info-message">
                    <el-select v-model="countryCode" filterable>
                      <template #empty>{{ $t('order.change.match') }}</template>
                      <el-option v-for="item in country.country" :key="item.value" :label="item.label"
                        :value="item.value">
                      </el-option>
                    </el-select>
                    <input v-model.trim="postCode" type="text" name="Postcode" class="postcode"
                      :placeholder="$t('order.postcode')">
                  </div>
                  <div v-if="payMethod !== 'paypal'" class="checkout" @click="payNow">{{ $t('order.checkout') }}</div>
                </div>
                <div v-show="isSureInfo">
                  <div v-show="payMethod === 'paddle'" class="info-message">
                    <div id="paddleWrapper" class="checkout-container">
                      <svg v-show="loading" class="load paddleLoad" x="0px" y="0px" viewBox="0 0 150 150">
                        <circle id="loading-inner" cx="75" cy="75" r="50" />
                      </svg>
                    </div>
                  </div>
                  <div v-show="wxpayShow && (payMethod === 'wxpay' || payMethod === 'alipay')" class="wxpay-container">
                    <div class="wxpay-content">
                      <div v-if="payMethod === 'wxpay'" class="note">{{ $t('order.wechat.scan') }}</div>
                      <div v-else class="note">{{ $t('order.alipay.scan') }}</div>
                      <span class="img-container">
                        <img v-show="loading" loading="lazy" class="loading" src="~/assets/images/store/loading.gif">
                        <div v-show="loading" class="loading">{{ $t('order.loading') }}...</div>
                        <img v-show="!loading" loading="lazy" class="qrcode" :src="qrcode">
                      </span>
                      <div class="pay-icon" v-if="payMethod === 'wxpay'">
                        <img loading="lazy" src="/images/icons/wechatpay.svg?component" alt="select pic">
                      </div>
                      <div class="pay-icon" v-else>
                        <img loading="lazy" src="/images/icons/alipay.svg?component" alt="select pic">
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div class="info-button" v-show="!isSureInfo || (payMethod === 'paddle' || payMethod === 'paypal')">
              <div class="payway">
                <Visa />
                <Master />
                <Paypal /><!-- <ApplePay /> -->
                <Jcb />
                <Unionpay />
                <American />
              </div>
              <p>{{ $t('order.change.footer[0]') }}<a href="/privacy-policy" target="_blank">{{
                $t('order.change.footer[1]') }}</a>{{ $t('order.change.footer[2]') }}<a href="/terms_of_service"
                  target="_blank">{{ $t('order.change.footer[3]') }}</a>{{ $t('order.change.footer[4]') }}</p>
            </div>
          </div>
        </div>
        <div class="order-awards">
          <div class="edu-get-btn" v-html="$t('order.windowsContact')"></div>
          <div class="security">
            <img loading="lazy" src="/images/icons/guarantee.png" width="52" alt="guarantee icon"><img loading="lazy"
              src="/images/icons/norton.png" width="88" alt="norton icon"><img loading="lazy"
              src="/images/icons/paddle.png" width="82" alt="paddle icon">
          </div>
        </div>
      </div>
    </div>
    <transition-group name="modal" tag="div">
      <div v-show="failShow" key="fail" class="failedPayModal modal" @click.self="hidModal('failShow')">
        <div class="modal-dialog" @click.self="hidModal('failShow')">
          <div class="modal-content">
            <div class="modal-header">
              <span class="close" @click.stop="hidModal('failShow')">×</span>
            </div>
            <div class="modal-body">
              <div class="failed-img"></div>
              <div class="title">{{ $t('order.error.title') }}</div>
              <div class="subtitle">{{ $t('order.error.subtitle') }}</div>
              <ul>
                <!-- <slot name="errText"></slot> -->
                <slot name="errText">
                  <li><span class="list-block"></span><span>{{ $t('order.error.tips.mac[0]') }}</span></li>
                  <li><span class="list-block"></span><span>{{ $t('order.error.tips.mac[1]') }}</span></li>
                  <li><span class="list-block"></span><span v-html="$t('order.error.tips.mac[2]')"></span></li>
                </slot>
              </ul>
              <div class="footer-text" v-html="$t('order.error.note')"></div>
            </div>
          </div>
        </div>
      </div>
      <!-- <div v-show="pendingShow" key="pending" class="pendingPayModal modal" @click.self="hidModal('pendingShow')">
        <div class="modal-dialog" @click.self="hidModal('pendingShow')">
          <div class="modal-content">
            <div class="modal-header">
              <span class="close" @click.stop="hidModal('pendingShow')">×</span>
            </div>
            <div class="modal-body">
              <div class="content"> {{ $t('order.payed.error.doing') }} </div>
              <div class="content">{{ $t('order.payed.error.pass') }}<a
                  href="mailto:support@pdfreaderpro.com">support@pdfreaderpro.com</a>{{ $t('order.payed.error.directly')
                  }}</div>
              <div class="help-button"><a href="mailto:support@pdfreaderpro.com">{{ $t('order.payed.getHelp') }}</a></div>
            </div>
          </div>
        </div>
      </div> -->
      <div v-show="waitShow" key="pending" class="waitModal modal">
        <svg class="load" x="0px" y="0px" viewBox="0 0 150 150">
          <circle id="loading-inner" cx="75" cy="75" r="50" />
        </svg>
        <div class="wait">{{ $t('nowOrder.content.wait') }}</div>
      </div>
      <div v-show="failShow || pendingShow || waitShow" key="backdrop" class="popup-backdrop"
        :class="{ in: failShow || pendingShow || waitShow }">
      </div>
    </transition-group>
    <ChangeEmail :dialogVisible="showChangeEmail" @closeDialog="showChangeEmail = false"
      @changeProductByEmail="changeProductByEmail" />
    <GetAIDialog :dialogVisible="showSendAI" @closeDialog="showSendAI = false" :orderId="orderId"
      :isUpgrade="isUpgrade" />
    <ProductNotAllow :dialogVisible="showProductNotAllow" :isPermanentBuy="isPermanentBuy"
      :isSendAIError="isSendAIError" :isSubscription="isSubscription" @closeDialog="closeProductNotAllow"
      :isUnsubscribe="isUnsubscribe" :isRefunded="isRefunded" />
  </main>
</template>

<script setup lang='ts'>
import Cookie from 'js-cookie'
import 'element-plus/theme-chalk/el-icon.css'
import 'element-plus/theme-chalk/el-scrollbar.css'
import 'element-plus/theme-chalk/el-select.css'
import 'element-plus/theme-chalk/el-option.css'
import 'element-plus/theme-chalk/el-input-number.css'
import 'element-plus/theme-chalk/el-input.css'
import 'element-plus/theme-chalk/base.css'
import { ElSelect, ElOption, ElInputNumber } from 'element-plus'
import ChangeEmail from '~/components/store/ChangeEmail.vue'
import ProductNotAllow from '~/components/store/ProductNotAllow.vue'
import GetAIDialog from '~/components/store/GetAIDialog.vue'
import country from '~/utils/country.json'
import $ajax from '~/utils/axios'
import type {
  ResponseDataType,
  OrderProduct,
} from '~/type/index';

import Left from '../assets/images/store/order/left.svg?component'
import Change from '../assets/images/store/order/change.svg?component'
import American from '../assets/images/icons/american-express.svg?component'
import Jcb from '../assets/images/icons/jcb.svg?component'
import Master from '../assets/images/icons/master-card.svg?component'
import Paypal from '../assets/images/icons/paypal.svg?component'
import Unionpay from '../assets/images/icons/unionpay-pay.svg?component'
import Visa from '../assets/images/icons/visa.svg?component'

const props = defineProps({
  code: {
    default: ''
  },
  onSale: {
    default: false
  },
  isEducation: {
    default: 0
  },
  isAI: {
    default: false
  },
  isSendAI: {
    default: false
  },
})
const $config = useRuntimeConfig().public
const i18n = useI18n()
const localHref = useLocalPath()
const route = useRoute()
const lanEnv = useLanEnv(i18n.locale.value)

// 确定商品
let userCookie: any = useCookie('pro_user')

type PriceAll = {
  // 原单价
  price: any;
  cnyPrice: any;
  // 优惠后单价
  batchPrice?: number;
  cnyBatchPrice?: number;
  // 总价
  totalPrice?: number;
  cnyTotalPrice?: number;
  // 优惠总价
  savePrice?: number;
  cnySavePrice?: number;
}
const productMapping: Record<string, any> = useProductMapping()
const productList = ref<OrderProduct[]>([])
const product = ref<OrderProduct>({})
const productId = ref('')
const isPaddleShowByProduct = ref(true)
const priceAll = ref<PriceAll>({} as PriceAll)
// 付费模式（1自动续订 2单次付费）
const paymentModel = ref<any>(0)
const isUpgrade = ref(false)
const isSubscriptionUpgrade = ref(false)
const isPermanentUpgrade = ref(false)

// 商品购买状态异常处理
const isPermanentBuy = ref(false)
const isSubscription = ref(false)
const isUnsubscribe = ref(false)
const isSendAIError = ref(false)
const isRefunded = ref(false)
const showProductNotAllow = ref(false)
const closeProductNotAllow = () => {
  isPermanentBuy.value = false
  isSubscription.value = false
  isUnsubscribe.value = false
  isSendAIError.value = false
  isRefunded.value = false
  showProductNotAllow.value = false
}

const getProductPriceForBuy = () => {
  return $ajax({
    url: $config.memberDomain + '/pdf-office-website/web/v2/getProductPriceByCode?productCode='
      + props.code + '&isEducation=' + props.isEducation + '&isActivity=' + (props.onSale ? '1' : '0') + '&isTrial=0&platformId=1' + '&userId=' + (userCookie.value ? userCookie.value.id : ''),
    method: 'get',
  })
}
const changePriceAll = (val: any) => {
  isUpgrade.value = val.typeOfPurchase === 3 || val.typeOfPurchase === 4
  isSubscriptionUpgrade.value = val.typeOfPurchase === 4
  isPermanentUpgrade.value = val.typeOfPurchase === 3
  priceAll.value.price = val.price
  priceAll.value.cnyPrice = val.cnyPrice
  if (props.isSendAI) {
    priceAll.value.batchPrice = 0
    priceAll.value.cnyBatchPrice = 0
    priceAll.value.totalPrice = 0
    priceAll.value.cnyTotalPrice = 0
    priceAll.value.savePrice = val.price
    priceAll.value.cnySavePrice = val.cnyPrice
  } else {
    priceAll.value.batchPrice = val.displayPrice
    priceAll.value.cnyBatchPrice = val.cnyDisplayPrice
    priceAll.value.totalPrice = val.displayPrice ? val.displayPrice : val.price
    priceAll.value.cnyTotalPrice = val.cnyDisplayPrice ? val.cnyDisplayPrice : val.cnyPrice
    priceAll.value.savePrice = val.displayPrice ? val.price - val.displayPrice : undefined
    priceAll.value.cnySavePrice = val.cnyDisplayPrice ? val.cnyPrice - val.cnyDisplayPrice : undefined
  }
}
const isShowSendAISchool = ref(false)
try {
  // 获取所有产品
  const { data }: any = await useAsyncData(
    () => getProductPriceForBuy()
  )
  if (data.value.code === 200) {
    productId.value = data.value.result.id
    if (data.value.result.code === 'advanced-annual-subscription-standard-year-upgrade') {
      isPaddleShowByProduct.value = false
    }
    if (data.value.result.levels === '3' && data.value.result.discountType === 2) {
      isShowSendAISchool.value = true
    }
    paymentModel.value = data.value.result.paymentModel
    product.value = data.value.result
    changePriceAll(data.value.result)
  } else if (data.value.code === 354) {
    navigateTo(localHref('/store/checkout?code=advanced-annual-subscription'), { redirectCode: 302 })
  } else if (data.value.code === 349) {
    isPermanentBuy.value = true
    showProductNotAllow.value = true
  } else {
    isSubscription.value = true
    showProductNotAllow.value = true
  }
} catch (err: any) {
  navigateTo(localHref('/store/checkout?code=advanced-annual-subscription'), { redirectCode: 302 })
}

// 支付前置条件
const email = ref<any>(userCookie.value ? userCookie.value.email : '')
const errEmail = ref('')
const loginCode = ref<any>('')
const loginCodeErr = ref('')
const emailDisabled = ref(false)
const amount = ref<number>(1)
const buttonName = ref(i18n.t('nowOrder.content.Send'))
const isCodeDisabled = ref(false)
const CountDown = ref(60)//倒计时
const timerId = ref<any>(null)
const showChangeEmail = ref(false)

const checkEmail = () => {
  if (email.value === '') {
    errEmail.value = i18n.t('order.email.empty')
    return false
  }
  const emailReg = /^[^\s@]+@[^\s@][^\s.@]*\.[^\s@]{2,}$/
  if (!emailReg.test(email.value)) {
    errEmail.value = i18n.t('order.email.invalid')
    return false
  }
  return true
}
const checkLoginCode = () => {
  if (loginCode.value.length !== 6) {
    return false
  }
  return true
}
const checkInfo = () => {
  const emailStatus = checkEmail()
  const codeStatus = checkLoginCode()
  if (emailStatus && codeStatus) {
    return true
  }
  return false
}
const sendEmail = () => {
  if (!email.value) {
    return
  }
  if (!checkEmail()) {
    return
  }
  if (!isCodeDisabled.value) {
    isCodeDisabled.value = true
    const query = `receiver=${email.value}&action=member_login&type=0&appId=1`
    $ajax({
      url: $config.memberDomain + '/member-system-sso/auth/getVerifyCode?' + query,
      method: 'get',
    }).then((res: ResponseDataType<void>) => {
      if (res.code === 200) {
        timerId.value = setInterval(() => {
          CountDown.value--
          isCodeDisabled.value = true
          buttonName.value = CountDown.value + 's'
          if (CountDown.value <= 0) {
            clearInterval(timerId.value)
            buttonName.value = i18n.t('login.code.resend')
            CountDown.value = 60
            isCodeDisabled.value = false
          }
        }, 1000)
      } else {
        clearInterval(timerId.value)
        buttonName.value = i18n.t('login.code.resend')
        CountDown.value = 60
        isDisabled.value = false
      }
    })
  }
}
const loginPlatform = usePlatform()
let loginMode = loginPlatform.isAndroid || loginPlatform.isIOS ? 'MOBILE_OFFICIAL' : 'PC_OFFICIAL'
const submitForm = async () => {
  if (!checkEmail()) {
    return
  }
  if (!checkLoginCode()) {
    return
  }
  const data = JSON.stringify({
    "email": email.value,
    "code": loginCode.value,
    "appId": "1",
    "modelDetail": loginMode,
  });
  // 获取token
  $ajax({
    url: $config.memberDomain + '/member-system-sso/auth/memberLogin',
    method: 'POST',
    data,
    headers: {
      'Content-Type': 'application/json',
    },
  }).then((res: ResponseDataType<void>) => {
    if (res.code === 200) {
      Cookie.set('pro_access_token', res.result.access_token, { expires: 30 })
      // 获取用户信息
      const token = Cookie.get('pro_access_token')
      $ajax({
        url: $config.memberDomain + '/member-system-sso/user/info?model=' + loginMode,
        method: 'get',
        headers: {
          'Authorization': 'Bearer ' + token,
        }
      }).then(async (res: ResponseDataType<void>) => {
        if (res.code === 200) {
          let user = useUserInfo(res.result)
          Cookie.set('pro_user', JSON.stringify(user), { expires: 30 })
          userCookie.value = user
          window.location.reload()
        }
      })
    } else if (res.code === 309) {
      loginCodeErr.value = i18n.t('login.code.err')
    }
  })
}
const clearErr = (ele: string) => {
  if (ele === 'coupon') {
    couponErr.value = ''
    coupon_code.value = ''
    isDisabled.value = false
  } else if (ele === 'email') {
    errEmail.value = ''
  } else if (ele === 'code') {
    loginCodeErr.value = ''
  }
}
// 更改邮件
const changeProductByEmail = async (userInfo: any) => {
  window.location.reload()
}

// 处理支付
const payCurrency = ref('USD')
const payMethod = ref('paypal')
const isSureInfo = ref(false)
// 数量超过100不显示paddle
const paddleShow = ref(amount.value <= 100)
const paypalLoading = ref(true)
const countryCode = ref(lanEnv.isZh ? 'CN' : 'US')
const postCode = ref('')
const loading = ref(false)
const qrcode = ref('')
const wxpayShow = ref(false)
// 轮询订单状态
const timer = ref<any>(null)
const initTimer = ref<any>(null)
const initPaddleTimer = ref<any>(null)
const isLoading = ref(false)
const orderId = ref('')
const failShow = ref(false)
const pendingShow = ref(false)
const waitShow = ref(false)
// 赠送ai
const showSendAI = ref(false)

// 处理支付状态失败，等待
const handleCheckoutError = () => {
  if (timer.value) {
    clearTimeout(timer.value)
    timer.value = null
  }
  if (payMethod.value === 'wxpay' || payMethod.value === 'alipay') {
    wxpayShow.value = false
  }
  isSureInfo.value = false
  if (showProductNotAllow.value) {
    return
  }
  failShow.value = true
}
const hidModal = (ele: string) => {
  if (ele === 'pendingShow') {
    pendingShow.value = !pendingShow.value
  } else if (ele === 'failShow') {
    failShow.value = !failShow.value
  }
}

// 处理数量
const RepeatNumberClick = ref(false)
const changeAmount = async () => {
  if (typeof amount.value !== 'number') {
    amount.value = 1
  }
  if (amount.value > 100 && paddleShow.value) {
    paddleShow.value = false
    if (payMethod.value === 'paddle') {
      payMethod.value = 'paypal'
    }
  }

  if (amount.value <= 100 && !paddleShow.value) {
    paddleShow.value = true
  }
  clearErr('coupon')
  if (RepeatNumberClick.value) return
  RepeatNumberClick.value = true
  const res: ResponseDataType<void> = await $ajax({
    method: 'get',
    url: $config.memberDomain + '/pdf-office-website/web/getBatchProductPrice?productId=' + productId.value + "&num=" + amount.value,
  })
  RepeatNumberClick.value = false
  if (res.code === 200) {
    priceAll.value.price = res.result.price
    priceAll.value.cnyPrice = res.result.cnyPrice
    priceAll.value.batchPrice = res.result.batchPrice
    priceAll.value.cnyBatchPrice = res.result.cnyBatchPrice
    priceAll.value.totalPrice = res.result.totalPrice
    priceAll.value.cnyTotalPrice = res.result.cnyTotalPrice
    priceAll.value.savePrice = Math.round((res.result.price * amount.value - res.result.totalPrice) * 100) / 100
    priceAll.value.cnySavePrice = Math.round((res.result.cnyPrice * amount.value - res.result.cnyTotalPrice) * 100) / 100
    if (amount.value === 1 && route.query.coupon_code) {
      coupon_code.value = route.query.coupon_code as string
      couponShow.value = true
      checkCouponCode()
    }
  } else {
    failShow.value = true
  }
}

// 优惠卷
const couponShow = ref(false)
const coupon_code = ref('')
const couponErr = ref('')
const isDisabled = ref(false)

// 验证 CouponCode
const RepeatCouponClick = ref(false)
const checkCouponCode = () => {
  if (props.isEducation === 1 || props.isSendAI || isUpgrade.value) {
    coupon_code.value = ''
    return
  }
  if (coupon_code.value === '') {
    couponErr.value = i18n.t('order.coupon.empty')
    return false
  }
  if (couponErr.value !== '') {
    clearErr('coupon')
  }
  const token = Cookie.get('pro_access_token')
  if (RepeatCouponClick.value) return
  RepeatCouponClick.value = true
  $ajax({
    method: 'get',
    url: $config.memberDomain + '/pdf-office-website/web/checkCoupon?productId=' + productId.value + "&code=" + coupon_code.value,
  }).then((res: ResponseDataType<void>) => {
    RepeatCouponClick.value = false
    if (res.code === 200) {
      priceAll.value.price = res.result.price
      priceAll.value.cnyPrice = res.result.cnyPrice
      priceAll.value.batchPrice = res.result.displayPrice
      priceAll.value.cnyBatchPrice = res.result.cnyDisplayPrice
      priceAll.value.totalPrice = (res.result.displayPrice) ? (res.result.displayPrice) : res.result.price
      priceAll.value.cnyTotalPrice = res.result.cnyDisplayPrice ? res.result.cnyDisplayPrice : res.result.cnyPrice
      priceAll.value.savePrice = (res.result.displayPrice) ? res.result.price - (res.result.displayPrice) : undefined
      priceAll.value.cnySavePrice = (res.result.cnyDisplayPrice) ? res.result.cnyPrice - res.result.cnyDisplayPrice : undefined
      isDisabled.value = true
    } else if (res.code === 350) {
      couponErr.value = i18n.t('nowOrder.content.coupon.exist')
    } else if (res.code === 351) {
      couponErr.value = i18n.t('nowOrder.content.coupon.Wrong')
    } else if (res.code === 352) {
      couponErr.value = i18n.t('nowOrder.content.coupon.product')
    } else {
      couponErr.value = i18n.t('nowOrder.content.coupon.expired')
    }
  }).catch((err) => {
    console.log(err)
  })
}
// 查询支付状态
const getState = (trade_no: string) => {
  const token = Cookie.get('pro_access_token')
  $ajax({
    method: 'GET',
    url: $config.memberDomain + '/pdf-office-website/order/getStateByOrderId?orderId=' + trade_no,
    headers: {
      'Authorization': 'Bearer ' + token,
    }
  })
    .then(async (res: ResponseDataType<void>) => {
      if (res.result.status === 'COMPLETED') {
        orderId.value = trade_no
        clearTimeout(timer.value)
        waitShow.value = false
        if (product.value.paymentModel === 1 && product.value.levels === '3') {
          // 判断是高级订阅后，获取用户信息判断是否展示领取ai
          const { data } = await useAsyncData(
            () => $ajax({
              url: $config.memberDomain + '/member-system-sso/user/info?model=' + loginMode,
              method: 'get',
              headers: {
                'Authorization': 'Bearer ' + token,
              }
            })
          )
          const res: ResponseDataType<void> = data.value as ResponseDataType<void>
          if (res.code === 200) {
            if (res.result.isShowGetAiButton === '3') {
              showSendAI.value = true
              return
            }
          }
        }
        window.location.href = localHref('/store/order/status?out_trade_no=' + trade_no)
      } else if (res.result.status === 'REFUNDED') {
        clearTimeout(timer.value)
        waitShow.value = false
        isRefunded.value = true
        showProductNotAllow.value = true
      } else {
        timer.value = setTimeout(getState, 4000, trade_no)
      }
    })
    .catch(function (error) {
      handleCheckoutError()
      console.error('server error', error, payMethod.value, trade_no, route.path)
    })
}


// 改变支付方式
watch(payMethod, (value: string) => {
  if (value === 'wxpay' || value === 'alipay') {
    payCurrency.value = 'CNY'
  } else {
    payCurrency.value = 'USD'
  }
  clearTimeout(timer.value)
})
if (i18n.locale.value === 'zh-cn' && product.value.paymentModel === 2) {
  payMethod.value = 'wxpay'
}
const changPayMethod = (value: string) => {
  if (payMethod.value === value) return
  isSureInfo.value = false
  payMethod.value = value
}
// 获取支付data
const getRequestData = (payMethod: string) => {
  const payMethodMapping: Record<string, number> = {
    'paypal': 0,
    'alipay': 1,
    'wxpay': 2,
    'paddle': 3,
  }
  let priceData: number | undefined = 0
  if (payMethod === 'alipay' || payMethod === 'wxpay') {
    priceData = priceAll.value.cnyTotalPrice
  } else {
    priceData = priceAll.value.totalPrice
  }
  type PriceData = {
    productId: string;
    platformId: string;
    paymentMethod: number;
    price: number | undefined;
    couponCode: string;
    customerEmail: string;
    customerCountry: string;
    customerPostcode: string;
    model: string;
    num?: number
  }
  let data: PriceData = {
    "productId": productId.value,
    "platformId": '1',
    "paymentMethod": payMethodMapping[payMethod],
    "price": priceData,
    "couponCode": coupon_code.value,
    "customerEmail": email.value,
    "customerCountry": countryCode.value,
    "customerPostcode": postCode.value,
    "model": loginMode,
    // "num": amount.value
  }
  if (paymentModel.value === 2) {
    data.num = amount.value
  }
  return data
}
// 创建订单
const createOrder = () => {
  const token = Cookie.get('pro_access_token')
  const reqData = getRequestData(payMethod.value)
  return $ajax({
    method: 'POST',
    url: $config.memberDomain + '/pdf-office-website/order/v2/createOrder',
    data: JSON.stringify(reqData),
    headers: {
      'Content-Type': 'application/json',
      'Authorization': 'Bearer ' + token,
    }
  })
}
const createSubscription = () => {
  const token = Cookie.get('pro_access_token')
  const reqData = getRequestData(payMethod.value)
  return $ajax({
    method: 'POST',
    url: $config.memberDomain + '/pdf-office-website/order/v2/createSubscription',
    data: JSON.stringify(reqData),
    headers: {
      'Content-Type': 'application/json',
      'Authorization': 'Bearer ' + token,
    }
  })
}
// 处理支付
const buyNow = async () => {
  if (isLoading.value) { return }
  isLoading.value = true
  loading.value = true
  if (payMethod.value === 'wxpay' || payMethod.value === 'alipay') {
    wxpayShow.value = true
  }
  let res: any = {}
  if (product.value.paymentModel === 2) {
    res = await createOrder()
  } else {
    res = await createSubscription()
  }
  if (res.code === 200) {
    isLoading.value = false
    if (timer.value) {
      clearTimeout(timer.value)
    }
    loading.value = false
    orderId.value = res.result.orderId
    if (payMethod.value === 'wxpay' || payMethod.value === 'alipay') {
      console.log(res.result)
      qrcode.value = res.result.qrcode
      timer.value = setTimeout(getState, 4000, orderId.value)
      return
    }
    if (payMethod.value === 'paddle') {
      //@ts-ignore
      Paddle.Checkout.open({
        method: 'inline', // set to `inline`
        override: res.result.payHref,
        allowQuantity: false,
        disableLogout: true,
        country: countryCode.value,
        postcode: postCode.value,
        locale: lanEnv.isZh ? 'zh-Hans' : 'en',
        frameTarget: 'checkout-container', // className of your checkout <div>
        frameInitialHeight: 450, // 450 or above
        frameStyle: 'width:100%; min-width:286px; background-color: transparent; border: none;' // `min-width` must be set to `286px` or above with checkout padding off; `312px` with checkout padding on.
      })
      return
    }
    window.location.href = res.result.payHref
  } else if (res.code === 331) {
    isUnsubscribe.value = true
    showProductNotAllow.value = true
    isLoading.value = false
    handleCheckoutError()
  } else if (res.code === 369) {
    isSendAIError.value = true
    showProductNotAllow.value = true
    isLoading.value = false
    handleCheckoutError()
  } else {
    isLoading.value = false
    handleCheckoutError()
  }
}
const payNow = async () => {
  if (!userCookie.value) {
    checkInfo()
    return
  }
  if (!checkEmail()) return
  isSureInfo.value = true
  const paddleWrapper: any = window.document.getElementById('paddleWrapper')
  const iframe: HTMLElement = paddleWrapper.getElementsByTagName('iframe')[0]
  if (payMethod.value !== 'paddle' && iframe) {
    paddleWrapper.removeChild(iframe)
  }
  buyNow()
}
// 初始化paddle
const initPaddle = () => {
  if ($config.MODE_ENV !== 'production') {
    //@ts-ignore
    Paddle.Environment.set('sandbox')
  }
  //@ts-ignore
  Paddle.Setup({
    vendor: $config.vendorData,
    eventCallback(data: any) {
      // The data.event will specify the event type
      if (data.event === 'Checkout.Complete') {
        route.query.debug && console.log(data.eventData) // Data specifics on the event
        // Get the state of the transaction
        timer.value = setTimeout(getState, 1000, orderId.value)
      } else if (data.event === 'Checkout.Close') {
        console.log('Cancel') // Data specifics on the event
      }
    }
  })
}

onMounted(() => {
  // 验证优惠卷
  if (route.query.coupon_code) {
    coupon_code.value = route.query.coupon_code as string
    couponShow.value = true
    checkCouponCode()
  }
  // 处理数量
  if (route.query.userNum && props.isEducation !== 1 && paymentModel.value === 2) {
    amount.value = parseInt(route.query.userNum as string)
    changeAmount()
  }
  initPaddleTimer.value = setInterval(() => {
    //@ts-ignore
    if (window.Paddle) {
      clearInterval(initPaddleTimer.value)
      initPaddle()
    }
  }, 50)
  // 动态加载paypal的js文件
  const scriptElement = document.createElement('script')
  scriptElement.src = `https://www.paypal.com/sdk/js?client-id=${$config.client_id}&vault=true&disable-funding=credit,card&debug=false`
  document.head.appendChild(scriptElement)
  scriptElement.async = true
  initTimer.value = setInterval(() => {
    //@ts-ignore
    if (window.paypal && paypal.Buttons) {
      clearInterval(initTimer.value)
      if (product.value.paymentModel === 2) {
        bindPaypalBtn()
      } else {
        bindPaypalSubscriptionBtn()
      }
    }
  }, 50)
})
onBeforeUnmount(() => {
  clearInterval(initTimer.value)
  clearInterval(initPaddleTimer.value)
})
// 订阅制购买
const bindPaypalSubscriptionBtn = async () => {
  //@ts-ignore
  await paypal.Buttons({
    style: {
      layout: 'horizontal',
      label: 'buynow',
      fundingicons: false, // optional
      branding: true, // optional
      size: 'responsive', // small | medium | large | responsive
      shape: 'rect', // pill | rect
      color: 'blue', // gold | blue | silve | black
      tagline: false,
      height: 46
    },
    // paypal初始化成功
    onInit() {
      paypalLoading.value = false
    },
    // paypal按钮被点击
    onClick(data: any, actions: any) {
      if (!userCookie.value) {
        checkInfo()
        return actions.reject()
      }
      if (!checkEmail()) {
        return actions.reject()
      }
    },
    // 创建订阅订单
    createSubscription: async function () {
      // 根据返回的数据获取订阅ID
      // return data.data.third_trade_no
      const res: ResponseDataType<void> = await createSubscription()

      if (res.code === 331) {
        isUnsubscribe.value = true
        showProductNotAllow.value = true
        return
      } else if (res.code === 369) {
        isSendAIError.value = true
        showProductNotAllow.value = true
        return
      } else if (res.code !== 200) {
        handleCheckoutError()
        return
      }
      orderId.value = res.result.orderId
      return res.result.thirdOrderNo
    },
    // 支付成功
    onApprove: function (data: any, actions: any) {
      waitShow.value = true
      timer.value = setTimeout(getState, 4000, orderId.value)
    },
    // 支付取消
    onCancel(data: any, actions: any) {
    },
    // 报错
    onError(err: any) {
      handleCheckoutError()
    }
  })
    .render('#paypal-button-subscript')
}
// 买断制购买
const bindPaypalBtn = async () => {
  //@ts-ignore
  await paypal.Buttons({
    style: {
      layout: 'horizontal',
      label: 'buynow',
      fundingicons: false, // optional
      branding: true, // optional
      size: 'responsive', // small | medium | large | responsive
      shape: 'rect', // pill | rect
      color: 'blue', // gold | blue | silve | black
      tagline: false,
      height: 46
    },
    onInit() {
      paypalLoading.value = false
    },
    onClick(data: any, actions: any) {
      if (!userCookie.value) {
        checkInfo()
        return actions.reject()
      }
      if (!checkEmail()) {
        return actions.reject()
      }
      return actions.resolve()
    },
    createOrder: async function () {
      // 根据返回的数据获取订阅ID
      // return data.data.third_trade_no
      const res: ResponseDataType<void> = await createOrder()
      if (res.code === 331) {
        isUnsubscribe.value = true
        showProductNotAllow.value = true
        return
      } else if (res.code === 369) {
        isSendAIError.value = true
        showProductNotAllow.value = true
        return
      } else if (res.code !== 200) {
        handleCheckoutError()
        return
      }
      orderId.value = res.result.orderId
      return res.result.thirdOrderNo
    },
    onApprove: function (data: any, actions: any) {
      waitShow.value = true
      timer.value = setTimeout(getState, 4000, orderId.value)
    },
    onCancel(data: any, actions: any) {
    },
    onError(err: any) {
      console.error(err)
      handleCheckoutError()
    }
  })
    .render('#paypal-button')
}

// 回到上一级
const goBack = () => {
  if (document.referrer && document.referrer !== window.location.href) {
    window.location.href = document.referrer;
  } else {
    window.location.href = localHref('/store'); // fallback 跳转地址
  }
}
</script>

<style scoped lang='scss'>
// 自转
@keyframes loading {
  0% {
    -webkit-transform: rotate(0);
    transform: rotate(0);
  }

  100% {
    -webkit-transform: rotate(360deg);
    transform: rotate(360deg);
  }
}

@keyframes loading-circle {
  0% {
    stroke-dashoffset: 0;
  }

  100% {
    stroke-dashoffset: -600;
  }
}

.load {
  width: 46px;
  -webkit-animation: loading 3s linear infinite;
  animation: loading 3s linear infinite;

  &.paddleLoad {
    #loading-inner {
      stroke: #ccc;
    }
  }

  #loading-inner {
    stroke-dashoffset: 0;
    stroke-dasharray: 300;
    stroke-width: 6;
    stroke-miterlimit: 10;
    stroke-linecap: round;
    -webkit-animation: loading-circle 2s linear infinite;
    animation: loading-circle 2s linear infinite;
    stroke: #0097ff;
    fill: transparent;
  }
}

.order-container {
  font-family: Ubuntu;
  padding-top: 80px;
  padding-bottom: 80px;
  min-height: 100vh;
  background: #f3f3f3;

  .store-back {
    margin: 0 auto;
    max-width: 960px;
    padding-top: 33px;
    font-size: 18px;
    line-height: 26px;
    color: #B7BABF;

    span {
      display: flex;
      align-items: center;
      cursor: pointer;
    }

    svg {
      vertical-align: middle;
    }
  }

  .store-content {
    max-width: 960px;
    min-height: 530px;
    margin: 11px auto 20px;
    box-shadow: 0px 1px 4px 0px #1018281A;
    background: #fff;
    border-radius: 8px;
    padding: 32px 48px;
    display: flex;

    .product-container {
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      position: relative;
      width: 55%;

      .product-forbid {
        cursor: not-allowed;
        background: #fafafa4d;
        z-index: 2;
        position: absolute;
        width: 100%;
        height: 100%;
        top: 0;
        left: 0;
      }

      .product-top {
        .order-title {
          font-size: 20px;
          font-weight: 700;
          line-height: 32px;
          color: #101828;
          margin-bottom: 24px;
          padding-bottom: 12px;
          border-bottom: 1px solid #E6E6E6;
        }

        .product-info {
          display: flex;
          justify-content: space-between;

          .product-title {
            font-size: 16px;
            font-weight: 500;
            line-height: 24px;
            color: #101828;
          }

          .product-desc {
            margin-top: 4px;
            font-size: 14px;
            line-height: 20px;
            color: #B7BABF;
          }

          .product-nota {
            font-size: 16px;
            font-weight: 500;
            line-height: 24px;
            color: #0773ED;
          }
        }

        .product-send-school {
          margin-top: 20px;
          background: #EDF8FF;
          border-radius: 20px;
          padding: 4px 10px;
          display: inline-block;
          font-size: 14px;
          line-height: 20px;
          color: #208DD3;

          span {
            font-weight: 600;
          }
        }

        .product-number {
          display: flex;
          flex-direction: row-reverse;
          margin-top: 12px;
          position: relative;
          margin-bottom: 40px;

          .number-more {
            text-align: right;
            position: absolute;
            bottom: -8px;
            right: 0;
            transform: translate(0, 100%);
            font-size: 14px;
            line-height: 20px;
            color: #0773ED;

            a {
              color: #0773ED;
              text-decoration: underline;
            }
          }

          :deep(.el-input-number) {
            width: 125px;
            border: #E2E3E5 1px solid;
            border-radius: 4px;

            &.is-disabled {

              .el-input-number__decrease,
              .el-input-number__increase {
                background: #f5f7fa;
              }
            }

            .el-input-number__decrease,
            .el-input-number__increase {
              background: #FFFFFF;
              top: 0;
              bottom: 0;

              .el-icon {
                color: #101828;
              }
            }

            .el-input-number__decrease {
              border-right: 1px solid #E2E3E5;
              border-radius: 4px 0 0 4px;
              left: 0;
            }

            .el-input-number__increase {
              border-left: 1px solid #E2E3E5;
              border-radius: 0px 4px 4px 0px;
              right: 0;
            }

            .el-input__wrapper {
              box-shadow: none;
            }

            .is-disabled {
              background: #F1F1F2;
            }
          }
        }
      }

      .product-bottom {
        margin-top: 40px;

        .coupon-container {
          width: 100%;
          margin-top: 42px;

          .coupon-input-btn {
            display: inline-block;
            text-decoration: none;
            font-size: 14px;
            margin: 40px auto 13px;
            color: #0097ff;
            background-color: transparent;
            outline: none;

            &:hover {
              color: #007aff;
              text-decoration: underline;
            }
          }

          .coupon-content {
            position: relative;

            .coupon-code {
              display: inline-block;
              width: 330px;
              height: 46px;
              padding-left: 18px;
              margin-right: 10px;
              border: 1px solid #ccc;
              border-radius: 4px;
              color: #333;
              font-size: 15px;
              line-height: 20px;
              vertical-align: middle;

              &.err {
                border-color: #FE3F3E;
              }

              &.disabled {
                cursor: not-allowed;
              }

              &:focus {
                border-color: #0097ff;
                outline: none;
              }
            }

            .errImg {
              position: absolute;
              top: 18px;
              left: 305px;
            }

            .coupon-apply-btn {
              width: 80px;
              height: 46px;
              font-size: 14px;
              border-radius: 4px;
              border: solid 1px #0097ff;
              color: #0097ff;
              background-color: #fff;
              cursor: pointer;

              &:focus {
                outline: none;
              }

              &.disabled {
                color: rgba(0, 0, 0, 0.38);
                border: 1px solid rgba(0, 0, 0, 0.38);
                cursor: default;
              }
            }

            .text-danger {
              height: 21px;
              margin-top: 5px;
              color: #fe3f3e;
              font-size: 14px;
            }
          }
        }

        .price-container {
          width: auto;
          display: flex;
          justify-content: space-between;
          text-align: right;
          font-size: 14px;
          color: rgba(166, 178, 191, 1);
          line-height: 20px;

          .price-text {
            text-align: left;
            display: inline-block;
            margin-right: 26px;

            .list-price-text {
              margin-bottom: 8px;
            }

            .total-text {
              margin-top: 28px;
              font-size: 24px;
              color: #101828;
              line-height: 36px;
              font-weight: 700;
            }
          }

          .price-num {
            display: inline-block;
            font-size: 16px;
            font-weight: 700;
            line-height: 24px;
            color: #404653;


            .list-price-num {
              margin-bottom: 8px;
            }

            .total-num {
              margin-top: 12px;
              font-size: 36px;
              font-family: Helvetica-Bold, Helvetica;
              font-weight: bold;
              color: #0773ED;
              line-height: 48px;
            }

            span {
              display: inline-block;
            }
          }
        }
      }
    }

    .price-line {
      border: #F1F1F2 1px solid;
      margin: 0 24px;
    }

    .info-container {
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      width: 40%;

      .info-top {
        .info-title {
          font-size: 20px;
          font-weight: 700;
          line-height: 32px;
          color: #101828;
        }

        .info-desc {
          margin-top: 12px;
          font-size: 12px;
          line-height: 16px;
          text-align: left;
          color: #4F5862;
          margin-bottom: 16px;
        }

        .info-personal {
          position: relative;
          padding-bottom: 18px;

          .input-info {
            display: flex;
            justify-content: space-between;
            align-items: center;
            font-size: 14px;
            line-height: 20px;
            color: #404653;
            margin-bottom: 8px;

            span {
              font-size: 18px;
              line-height: 28px;
              color: #F04438;
            }

            .change {
              color: #065CBC;
              cursor: pointer;

              &:hover {
                color: #3091FF;
              }
            }
          }

          input {
            width: 100%;
            border: #E2E3E5 1px solid;
            padding: 6px 12px;
            font-size: 14px;
            line-height: 20px;
            border-radius: 4px;

            &:focus {
              border-color: rgba(0, 151, 255, 1);
              outline: none;
            }

            &:disabled {
              background: #F1F1F2;
              cursor: not-allowed;
            }
          }

          .errMessage {
            position: absolute;
            bottom: 0px;
            color: #fc4747;
            font-size: 12px;
            line-height: 17px;
            min-height: 17px;
          }

          .code-input {
            display: flex;

            input {
              width: calc(100% - 65px);
            }

            .button {
              flex-shrink: 0;
              min-width: 65px;
              text-align: center;
              padding: 0 8px;
              background: #0773ED;
              border-radius: 4px;
              color: #FFFFFF;
              cursor: pointer;
              font-size: 14px;
              line-height: 32px;


              &:hover {
                background: #3091FF;
              }
            }

            .bgNone {
              background: #82BDFF;
              color: #FFFFFF66;
              cursor: not-allowed;

              &:hover {
                background: #82BDFF;
              }
            }

            .bgColor {

              top: 1px;
              right: 1.5px;
              line-height: 38px;
              background-color: #FFFFFF;
              border: 1px solid #E2E3E5;
              cursor: not-allowed;
              color: #101828;
              font-weight: 500;


              &:hover {
                background-color: #FFFFFF;
              }
            }
          }
        }

        .info-content {

          // 支付方式
          .method-container {
            font-size: 0;
            display: flex;
            margin-top: 10px;

            .pay-btn {
              position: relative;
              display: inline-block;
              width: 21.5882%;
              height: 30px;
              border-radius: 3px;
              border: 1px solid #cacaca;
              cursor: pointer;

              img {
                display: none;
                position: absolute;
                bottom: -1px;
                right: -1px;
                width: 12px;
              }

              &.active {
                border-color: #0097ff;

                img {
                  display: inline;
                }
              }
            }

            .card-btn {
              margin-right: 2.9412%;
              background: url('/images/icons/card.svg') center no-repeat;
            }

            .paypal-btn {
              width: 21.5882%;
              margin-right: 2.9412%;
              background: url('/images/icons/paypal_icon.svg') center no-repeat;
              background-size: 71.4286% auto;
            }

            .pay-btn-cny {
              width: 21.5882%;
            }

            .wxpay-btn {
              margin-right: 2.9412%;
              background: url('/images/icons/wechatpay.svg') center no-repeat;
              background-size: 48px auto;
            }

            .ali-btn {
              background: url('/images/icons/alipay.svg') center no-repeat;
              background-size: 48px auto;
            }
          }

          // paypal
          #paypal-button {
            margin-top: 24px;
          }

          #paypal-button-subscript {
            margin-top: 24px;
          }

          .load-container {
            margin-top: 24px;
            text-align: center;
          }

          // paddle
          .info-message {
            display: flex;
            justify-content: space-between;
            margin-top: 24px;

            input {
              display: inline-block;
              height: 40px;
              padding-left: 19px;
              line-height: 20px;
              border: 1px solid #cacaca;
              border-radius: 4px;
              color: #333;
              font-size: 15px;

              &.err {
                border-color: #FC4747;
              }

              &:focus {
                border-color: rgba(0, 151, 255, 1);
                outline: none;
              }

              &.postcode {
                width: 41.176%;
              }
            }

            :deep(.el-select) {
              width: 56.47%;

              .el-select__wrapper {
                align-items: center;
                box-shadow: 0 0 0 1px #dcdfe6 inset;
                box-sizing: border-box;
                display: flex;
                font-size: 14px;
                gap: 6px;
                line-height: 24px;
                min-height: 32px;
                padding: 4px 12px;
                position: relative;
                text-align: left;
                transition: var(--el-transition-duration);
                border-radius: 4px;
                color: #333;
                font-size: 15px;
                height: 100%;
                outline: none;
                padding-left: 10px;
              }
            }
          }

          .checkout {
            height: 46px;
            margin-top: 24px;
            line-height: 46px;
            color: #FFFFFF;
            background-color: #0773ED;
            border-radius: 4px;
            text-align: center;
            font-size: 16px;
            font-weight: bold;
            cursor: pointer;

            &:hover {
              background-color: #3091FF;
            }
          }

          // paddle支付
          .checkout-container {
            width: 100%;
            display: flex;
            align-items: center;
            justify-content: center;
            min-height: 450px;
          }

          // 微信，支付宝支付
          .wxpay-container {
            display: flex;
            align-items: center;
            justify-content: center;

            .wxpay-content {
              margin-top: 40px;
              padding: 20px;
              border: 0.78px solid #CACACA;
              text-align: center;
              border-radius: 4px;

              .note {
                font-size: 12px;
                font-weight: 700;
                line-height: 26px;
                color: #000000;
              }

              .img-container {
                display: block;
                width: 186px;
                margin: 0 auto;

                img {
                  width: 100%;
                }

                img.loading {
                  width: calc(100% - 40px);
                  margin-bottom: 10px;
                }

                div.loading {
                  font-size: 14px;
                  color: rgba(51, 51, 51, 1);
                  line-height: 20px;
                  margin-bottom: 10px;
                }
              }
            }
          }
        }
      }

      .info-button {
        .payway {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-top: 12px;
          margin-bottom: 12px;
        }

        p {
          font-size: 14px;
          line-height: 20px;
          color: #999;
          text-align: center;
          // white-space: nowrap;

          a {
            color: #1EB3F9;

            &:hover {
              color: #007aff;
              text-decoration: underline;
            }
          }
        }
      }
    }
  }

  // 奖章
  .order-awards {
    :deep(.edu-get-btn) {
      width: 100%;
      margin-top: 22px;
      font-size: 14px;
      color: #99A6B2;
      line-height: 24px;
      text-align: center;

      a {
        color: #0097ff;

        &:hover {
          color: #007aff;
          text-decoration: underline;
        }
      }
    }

    .security {
      display: flex;
      justify-content: space-between;
      align-items: baseline;
      width: 100%;
      max-width: 312px;
      margin: 20px auto 0;
      padding-bottom: 40px;
    }

    @media screen and (max-width: 929px) {
      margin-top: 0;
      padding-bottom: 20px;
    }
  }
}

//弹窗
.modal {
  position: fixed;
  top: 0;
  right: 0;
  bottom: 0;
  left: 0;
  z-index: 1050;
  overflow: auto;

  .modal-dialog {
    -webkit-transform: translate(0, 0);
    -ms-transform: translate(0, 0);
    -o-transform: translate(0, 0);
    transform: translate(0, 0);
    -webkit-transition: -webkit-transform 0.3s ease-out;
    -moz-transition: -moz-transform 0.3s ease-out;
    -o-transition: -o-transform 0.3s ease-out;
    transition: transform 0.3s ease-out;
  }
}

.failedPayModal {
  .modal-dialog {
    display: flex;
    align-items: center;
    max-width: 506px;
    min-height: 100%;
    margin: 0 auto;

    .modal-content {
      position: relative;
      max-width: 506px;
      padding: 30px 48px 48px;
      box-shadow: 0 5px 15px rgba(0, 0, 0, 0.5);
      background-color: #fff;
      border: 1px solid rgba(0, 0, 0, 0.2);
      border-radius: 6px;
    }

    .modal-header {
      padding-top: 20px;

      .close {
        position: absolute;
        top: 15px;
        right: 15px;
        font-size: 21px;
        font-weight: bold;
        color: #000;
        opacity: 0.2;
        line-height: 1;
        cursor: pointer;

        &:hover {
          color: #000;
          text-decoration: none;
          opacity: 0.5;
        }
      }
    }

    .modal-body {
      :deep(a) {
        color: #0097ff;

        &:hover {
          color: #007aff;
          text-decoration: underline;
        }
      }

      .failed-img {
        width: 160px;
        height: 90px;
        margin: 0 auto;
        background: url('~/assets/images/store/pop_pic_payfail.png') no-repeat;
      }

      .title {
        font-size: 24px;
        font-family: Arial-BoldMT;
        font-weight: bold;
        color: rgba(51, 51, 51, 1);
        line-height: 32px;
        text-align: center;
        margin-bottom: 24px;
      }

      .subtitle {
        font-size: 16px;
        font-family: ArialMT;
        color: rgba(51, 51, 51, 1);
        line-height: 22px;
        margin-bottom: 10px;
      }

      ul {
        margin-bottom: 16px;
        padding-left: 15px;

        :deep(li) {
          font-size: 16px;
          font-family: ArialMT;
          color: rgba(51, 51, 51, 1);
          line-height: 22px;
          margin-bottom: 16px;
          list-style: url('~/assets/images/store/pop_ic_point.png');
        }
      }

      .footer-text {
        font-size: 14px;
        font-style: italic;
        font-family: ArialMT;
        color: rgba(153, 153, 153, 1);
        line-height: 18px;
      }
    }
  }
}

.pendingPayModal {
  .modal-dialog {
    display: flex;
    align-items: center;
    max-width: 506px;
    min-height: 100%;
    margin: 0 auto;

    .modal-content {
      position: relative;
      padding: 30px 48px;
      box-shadow: 0 5px 15px rgba(0, 0, 0, 0.5);
      background-color: #fff;
      border: 1px solid rgba(0, 0, 0, 0.2);
      border-radius: 6px;
    }

    .modal-header {
      .close {
        position: absolute;
        top: 15px;
        right: 15px;
        font-size: 21px;
        font-weight: bold;
        color: #000;
        opacity: 0.2;
        line-height: 1;
        cursor: pointer;

        &:hover {
          color: #000;
          text-decoration: none;
          opacity: 0.5;
        }
      }
    }

    .modal-body {
      .content {
        margin-bottom: 16px;
        font-size: 16px;
        color: #333333;
        line-height: 22px;

        a {
          color: #0097ff;

          &:hover {
            color: #007aff;
            text-decoration: underline;
          }
        }
      }

      .help-button {
        text-align: center;

        a {
          display: inline-block;
          width: 164px;
          height: 50px;
          margin: 0 auto;
          border-radius: 33px;
          line-height: 50px;
          background: linear-gradient(128deg, #0097ff 0%, #0070ff 100%);
          text-align: center;
          color: #fff;
          font-size: 15px;
          font-weight: bold;

          &:hover {
            background: #006aee;
          }
        }
      }
    }
  }
}

.waitModal {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  width: 100%;

  .wait {
    font-size: 24px;
    font-weight: 500;
    line-height: 36px;
    color: #0773ED;
  }
}

.popup-backdrop {
  position: fixed;
  top: 0;
  right: 0;
  bottom: 0;
  left: 0;
  z-index: 1040;
  background-color: #000;
  opacity: 0.2;
}

@media screen and (max-width: 929px) {
  .order-container {
    padding-top: 56px;

    .store-back {
      padding-top: 18px;
      font-size: 16px;
    }

    .store-content {
      border-radius: 0px;
      padding: 0;
      display: flex;
      flex-direction: column;
      box-shadow: unset;
      background: unset;

      .product-container {
        width: 100%;
        padding: 20px 24px;
        border-radius: 8px;
        box-shadow: 0px 1px 4px 0px #1018281A;
        background: #fff;

        .product-forbid {
          cursor: not-allowed;
          background: #fafafa4d;
          z-index: 2;
          position: absolute;
          width: 100%;
          height: 100%;
          top: 0;
          left: 0;
        }

        .product-top {

          .product-info {
            flex-direction: column;

            .product-nota {
              text-align: right;
            }
          }
        }

        .product-bottom {
          .coupon-container {
            margin-top: 32px;
            padding-top: 0px;

            .coupon-input-btn {
              margin: 0px auto 42px;
            }

            .coupon-content {

              .coupon-code {
                width: calc(100% - 80px);
                height: 32px;
                padding-left: 6px;
                font-size: 12px;
              }

              .errImg {
                top: 8px;
                left: unset;
                right: 85px;
              }

              .coupon-apply-btn {
                width: 70px;
                height: 32px;
                font-size: 12px;
              }

              .text-danger {
                font-size: 12px;
              }
            }
          }
        }
      }

      .price-line {
        border: none;
        margin: 8px 0;
      }

      .info-container {
        width: 100%;
        padding: 20px 24px;
        border-radius: 8px;
        box-shadow: 0px 1px 4px 0px #1018281A;
        background: #fff;
      }
    }
  }
}
</style>
