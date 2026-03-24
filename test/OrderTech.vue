<template>
  <div class="order-container">
    <div class="store store-permanent">
      <div class="store-back container">
        <span @click="goBack">
          <Left />
          {{ $t('order.please.back') }}
        </span>
      </div>
      <div class="store-content container">
        <div class="store-content-main">
          <div class="product-container">
            <div v-show="isSureInfo" class="product-forbid"></div>
            <div class="product-wrapper-content">
              <div class="product">{{ $t('order.title') }}</div>
              <div class="product-wrapper" :class="onSale ? 'product-wrapper-off' : ''">
                <div class="product-content">
                  <div class="product-logo-name">
                    <div class="product-detail">
                      <h1 class="product-name">{{ productName }}</h1>
                      <div class="product-desc">{{ slogan }}</div>
                      <div class="product-desc">{{ note }}</div>
                    </div>
                  </div>
                  <div class="product-num-price" :class="{ 'bePermanent-product-num-price': isPremium }">
                    <div class="product-num">
                      <Down :class="{ 'notUse': amount <= 1 }" @click="changeAmount(-1)" />
                      <input v-model="amount" type="text" name="data[amount]" min="1" maxlength="4" class="input-num"
                        oninput="value=value.replace(/[^\d]/g,'')">
                      <Up @click="changeAmount(1)" />
                    </div>
                    <div v-show="payCurrency === 'USD'" class="product-price">
                      <div v-if="team && amount > 1" class="now-price">USD {{ (Math.round(oriUnitPrice * couponDiscount *
                        100) / 100).toFixed(2) }}</div>
                      <div v-else class="now-price">USD {{ showNewPricing }}</div>
                      <div v-if="isPremium && onSale" class="ori-price">59.99</div>
                      <div v-else-if="isPermanent && onSale" class="ori-price">79.99</div>
                      <div v-else-if="unitPrice < oriUnitPrice" class="ori-price">{{ oriUnitPrice }}</div>
                      <div v-if="team && amount > 1" class="ori-price">{{ unitPrice }}</div>
                    </div>
                    <div v-show="payCurrency !== 'USD'" class="product-price">
                      <div v-if="team && amount > 1" class="now-price">CNY {{ (Math.round(cnOriUnitPrice * couponDiscount
                        * 100) / 100).toFixed(2) }}</div>
                      <div v-else class="now-price">CNY {{ showNewPricing }}</div>
                      <div v-if="isPremium && onSale" class="ori-price">388</div>
                      <div v-else-if="isPermanent && onSale" class="ori-price">518</div>
                      <div v-else-if="unitPrice < oriUnitPrice" class="ori-price">{{ cnOriUnitPrice }}</div>
                      <div v-if="team && amount > 1" class="ori-price">{{ cnUnitPrice }}</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div class="bottom">
              <div class="price-container">
                <div class="price-text">
                  <div class="list-price-text">{{ $t('order.listPrice') }}</div>
                  <div v-show="oriUnitPrice > unitPrice || couponPrice || (couponDiscount > 0 && couponDiscount !== 1)"
                    class="save-price-text">{{ $t('order.save') }}</div>
                  <div class="total-text">{{ $t('order.total') }}</div>
                </div>
                <div class="price-num">
                  <div class="list-price-num">
                    <span v-show="payCurrency === 'USD'" class="list-price right">USD {{ nowOriPrice }}</span>
                    <span v-show="payCurrency !== 'USD'" class="list-price right">CNY {{ cnNowOriPrice }}</span>
                  </div>
                  <div v-show="oriUnitPrice > unitPrice || couponPrice || (couponDiscount > 0 && couponDiscount !== 1)"
                    class="save-price-num">
                    <span v-show="payCurrency === 'USD'" class="save-price right">USD {{ Math.round((nowOriPrice -
                      nowPrice) * 100) / 100 }}</span>
                    <span v-show="payCurrency !== 'USD'" class="save-price right">CNY {{ Math.round((cnNowOriPrice -
                      cnNowPrice) * 100) / 100 }}</span>
                  </div>
                  <div class="total-num">
                    <span v-show="payCurrency === 'USD'" class="total-price right">USD {{ nowPrice }}</span>
                    <span v-show="payCurrency !== 'USD'" class="total-price right">CNY {{ cnNowPrice }}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div class="price-line"></div>
          <div class="info-container">
            <div class="enter-email-wrapper">
              <div class="infoname">{{ $t('order.billing') }}</div>
              <div class="info-personal email-container">
                <div class="input-info">{{ $t('techWindowsStore.contact.email') }} <span>*</span></div>
                <input v-model.trim="email" type="email" name="email" class="email" :class="{ err: errEmail }"
                  :placeholder="$t('order.codeEmailPlaceholder')" :disabled="emailDisabled || !!eduEmail || isSureInfo"
                  @focus="clearErr('email')" @blur="checkEmail" @input="allow">
                <div v-show="errEmail" class="errMessage">{{ errEmail }}</div>
              </div>
              <div class="info-personal info-license">
                <Info /> {{ $t("order.techWindows.info") }}
              </div>
              <div class="info-personal name-container">
                <div class="input-info">{{ $t('order.name') }}<span>*</span></div>
                <input v-model.trim="name" :disabled="disable || isSureInfo" type="text" name="name" class="name"
                  :placeholder="$t('order.codeNamePlaceholder')" @focus="clearErr('name')" @blur="checkName">
                <div v-show="errName" class="errMessage">{{ errName }}</div>
              </div>
              <div v-if="isVPP" class="info-personal name-container">
                <div class="input-info">{{ $t('order.Organization') }}<span>*</span></div>
                <input v-model.trim="organizationName" :disabled="disable || isSureInfo" type="text"
                  name="Organization Name" class="name" :placeholder="$t('order.OrganizationPlaceholder')"
                  @focus="clearErr('organization')" @blur="checkOrganizationName">
                <div v-show="errOrganizationName" class="errMessage">{{ errOrganizationName }}</div>
              </div>
              <div class="info-content">
                <div class="payMethod">{{ $t('order.payMethod') }}</div>
                <!-- 选择方式 -->
                <div class="method-container">
                  <div class="paypal-btn pay-btn" :class="{ active: payMethod === 'paypal' }"
                    @click="changPayMethod('paypal')">
                    <img loading="lazy" src="~/assets/images/store/order_box.png" alt="select pic">
                  </div>
                  <div v-show="paddleShow" class="card-btn pay-btn" :class="{ active: payMethod === 'paddle' }"
                    @click="changPayMethod('paddle')">
                    <img loading="lazy" src="~/assets/images/store/order_box.png" alt="select pic">
                  </div>
                  <div class="wxpay-btn pay-btn pay-btn-cny" :class="{ active: payMethod === 'wxpay' }"
                    @click="changPayMethod('wxpay')">
                    <img loading="lazy" src="~/assets/images/store/order_box.png" alt="select pic">
                  </div>
                  <div class="ali-btn pay-btn pay-btn-cny" :class="{ active: payMethod === 'alipay' }"
                    @click="changPayMethod('alipay')">
                    <img loading="lazy" src="~/assets/images/store/order_box.png" alt="select pic">
                  </div>
                </div>
                <!-- 购买区域 -->
                <!-- paypal -->
                <button v-show="!paypalLoading && payMethod === 'paypal'" id="paypal-button"></button>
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
                        <img loading="lazy" src="/images/icons/wechatpay.svg" alt="select pic">
                      </div>
                      <div class="pay-icon" v-else>
                        <img loading="lazy" src="/images/icons/alipay.svg" alt="select pic">
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div v-show="!isSureInfo || (payMethod === 'paddle' || payMethod === 'paypal')">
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
      </div>
      <div class="order-awards container">
        <div class="security">
          <img loading="lazy" src="/images/icons/guarantee.png" width="52" alt="guarantee icon"><img loading="lazy"
            src="/images/icons/norton.png" width="88" alt="norton icon"><img loading="lazy" src="/images/icons/paddle.png"
            width="82" alt="paddle icon">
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
                  <li><span class="list-block"></span><span v-html="$t('order.error.tips.mac[3]')"></span></li>
                </slot>
              </ul>
              <div class="footer-text" v-html="$t('order.error.note')"></div>
            </div>
          </div>
        </div>
      </div>
      <div v-show="pendingShow" key="pending" class="pendingPayModal modal" @click.self="hidModal('pendingShow')">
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
      </div>
      <div v-show="failShow || pendingShow" key="backdrop" class="popup-backdrop"
        :class="{ in: failShow || pendingShow }">
      </div>
    </transition-group>
    <OrderFaq />
    <a v-show="isWriteEmail" class="ask-icon" @click="dialogVisible = true, showSubject = true">
      <FloatButton />
    </a>
    <!-- <service v-if="date" :date="date" :time="time"></service> -->
    <Ask :showSubject="showSubject" :dialogVisible="dialogVisible" :email="email" :productCode="productCode"
      :isGetCoupon="isGetCoupon" :isGoBack="isGoBack" :team="team" :onSale="onSale" :amount="amount"
      :couponCode="coupon_code" @closeDialog="closeDialog" @useCoupon="useCoupon" />
  </div>
</template>

<script setup lang='ts'>
import 'element-plus/theme-chalk/el-icon.css'
import 'element-plus/theme-chalk/el-scrollbar.css'
import 'element-plus/theme-chalk/el-select.css'
import 'element-plus/theme-chalk/el-option.css'
import { ElSelect, ElOption, } from 'element-plus'
import CryptoJS from 'crypto-js'
import $ajax from '~/utils/axios'
import country from '~/utils/country.json'
// import service from '~/components/service.vue'
import Ask from '~/components/store/Ask.vue'
import OrderFaq from '~/components/store/lynxpdfeditor/OrderFaq.vue'
import American from '../assets/images/icons/american-express.svg?component'
import Jcb from '../assets/images/icons/jcb.svg?component'
import Master from '../assets/images/icons/master-card.svg?component'
import Paypal from '../assets/images/icons/paypal.svg?component'
import Unionpay from '../assets/images/icons/unionpay-pay.svg?component'
import Visa from '../assets/images/icons/visa.svg?component'
import Left from '../assets/images/store/order/left.svg?component'
import Down from '../assets/images/store/order/down.svg?component'
import Up from '../assets/images/store/order/up.svg?component'
import Info from '../assets/images/lynxpdfeditor/download/info.svg?component'
import Change from '../assets/images/store/order/change.svg?component'
import FloatButton from '../assets/images/store/floatButton.svg?component'

const props = defineProps({
  eduSale: {
    default: false
  },
  onSale: {
    default: false
  },
  eduEmail: {
    default: ''
  },
  productName: {
    default: 'PDF Reader Pro for Mac'
  },
  slogan: {
    default: 'Premium and PDF to Office Converter'
  },
  note: {
    default: 'One License for One Mac. One time purchase.'
  },
  appCode: {
    default: 'com.brother.pdfreaderprofree.mac'
  },
  productCode: {
    default: 'com.brother.pdfreaderpro.mac.product_3'
  },
  unitPrice: {
    default: 89.99
  },
  cnUnitPrice: {
    default: 598
  },
  oriUnitPrice: {
    default: 89.99
  },
  cnOriUnitPrice: {
    default: 598
  },
  nowPrice: {
    default: 89.99
  },
  cnNowPrice: {
    default: 598
  },
  nowOriPrice: {
    default: 89.99
  },
  cnNowOriPrice: {
    default: 598
  },
  couponPrice: {
    default: 0
  },
  couponDiscount: {
    default: 0
  },
  team: {
    default: false
  },
  isPremium: {
    default: false
  },
  isPermanent: {
    default: false
  },
  userNum: {
    default: 1
  },
  isBundle: {
    default: 0
  },
  isAI: {
    default: false
  }
})
const emit = defineEmits(['amount', 'handleEmit', 'changeProduct'])

const $config = useRuntimeConfig().public
const i18n = useI18n()
const localHref = useLocalPath()
const lanEnv = useLanEnv(i18n.locale.value)
const route = useRoute()

const paypalLoading = ref(true)
const paymentID = ref(null)
const payMethod = ref((route.query.pay === 'wechat' || lanEnv.isZh) ? 'wxpay' : 'paypal')
const payCurrency = ref((route.query.pay === 'wechat' || lanEnv.isZh) ? 'CNY' : 'USD')
const rate = ref(6.5)
const isDisabled = ref(false)
const couponShow = ref(false)
const email = ref<any>(props.eduEmail || route.query.email)
const errEmail = ref('')
const emailDisabled = ref(false)
const name = ref('')
const errName = ref('')
const countryCode = ref(lanEnv.isZh ? 'CN' : 'US')
const postCode = ref('')
const amount = ref<number>(props.userNum || 1)
const coupon_code = ref('')
const couponErr = ref('')
const failShow = ref(false)
const pendingShow = ref(false)
const loading = ref(false)
const qrcode = ref('')
const wxpayShow = ref(false)
const timer = ref<any>(null)
const initTimer = ref<any>(null)
const paddleTimer = ref<any>(null)
const paddleShow = ref(props.userNum <= 100)
const isLoading = ref(false)
const bePermanent = ref(false)
const beCross = ref(false)
const isVPP = ref<Boolean>(true)
const role = ref<Boolean>()
const isFirstDialogVisible = ref(true)
const dialogVisible = ref(false)
const isWriteEmail = ref(false)
const isGoBack = ref(false)
const onCrossSale = ref(false)
const activeNames = ref([])
const disable = ref<any>(false)
const organizationName = ref('')
const errOrganizationName = ref('')
const superAdmin = ref<Boolean>(false)
const vppCross = ref(false)
const freeTry = ref(route.query.type === 'freeTry')


let isGetCoupon = computed(() => {
  // 团队购买，有活动，使用了优惠卷，跨平台的，ai的不展示优惠卷
  if (props.team === true || props.onSale || coupon_code.value !== '' || beCross.value || props.isAI) {
    return false
  }
  return true
})
let showNewPricing = computed(() => {
  if (payCurrency.value === 'USD') {
    if (props.isPremium && !props.onSale) {
      return 59.99
    } else if (props.isPremium && props.onSale) {
      return 35.99
    } else if (props.isPermanent && !props.onSale) {
      return 79.99
    } else if (props.isPermanent && props.onSale) {
      return 47.99
    } else {
      return props.unitPrice
    }
  } else if (payCurrency.value !== 'USD') {
    if (props.isPremium && !props.onSale) {
      return 388
    } else if (props.isPremium && props.onSale) {
      return 232
    } else if (props.isPermanent && !props.onSale) {
      return 518
    } else if (props.isPermanent && props.onSale) {
      return 310
    } else {
      return props.cnUnitPrice
    }
  } else {
    return props.unitPrice
  }
})
const handleNowPrice = () => {
  if (props.couponDiscount) {
    let nowPrice: any = (Math.round(props.unitPrice * amount.value * props.couponDiscount * 100) / 100).toFixed(2)
    if (/\.00$/g.test(nowPrice) && nowPrice !== '0.00') {
      nowPrice = nowPrice - 0.01
    }
    emit('handleEmit', 'nowPrice', nowPrice)
    const cnNowPrice = (Math.round(props.cnUnitPrice * amount.value * props.couponDiscount * 100) / 100).toFixed(2)
    emit('handleEmit', 'cnNowPrice', cnNowPrice)
    if (props.team && amount.value > 1) {
      let nowPrice = Math.max(parseFloat((parseFloat((props.unitPrice * props.couponDiscount).toFixed(2)) * amount.value).toFixed(2)), 0)
      emit('handleEmit', 'nowPrice', nowPrice)
      const cnNowPrice = Math.max(parseFloat((parseFloat((props.cnUnitPrice * props.couponDiscount).toFixed(2)) * amount.value).toFixed(2)), 0)
      emit('handleEmit', 'cnNowPrice', cnNowPrice)
    }
    if (props.team && vppCross.value) {
      let nowPrice = Math.max(parseFloat((((parseFloat((props.unitPrice * props.couponDiscount).toFixed(2))) + 39.99) * amount.value).toFixed(2)), 0)
      emit('handleEmit', 'nowPrice', nowPrice)
      const cnNowPrice = Math.max(parseFloat(((parseFloat(((props.cnUnitPrice * props.couponDiscount).toFixed(2))) + 258) * amount.value).toFixed(2)), 0)
      emit('handleEmit', 'cnNowPrice', cnNowPrice)

      const nowOriPrice = parseFloat(((props.oriUnitPrice + 39.99) * amount.value).toFixed(2)) * 1
      emit('handleEmit', 'nowOriPrice', nowOriPrice)
      const cnNowOriPrice = parseFloat(((props.cnOriUnitPrice + 258) * amount.value).toFixed(2)) * 1
      emit('handleEmit', 'cnNowOriPrice', cnNowOriPrice)
      return
    }
  } else {
    let nowPrice = Math.max(parseFloat((parseFloat((props.unitPrice * amount.value).toFixed(2)) - props.couponPrice).toFixed(2)), 0)
    emit('handleEmit', 'nowPrice', nowPrice)
    const cnNowPrice = Math.max(parseFloat((parseFloat((props.cnUnitPrice * amount.value).toFixed(2)) - props.couponPrice * rate.value).toFixed(2)), 0)
    emit('handleEmit', 'cnNowPrice', cnNowPrice)
  }
  const nowOriPrice = props.oriUnitPrice > props.unitPrice ? parseFloat((props.oriUnitPrice * amount.value).toFixed(2)) * 1 : (props.unitPrice * amount.value).toFixed(2)
  emit('handleEmit', 'nowOriPrice', nowOriPrice)
  const cnNowOriPrice = props.oriUnitPrice > props.unitPrice ? parseFloat((props.cnOriUnitPrice * amount.value).toFixed(2)) * 1 : (props.cnUnitPrice * amount.value).toFixed(2)
  emit('handleEmit', 'cnNowOriPrice', cnNowOriPrice)
}
watch(() => props.unitPrice, () => {
  handleNowPrice()
})

watch(amount, () => {
  if (props.team) {
    emit('amount', amount.value)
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

  // if (amount.value === 1) {
  //   isVPP.value = false
  // }
  handleNowPrice()
})

watch(() => props.couponPrice, () => {
  handleNowPrice()
})

watch(() => props.couponDiscount, () => {
  handleNowPrice()
})

watch(payMethod, (value) => {
  if (value === 'wxpay' || value === 'alipay') {
    payCurrency.value = 'CNY'
  } else {
    payCurrency.value = 'USD'
  }
  clearTimeout(timer.value)
})
onUnmounted(() => {
  if (initTimer.value) {
    clearInterval(initTimer.value)
  }
  if (timer.value) {
    clearTimeout(timer.value)
  }
})
const checkName = () => {
  if (!name.value && isVPP.value) {
    errName.value = i18n.t('order.nameErr')
    return false
  }
  return true
}
// 校验组织名是否存在
const checkOrganizationName = async () => {
  if (organizationName.value && isVPP.value) {
    return await $ajax({
      method: 'GET',
      url: $config.storeDomin + '/api/vpp_members/verifyCompany?company=' + organizationName.value
    })
      .then((res) => {
        if (res.data.exists && !role.value) {
          errOrganizationName.value = i18n.t('order.OrganizationExist')
          return false
        }
        return true
      })
      .catch((err) => {
        console.log(err)
        return false
      })
  } else if (!organizationName.value && isVPP.value) {
    errOrganizationName.value = i18n.t('order.OrganizationEmpty')
    return false
  }
}
// 查询支付状态
const getState = (trade_no: string, payMethod: string) => {
  $ajax({
    method: 'GET',
    url: $config.storeDomin + '/api/subscriptions/payed_callback?out_trade_no=' + trade_no
  })
    .then(function (data) {
      if ((Object.keys(data.data).length !== 0) && data.data.subscription.status === 'actived') {
        const url = localHref('/store/lynxpdfeditor/payed?out_trade_no=' + trade_no)
        window.location.href = url
      } else if (payMethod && payMethod === 'paddle') {
        paddleTimer.value = setTimeout(getState, 1000, trade_no, 'paddle')
      } else {
        timer.value = setTimeout(getState, 4000, trade_no, payMethod)
      }
    })
    .catch(function (error) {
      console.error('server error', error, payMethod, trade_no, route.path)
    })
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
        paddleTimer.value = setTimeout(getState, 1000, data.eventData.checkout.passthrough, 'paddle')
      } else if (data.event === 'Checkout.Close') {
        console.log('Cancel') // Data specifics on the event
        if (isFirstDialogVisible.value) {
          dialogVisible.value = true
        }
      }
    }
  })
}
// 获取支付data
const getRequestData = (payMethod: string) => {
  let couponCode = isDisabled.value ? coupon_code.value : ''
  let upgrade_by_checkbox = bePermanent.value ? 2 : 1
  interface Data {
    product_code: string;
    app_code: string;
    contact_name: string;
    email: string;
    amount: number;
    coupon_code: string;
    payment: string;
    customer_country: string;
    customer_postcode: string;
    upgrade_by_checkbox: number;
    discount_sign?: string;
    company: string;
    is_vpp: number;
  }
  let data: Data = {
    product_code: props.productCode,
    app_code: props.appCode,
    contact_name: name.value,
    email: email.value,
    amount: amount.value || 1,
    coupon_code: couponCode,
    payment: payMethod,
    customer_country: countryCode.value,
    customer_postcode: postCode.value,
    upgrade_by_checkbox,
    company: isVPP.value ? organizationName.value : '',
    is_vpp: isVPP.value ? 2 : 1
  }
  if (props.team && amount.value > 1) {
    data.discount_sign = CryptoJS.MD5('pdfreaderproteam' + email.value).toString()
  }
  return { data }
}
// 处理错误
const handleErr = (ele: string, errMessage: string) => {
  if (ele === 'coupon') {
    couponErr.value = errMessage
    isDisabled.value = false
    emit('handleEmit', 'couponPrice', 0)
  } else if (ele === 'email') {
    errEmail.value = errMessage
  }
}
const clearErr = (ele: string) => {
  if (ele === 'coupon') {
    couponErr.value = ''
  } else if (ele === 'email') {
    errEmail.value = ''
  } else if (ele === 'organization') {
    errOrganizationName.value = ''
  } else if (ele === 'name') {
    errName.value = ''
  }
}
// catch
const handleCheckoutError = (err: any) => {
  if (timer.value) {
    clearTimeout(timer.value)
    timer.value = null
  }
  if (paddleTimer.value) {
    clearTimeout(paddleTimer.value)
    paddleTimer.value = null
  }
  if (payMethod.value === 'wxpay' || payMethod.value === 'alipay') {
    wxpayShow.value = false
  }
  isSureInfo.value = false
  const status = err && err.data && err.data.status
  if (status && (status === 500 || status === 504)) {
    failShow.value = true
    return
  }
  const errors = err && err.data && err.data.errors
  const errorDetail = errors && errors[0] && errors[0].detail_key
  if (errorDetail && errorDetail === 'rcode_over_limit_for_email') {
    handleErr('email', i18n.t('order.email.used'))
  } else if (errorDetail && errorDetail === 'limited_product_coupon') {
    if (props.productCode.indexOf('product_3') > 0) {
      handleErr('coupon', i18n.t('order.coupon.forPremium'))
    } else {
      handleErr('coupon', i18n.t('order.coupon.forPack'))
    }
  } else if (errorDetail && (errorDetail === 'invalid_app_code' || errorDetail === 'invalid_coupon_code' || errorDetail === 'vpp_license')) {
    handleErr('coupon', i18n.t('order.coupon.invalid'))
  } else {
    failShow.value = true
  }
}
const checkEmail = async (val: any) => {
  if (email.value === '') {
    handleErr('email', i18n.t('order.email.empty'))
    return false
  }
  const emailReg = /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/
  if (!emailReg.test(email.value)) {
    handleErr('email', i18n.t('order.email.invalid'))
    isWriteEmail.value = false
    return false
  }
  isWriteEmail.value = true
  if (props.team) {
    errName.value = ''
    errOrganizationName.value = ''
    return await $ajax({
      method: 'GET',
      url: $config.storeDomin + '/api/vpp_members/getMemberRole?email=' + email.value
    })
      .then((res) => {
        if (res.data.role === 1) {
          role.value = true
          name.value = res.data.name
          organizationName.value = res.data.company
          superAdmin.value = true
          disable.value = true
          errEmail.value = ''
          return true
        } else if (res.data.role === 2 || res.data.role === 4) {
          name.value = ''
          organizationName.value = ''
          disable.value = true
          errEmail.value = i18n.t('order.email.VPPErr')
          return false
        } else if (res.data.role === 3 && !val) {
          superAdmin.value = false
          name.value = ''
          organizationName.value = ''
          return true
        } else if (res.data.role === 3 && val) {
          superAdmin.value = false
          return true
        }
      })
      .catch((err) => {
        console.log(err)
        return false
      })
  }
  return true
}
// 绑定paypal按钮
const bindPaypalBtn = async () => {
  if (document.getElementById('paypal-button') !== undefined) {
    //@ts-ignore
    await paypal.Button.render({
      locale: i18n.locale.value === 'zh-cn' ? 'zh_CN' : 'en_US',
      env: $config.MODE_ENV === 'production' ? 'production' : 'sandbox',
      commit: false, // Show a 'Pay Now' button
      client: {
        sandbox: $config.keyData,
        production: $config.keyData
      },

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

      // payment() is called when the button is clicked
      async payment() {
        if (!await checkEmail(true)) { return false }
        const organization = await checkOrganizationName()
        if (!organization && isVPP.value) { return false }
        if (!checkName() && isVPP.value) { return false }
        if (props.team && (!organizationName.value || !name.value) && isVPP.value) { return false }
        if (timer.value) {
          clearTimeout(timer.value)
          timer.value = null
        }
        // Set up a url on your server to create the payment
        const reqData = getRequestData('paypal')
        return $ajax({
          method: 'POST',
          url: $config.storeDomin + '/api/subscriptions',
          data: JSON.stringify(reqData),
          headers: {
            'Accept': 'application/vnd.api+json;version=1',
            'Content-Type': 'application/json',
            'Cache-Control': 'no-cache'
          }
        })
          .then(function (res) {
            const subscription = res.data.subscription
            paymentID.value = subscription.paypal_order.third_order_no
            return subscription.paypal_order.third_order_no
          })
          .catch(function (err) {
            handleCheckoutError(err)
          })
      },
      onAuthorize(data: any, actions: any) {
        const EXECUTE_URL = $config.storeDomin + '/api/subscriptions/payed_callback?payment_id=' + data.paymentID
        console.info('approved', data, actions)

        return actions.payment.execute().then(function (payment: any) {
          // The payment is complete!
          // You can now show a confirmation message to the customer
          //@ts-ignore
          paypal.request.get(EXECUTE_URL)
            .then(function (res: any) {
              if (res.data && res.data.state === 'pending') {
                pendingShow.value = true
                return
              }
              if (res.data && res.data.subscription) {
                const url = localHref('/store/lynxpdfeditor/payed?payment_id=' + data.paymentID)
                window.location.href = url
                // alert('Thanks for your purchase!\nPlease check your email for cdkey later.');
              } else {
                alert('Your purchase is failed!\nPlease letus known if you have payed.')
              }
            })
            .catch(function (err: any) {
              console.log(err)
              failShow.value = true
            })
        })
      },
      onCancel(data: any, actions: any) {
        /*
        * Buyer cancelled the payment
        */
        if (isFirstDialogVisible.value) {
          dialogVisible.value = true
        }
        $ajax({
          method: 'POST',
          url: $config.storeDomin + '/api/orders/payCancel',
          data: {
            payment_id: paymentID.value
          }
        })
          .then(() => {
            paymentID.value = null
          })
          .catch((err) => {
            console.log(err)
          })
        console.info('cancelled', data, actions)
      },
      onError(err: any) {
        // self.failShow = true
        var errString = err.toString()
        $ajax({
          method: 'POST',
          url: $config.storeDomin + '/api/orders/payError',
          data: {
            payment_id: paymentID.value,
            errorInfo: {
              errorMsg: errString
            }
          }
        })
          .then(() => {
            paymentID.value = null
          })
          .catch((err) => {
            console.log(err)
          })
        if (couponErr.value || errEmail.value || errOrganizationName.value || errName.value) {
          return
        }
        if (errString.includes('Internal Server Error')) {
          failShow.value = true
        } else if (errString.includes('Unexpected token E in JSON')) {
          failShow.value = true
        } else {
          if (couponErr.value) { return }
          failShow.value = true
        }
      }
    }, '#paypal-button')
    paypalLoading.value = false
  }
}
// 验证支付信息
const checkInfo = async () => {
  clearErr('email')
  clearErr('organization')
  if (!await checkEmail(true)) { return false }
  if (!await checkOrganizationName() && isVPP.value) { return false }
  if (!checkName() && isVPP.value) { return false }
  if (props.team && (!organizationName.value || !name.value) && isVPP.value) { return false }
  if (timer.value) {
    clearTimeout(timer.value)
    timer.value = null
  }
  return true
}

// 处理支付
const buyNow = () => {
  if (isLoading.value) { return }
  isLoading.value = true
  loading.value = true
  if (payMethod.value === 'wxpay' || payMethod.value === 'alipay') {
    wxpayShow.value = true
  }
  const reqData = getRequestData(payMethod.value)
  $ajax({
    method: 'POST',
    url: $config.storeDomin + '/api/subscriptions',
    data: JSON.stringify(reqData),
    headers: {
      'Accept': 'application/vnd.api+json;version=1',
      'Content-Type': 'application/json',
      'Cache-Control': 'no-cache'
    }
  })
    .then((res) => {
      isLoading.value = false
      if (timer.value) {
        clearTimeout(timer.value)
      }
      loading.value = false
      if (payMethod.value === 'wxpay') {
        console.log(res.data.subscription.wxpay_order.page_pay_url)
        qrcode.value = res.data.subscription.wxpay_order.page_pay_url
        let trade_no = res.data.subscription.wxpay_order.page_pay_url.split('/')
        trade_no = trade_no[trade_no.length - 1].split('.')[0]
        timer.value = setTimeout(getState, 4000, trade_no, payMethod.value)
        return
      }
      if (payMethod.value === 'alipay' && /.png$/.test(res.data.subscription.alipay_order.page_pay_url)) {
        console.log('createPayment: ', res.data.subscription.alipay_order.page_pay_url)
        qrcode.value = res.data.subscription.alipay_order.page_pay_url
        timer.value = setTimeout(getState, 4000, res.data.subscription.alipay_order.trade_no, payMethod.value)
        return
      }
      if (payMethod.value === 'paddle') {
        //@ts-ignore
        Paddle.Checkout.open({
          method: 'inline', // set to `inline`
          override: res.data.subscription.paddle_order.page_pay_url,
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
      console.log('createPayment: ', res.data.subscription.alipay_order.page_pay_url)
      window.location.href = res.data.subscription.alipay_order.page_pay_url
    })
    .catch((err) => {
      isLoading.value = false
      console.log(err)
      handleCheckoutError(err)
    })
}
const payNow = async () => {
  if (! await checkInfo()) return
  // if (amount.value > 100) {
  //   return
  // }
  isSureInfo.value = true
  const paddleWrapper: any = window.document.getElementById('paddleWrapper')
  const iframe: HTMLElement = paddleWrapper.getElementsByTagName('iframe')[0]
  if (payMethod.value !== 'paddle' && iframe) {
    paddleWrapper.removeChild(iframe)
  }
  buyNow()
}
// 处理 CouponCode 状态
const handleCouponErr = (couponProvider: any) => {
  const limitProductCode = couponProvider.limit_product_code
  if (!limitProductCode) {
    return true
  }
  switch (limitProductCode) {
    case 'com.brother.pdfreaderpro.mac.product_3':
      if (limitProductCode !== props.productCode) {
        handleErr('coupon', i18n.t('order.coupon.forPack'))
      }
      break
    case 'com.brother.pdfreaderpro.mac.product_1':
      if (limitProductCode !== props.productCode) {
        handleErr('coupon', i18n.t('order.coupon.forPremium'))
      }
      break
    case 'com.brother.pdfreaderpro.windows.product_1':
      if (limitProductCode !== props.productCode) {
        handleErr('coupon', i18n.t('order.coupon.forPremium'))
      }
      break
    case 'com.brother.pdfreaderpro.windows.product_3':
      if (limitProductCode !== props.productCode) {
        handleErr('coupon', i18n.t('order.coupon.forPack'))
      }
      break
    case 'com.brother.pdfreaderpro.ai.product_1':
      if (limitProductCode !== props.productCode) {
        handleErr('coupon', i18n.t('order.coupon.forPack'))
      }
      break
    default:
      handleErr('coupon', i18n.t('order.coupon.invalid'))
      return false
  }
  return limitProductCode === props.productCode
}
// 验证 CouponCode
const checkCouponCode = () => {
  const couponCode = coupon_code.value
  if (couponCode === '') {
    handleErr('coupon', i18n.t('order.coupon.empty'))
    return false
  }
  if (!props.eduSale && couponCode === 'EDU-B2S-WS') {
    handleErr('coupon', i18n.t('order.coupon.invalid'))
    return false
  }
  clearErr('coupon')
  $ajax.get($config.storeDomin + '/api/coupons/retrieval', {
    params: {
      code: coupon_code.value,
      product_code: props.productCode
    }
  })
    .then((res: any) => {
      const result = res.data
      const couponProvider = res.coupon_provider
      if (result === null && !couponProvider) {
        handleErr('coupon', i18n.t('order.coupon.invalid'))
        return false
      }
      if (result !== null) {
        const couponStatus = result.status
        if (couponStatus === 'used') {
          handleErr('coupon', i18n.t('order.coupon.used'))
          return false
        } else if (couponStatus === 'locked') {
          handleErr('coupon', i18n.t('order.coupon.locked'))
          return false
        } else if (couponStatus === 'expired') {
          handleErr('coupon', i18n.t('order.coupon.expired'))
          return false
        }
        if (!handleCouponErr(result.coupon_provider)) {
          return false
        }
        handleCouponPrice(result.coupon_provider)
      } else {
        if (!handleCouponErr(couponProvider)) {
          return false
        }
        handleCouponPrice(couponProvider)
      }
      isDisabled.value = true
    })
    .catch((err) => {
      console.log(err)
      handleErr('coupon', i18n.t('order.coupon.invalid'))
    })
}
// 处理 CouponCode 价格
const handleCouponPrice = (coupon: any) => {
  coupon.discount ? emit('handleEmit', 'couponDiscount', coupon.discount) : emit('handleEmit', 'couponPrice', coupon.price)
}
const hidModal = (ele: string) => {
  if (ele === 'pendingShow') {
    pendingShow.value = !pendingShow.value
  } else if (ele === 'failShow') {
    failShow.value = !failShow.value
  }
}
const closeDialog = (dialogVisibles: any) => {
  dialogVisible.value = dialogVisibles
  isFirstDialogVisible.value = false
}
// 回到上一级
const goBack = () => {
  // 此处逻辑：先判断用户有没有填写email，是否是第一次激活弹窗，是否是直接通过链接进入页面
  if (isWriteEmail.value) {
    if (isFirstDialogVisible.value) {
      isGoBack.value = true
      dialogVisible.value = true
    } else {
      if (!document.referrer) {
        window.location.href = localHref('/store/lynxpdfeditor')
        return
      }
      window.history.back()
    }
  } else {
    if (!document.referrer) {
      window.location.href = localHref('/store/lynxpdfeditor')
      return
    }
    window.history.back()
  }
}
// 使用问询弹窗返回的劵
const useCoupon = (coupon: string) => {
  couponShow.value = true
  if (!coupon_code.value) {
    coupon_code.value = coupon
  }
  checkCouponCode()
}
const clearCoupon = () => {
  coupon_code.value = ''
  couponErr.value = ''
}
const changeAmount = (num: number) => {
  if (num === -1 && amount.value <= 1) {
    amount.value = 1
    return
  }

  if (amount.value <= 1 && props.team && !isVPP.value) {
    isVPP.value = true
  }

  if (isNaN(amount.value)) {
    amount.value = 1
  } else {
    amount.value = amount.value * 1 + num
  }
}

if (!props.onSale && !props.team && route.query.coupon_code) {
  coupon_code.value = route.query.coupon_code as string
  couponShow.value = true
  checkCouponCode()
}

onMounted(() => {
  initPaddle()
  initTimer.value = setInterval(() => {
    //@ts-ignore
    if (paypal.Button) {
      clearInterval(initTimer.value)
      bindPaypalBtn()
    }
  }, 0)

  if (i18n.locale.value === 'zh-cn') {
    payMethod.value = 'wxpay'
  }
})
const allow = () => {
  name.value = ''
  disable.value = false
  organizationName.value = ''
}
const showSubject = ref(false)
const isSureInfo = ref(false)
const changPayMethod = (value: string) => {
  if(payMethod.value === value) return
  isSureInfo.value = false
  payMethod.value = value
}
</script>

<style lang="scss" scoped>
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

.ask-icon {
  position: fixed;
  z-index: 4;
  right: 20px;
  bottom: 30%;
  color: #101828;

  svg {
    cursor: pointer;
  }
}

.load-container {
  margin-top: 24px;
  text-align: center;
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

.order-container .service {
  top: 80px;
  bottom: unset;
}

// 奖章
.order-awards {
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

.popup-backdrop {
  position: fixed;
  top: 0;
  right: 0;
  bottom: 0;
  left: 0;
  z-index: 1040;
  background-color: #000;
  opacity: 0.5;
}

.store {
  position: relative;
  min-height: 100%;
  background-color: #f3f3f3;

  .cnActive {
    display: none;
  }

  .store-content {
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
  }

  .store-content-main {
    width: 100%;
    margin: 0 auto;

    .title {
      margin-bottom: 19px;
      font-size: 28px;
      font-weight: bold;
      color: rgba(51, 51, 51, 1);
      line-height: 24px;
    }

    .product-wrapper {
      .product-content {
        display: flex;
        justify-content: space-between;
        padding-bottom: 20px;

        .product-num-price {
          display: flex;
          justify-content: space-between;
          width: 40%;
        }

        .product-num {
          display: flex;
          align-items: center;
        }

        img {
          margin-right: 15px;
        }

        .product-detail {
          display: inline-block;
          vertical-align: middle;
        }

        .product-name {
          font-weight: 400;
          font-size: 18px;
          color: rgba(29, 32, 35, 1);
          line-height: 26px;
        }

        .product-desc {
          font-size: 12px;
          color: rgba(153, 166, 178, 1);
          line-height: 17px;
        }

        .now-price {
          font-size: 18px;
          color: rgba(29, 32, 35, 1);
          line-height: 26px;
        }

        .ori-price {
          font-size: 14px;
          color: rgba(153, 166, 178, 1);
          line-height: 19px;
          text-align: right;
          text-decoration: line-through;
        }
      }
    }

    .product-wrapper-off {
      padding-bottom: 0px;
    }

    .product-num {
      span {
        margin-right: 14px;
        font-size: 14px;
        line-height: 20px;
        vertical-align: middle;
        color: #3F454B;
      }

      svg {
        vertical-align: middle;
        color: #111;
        cursor: pointer;
      }

      .notUse {
        color: #938d8d;
        cursor: not-allowed;
      }

      input {
        display: inline-block;
        width: 44px;
        font-size: 14px;
        vertical-align: middle;
        text-align: center;
        line-height: 16px;
        background: transparent;
        color: #333;

        &:focus {
          outline: 0;
          border-color: #0097ff;
        }

        &::-webkit-input-placeholder {
          color: #999;
        }

        &:-moz-placeholder {
          color: #999;
          opacity: 1;
        }

        &::-moz-placeholder {
          color: #999;
        }

        &:-ms-input-placeholder {
          color: #999;
        }
      }
    }

    .send-ai {
      display: flex;
      justify-content: space-between;
      margin-bottom: 20px;

      .send-ai-desc {
        font-size: 16px;
        line-height: 26px;
        color: #1D2023;

        span {
          color: #FF5050;
        }
      }

      .send-price {
        flex-shrink: 0;
        margin-left: 10px;

        .send-actual-price {
          font-size: 18px;
          line-height: 26px;
          color: #1D2023;
        }

        .send-show-price {
          font-size: 14px;
          line-height: 16px;
          text-align: right;
          color: #99A6B2;
          text-decoration: line-through;
        }
      }
    }

    .bePermanentNav {
      padding: 12px;
      margin-bottom: 16px;
      border-radius: 4px;
      background: #F9F9F9;
      display: flex;
      justify-content: space-between;
      cursor: pointer;

      .bePermanentLeft {
        display: flex;
        flex: 1;
      }

      .bePermanentSvg {
        display: flex;
        align-items: center;
        margin-right: 12px;

        &.disabled {
          cursor: default;

          svg {
            background: gray;
          }
        }
      }

      .vpp {
        width: 100%;
      }

      .bePermanentTitle {
        font-size: 14px;
        line-height: 16px;
        color: #000000;
        display: flex;

        .label {
          margin-left: 4px;
          font-family: Helvetica;
          font-size: 12px;
          font-weight: 700;
          line-height: 16px;
          color: #FFFFFF;
          padding: 0px 8px;
          border-radius: 8px 8px 8px 0px;
          background: linear-gradient(105.88deg, #FF967E 0%, #FF736C 70.37%, #FF6565 100%);
        }

        .news {
          margin-left: 4px;
          font-family: Helvetica;
          font-size: 12px;
          font-weight: 700;
          line-height: 20px;
          color: #FFFFFF;
          padding: 0px 8px;
          border-radius: 10px 10px 10px 0px;
          background: linear-gradient(105.88deg, #7BE628 0%, #00C2DC 100%);
        }
      }

      .bePermanentDes {
        font-size: 12px;
        line-height: 15px;
        color: #99A6B2;
        margin-top: 4px;
      }

      .bePermanentChange {
        display: flex;
        justify-content: flex-end;
        align-items: center;

        .productNum {
          display: flex;
          align-items: center;
          font-size: 14px;
          line-height: 16px;
          flex-shrink: 0;

          svg {
            color: #E4E7E8;
          }

          span {
            margin: 0 16px;
          }
        }
      }

      .bePermanentChangeActive {
        width: 40%;
        justify-content: space-between;
      }

      .bePermanentPricing {
        font-size: 14px;
        line-height: 14px;
        color: #1D2023;

        .ori-price {
          margin-top: 4px;
          font-size: 14px;
          line-height: 16px;
          color: #99a6b2;
          text-align: right;
          text-decoration: line-through;
        }
      }
    }

    .bePermanentNavActive {
      background-color: #F5FBFF;
    }

    .bePermanentSale {
      margin-bottom: 87px;
    }

    .coupon-container {
      width: 100%;
      margin-top: 22px;
      padding-top: 22px;
      border-top: 1px solid #E6E6E6;

      .coupon-input-btn {
        display: inline-block;
        text-decoration: none;
        font-size: 14px;
        margin: 0px auto 53px;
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
          cursor: pointer;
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

    .product-container {
      position: relative;
      padding: 48px 42px 48px 48px;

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

      .product {
        margin-bottom: 22px;
        padding-bottom: 22px;
        border-bottom: 1px solid #E6E6E6;
        font-size: 22px;
        font-weight: bold;
        color: rgba(51, 51, 51, 1);
        line-height: 26px;
      }

      .price-container {
        width: auto;
        margin-top: 177px;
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

    .price-line {
      flex: none;
      width: 1px;
      margin: 48px 0;
      background-color: #dadada;
    }

    .info-container {
      position: relative;
      padding: 48px 49px 48px 39px;

      .infoname {
        font-size: 22px;
        font-weight: bold;
        color: rgba(51, 51, 51, 1);
        line-height: 26px;
      }

      .info-personal {
        margin-top: 12px;
      }

      .input-info {
        font-size: 14px;
        line-height: 20px;
        color: #404653;
        margin-bottom: 8px;

        span {
          font-size: 18px;
          line-height: 28px;
          color: #F04438;
        }
      }

      .info-license {
        margin-top: 4px;
        padding: 6px 4px;
        display: flex;
        border: 1px solid #0074F826;
        background: #EEF4FF;
        border-radius: 4px;
        font-size: 11px;
        line-height: 16px;
        color: #4F5862;

        svg {
          flex-shrink: 0;
          width: 10px;
          height: 10px;
          margin-right: 4px;
          margin-top: 2px;
        }
      }

      .email-container {
        position: relative;

        img {
          position: absolute;
          top: 14px;
          right: 14px;
        }
      }

      .info-message {
        display: flex;
        justify-content: space-between;
        margin-top: 24px;
      }

      .errMessage {
        margin-top: 4px;
        font-size: 12px;
        font-weight: 600;
        color: #FC4747;
        line-height: 17px;
      }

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

      .info-personal input {
        width: 100%;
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

      select:invalid {
        color: red;
      }

      .payMethod {
        margin-top: 12px;
        margin-bottom: 12px;
        font-size: 22px;
        font-weight: 600;
        color: #1D2023;
        line-height: 26px;
      }

      .checkout {
        height: 46px;
        margin-top: 24px;
        line-height: 46px;
        color: #FFFFFF;
        background-color: #0097ff;
        ;
        border-radius: 4px;
        text-align: center;
        font-size: 16px;
        font-weight: bold;
        cursor: pointer;

        &:hover {
          background-color: #006aee;
        }
      }

      #paypal-button {
        margin-top: 24px;
      }

      .method-container {
        font-size: 0;

        input {
          display: none;
        }

        .pay-btn {
          position: relative;
          display: inline-block;
          width: 20.5882%;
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
          width: 20.5882%;
          margin-right: 2.9412%;
          background: url('/images/icons/paypal_icon.svg') center no-repeat;
          background-size: 71.4286% auto;
        }

        .pay-btn-cny {
          width: 20.5882%;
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

      button {
        width: 100%;
        height: 46px;
        border: none;
      }

      .enter-email-wrapper {
        .email-des {
          font-size: 14px;
          line-height: 16px;
          color: #4F5862;
          margin-top: 16px;
        }

        .email-checkout {
          height: 46px;
          margin-top: 24px;
          margin-bottom: 12px;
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
      }

      .checkout-container {
        width: 100%;
        display: flex;
        align-items: center;
        justify-content: center;
        min-height: 450px;
      }

      .email-show-wrapper {
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding-bottom: 12px;
        margin-bottom: 16px;
        border-bottom: #E2E3E5 1px solid;

        .email-show {
          font-size: 14px;
          line-height: 20px;
          color: #888C94;

          div {
            font-weight: 700;
            color: #101828;
          }
        }

        .email-change {
          cursor: pointer;
          font-size: 14px;
          line-height: 20px;
          color: #033062;
          display: flex;
          align-items: center;

          svg {
            margin-right: 4px;
          }
        }
      }
    }
  }
}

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

.modal-enter-active,
.modal-leave-active {
  -webkit-transition: opacity .15s linear;
  -o-transition: opacity .15s linear;
  transition: opacity .15s linear;

  .modal-dialog {
    transition: transform 0.3s ease-out;
  }
}

.modal-enter,
.modal-leave-to {
  opacity: 0;

  .modal-dialog {
    transform: translate(0, -15%);
  }
}

@media screen and (min-width: 768px) {
  .store {
    .store-content-main {
      .product-container {
        .product-wrapper {
          .product-content {
            .product-logo-name {
              img {
                width: 55px;
              }

              .windows {
                width: 80px;
              }
            }
          }
        }
      }

      .bePermanentNav {
        &:hover {
          background-color: #F5FBFF;
        }
      }
    }
  }
}

@media screen and (min-width: 768px) and (max-width: 929px) {
  .store {
    padding-top: 120px;

    .store-content-main {
      .product-container {
        .product-wrapper-content {
          position: relative;
          width: 488px;
          margin: 0 auto;

          .price-container {
            right: 0;
            bottom: 0;
          }
        }
      }

      .info-container {

        .info-content,
        .pay-img-text {
          width: 488px;
          margin: 0 auto;
        }
      }
    }
  }
}

@media screen and (max-width: 929px) {
  .store {
    padding-top: 80px;
    padding-bottom: 40px;

    .store-back {
      padding-bottom: 10px;
      font-size: 12px;
      line-height: 18px;
      color: #99A6B2;

      span {
        cursor: pointer;
      }

      svg {
        // transform: scale(.6);
        width: 12px;
        height: 12px;
        vertical-align: middle;
        margin-bottom: 4px;
      }
    }

    .store-content-main {
      .product-container {
        margin-bottom: 20px;
        background: rgba(255, 255, 255, 1);
        box-shadow: 0px 2px 10px 0px rgba(0, 0, 0, 0.08);
        border-radius: 8px;
      }

      .coupon-container {
        margin-top: 22px;
        padding-top: 10px;

        .coupon-input-btn {
          margin-bottom: 22px;
        }

        .coupon-content {
          font-size: 0;
        }
      }

      .price-line {
        display: none;
      }

      .info-container {
        background: rgba(255, 255, 255, 1);
        box-shadow: 0px 2px 10px 0px rgba(0, 0, 0, 0.08);
        border-radius: 8px;

        .method-container .pay-btn {
          img {
            width: 18px;
          }
        }
      }
    }

    .store-content {
      :deep(.edu-get-btn) {
        padding-bottom: 20px;
      }
    }
  }

  :deep(.faq-container) {
    padding-top: 28px;

    .faq {
      font-size: 24px;
      line-height: 32px;
      margin-bottom: 24px;
    }
  }
}

@media screen and (max-width: 767px) {
  .store {
    .store-content-main {
      .product-num {
        display: none;
      }

      .bePermanentNav {
        flex-direction: column;
        margin-bottom: 20px;

        .bePermanentLeft {
          width: 100%;
        }

        .padding {
          padding-right: 22px;
        }

        .bePermanentChange {
          margin-top: 10px;
          width: 100%;
          padding-bottom: 12px;
        }
      }

      .coupon-container {
        .coupon-input-btn {
          font-size: 12px;
        }

        .coupon-content {
          .coupon-code {
            width: 100%;
          }

          .errImg {
            left: unset;
            right: 10px;
          }

          .coupon-apply-btn {
            position: relative;
            left: calc(100% - 80px);
            margin-top: 26px;
            margin-bottom: 25px;
          }

          .text-danger {
            position: absolute;
            top: 46px;
          }
        }
      }

      .product-container {
        padding: 20px;

        .product-wrapper {
          .product-content {
            flex-wrap: wrap;

            .product-logo-name {
              display: flex;
              align-items: center;

              img {
                width: 42px;
              }

              .windows {
                width: 55px;
              }
            }

            .product-num-price {
              display: flex;
              align-items: center;
              justify-content: space-between;
              width: 100%;
              margin-top: 16px;

              &.on-sale {
                justify-content: flex-end;
              }
            }

            .product-num {
              display: block;
              margin-top: 0;
            }

            .bePermanent-product-num {
              display: none;
            }
          }
        }

        .price-container {
          right: 20px;
        }
      }

      .info-container {
        padding: 20px;

        .email-container {
          img {
            right: 14px;
            left: unset;
          }
        }
      }
    }
  }

  .failedPayModal {
    .modal-dialog {
      .modal-content {
        padding: 30px 20px 48px;
      }

      .modal-body {
        .title {
          font-size: 22px;
        }

        .footer-text {
          font-size: 14px;
        }
      }
    }
  }

  .pendingPayModal .modal-dialog {
    .modal-content {
      padding: 30px 20px;
    }
  }
}

@media screen and (min-width: 930px) {
  .store {
    width: 100%;
    min-height: 100vh;

    .store-back {
      max-width: 1024px;
      padding-top: 140px;
      font-size: 18px;
      line-height: 26px;
      color: #99A6B2;

      span {
        cursor: pointer;
      }

      svg {
        vertical-align: middle;
        margin-bottom: 6px;
      }
    }

    .store-content {
      max-width: 1026px;
      padding: 34px 10px 30px;
      position: relative;

      .store-content-main {
        display: flex;
        background: rgba(255, 255, 255, 1);
        box-shadow: 0px 2px 10px 0px rgba(0, 0, 0, 0.08);
        border-radius: 8px;

        .product-container {
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          flex: none;
          width: 57.5547%;
          padding-right: 4.175%;
        }
      }
    }

    .store-content-main {
      .info-container {
        display: flex;
        justify-content: space-between;
        flex-direction: column;
        flex: none;
        width: 43.5447%;
        min-height: 514px;
      }
    }
  }

  .store-permanent {
    min-height: auto;
    padding-bottom: 61px;
  }
}
</style>
