<template>
  <div class="blog-wrapper">
    <Header :isWindows="isWindows" :home="true" />
    <div class="blog-header container">
      <div class="blog-text">
        <div class="blog-message">
          <span class="author" v-if="content.author">By {{ content.author }}</span>
          <span class="date">{{ formatTime }}</span>
          <span class="read-time">{{ content.reading_time }}min Read</span>
        </div>
        <h1>{{ content.title }}</h1>
        <div class="blog-des">{{ content.abstract }}</div>
      </div>
      <div class="img-container">
        <img v-if="content.square_thumbnail" fetchpriority="high" decoding="async" :src="content.square_thumbnail"
          :alt="content.title">
        <img v-else fetchpriority="high" decoding="async" src="/images/blog/blog_default.png" alt="blog default image">
      </div>
    </div>
    <div class="blog-container" ref="blogContainer">
      <div class="container">
        <div class="blog-main"
          :class="{ 'blog-main-old': content.anchors.length === 0 || content.anchors[0].anchor === '' }">
          <div class="blog-left" v-if="content.anchors.length !== 0 && content.anchors[0].anchor !== ''">
            <div class="catalogues-container">
              <div class="left-title">CONTENTS</div>
              <div class="catalogue-container">
                <div class="catalogue" v-for="(item, index) in content.anchors" :key="index">
                  <a :href="'#' + item.anchor" :class="{ 'active-catalogue': activeCatalogue === item.anchor }"
                    @click="linkSmooth(item.anchor, $event)">
                    {{ item.title }}
                  </a>
                </div>
              </div>
            </div>
          </div>
          <div class="blog-content" @click="handleLink" v-html="content.content"></div>
          <div class="blog-right" v-if="isFixed">
            <div class="school_button">
              <a :href="localHref('/back-to-school?utm_source=web&utm_medium=blog_banner&utm_campaign=2025_bts')">
                <img class="pc" :src="imgSrc" alt="icon">
              </a>
            </div>
            <!-- 弹出框 -->
            <!-- <div v-if="showDialog && closeDialog" class="float__cta">
              <a href="javascript:;" @click="closeDialog = false"><img src="/images/blog/float/close.png" alt="close"></a>
              <span class="float__span"><img src="/images/blog/float/pdf.png" alt="pdf"></span>
              <h2>Your Hassle-Free PDF Toolkit</h2>
              <p>PDF Reader Pro enables effortless <span>PDF customization</span> and <span>OCR conversion</span> for Mac,
                Windows, iOS, and Android.</p>
              <div class="btn">
                <a :href="isWindows ? localHref('/windows/download') : localHref('/downloading')">Download For Free</a>
              </div>
            </div> -->
            <!-- 侧边Facebook栏 -->
            <div class="share toFixed">
              <span id="fb-share-btn" @click="fbShare">
                <img loading="lazy" src="~/assets/images/blog/ic_blog_facebook.png" alt="Share facebook">
              </span>
              <a class="tw-share-btn" :href="'http://twitter.com/intent/tweet?url=' + link + '&text=' + content.title"
                target="_blank" @click="twiShare">
                <span><img loading="lazy" src="~/assets/images/blog/ic_blog_twitter.png" alt="Share twtter"></span>
              </a>
              <transition>
                <span v-show="backTop" class="backTop">
                  <img loading="lazy" src="~/assets/images/blog/blog_upward.png" alt="Back" @click="backToTop">
                </span>
              </transition>
            </div>
          </div>
        </div>
      </div>
    </div>
    <div class="helpful container">
      Was this article helpful for you?
      <div class="button-container">
        <div class="button" :class="{ 'select': activeUse === 1, 'not-select': activeUse === 2 }" @click="useful(1)">
          <Helpful />Yes
        </div>
        <div class="button" :class="{ 'select': activeUse === 2, 'not-select': activeUse === 1 }" @click="useful(2)">
          <Invalid /> No
        </div>
      </div>
    </div>
    <div ref="flag" class="page-control container">
      <a v-if="nextBtn" class="next" :href="localHref('/blog/' + nextBtn.path)"><img loading="lazy"
          src="~/assets/images/icons/ic_before_left.png" alt=""><span>{{ nextBtn.title }}</span></a>
      <a v-if="prevBtn" class="prev" :href="localHref('/blog/' + prevBtn.path)"><span>{{ prevBtn.title }}</span><img
          loading="lazy" src="~/assets/images/icons/ic_before_right.png" alt=""></a>
    </div>
    <BlogBlock v-if="blogs" :blog="blogs">
      <h3 class="title container">{{ $t("home.tips.title") }}</h3>
    </BlogBlock>
    <GetProduct :isWindows="platform.isWindows || platform.isAndroid" :isMac="platform.isMac || platform.isIOS" />
    <Footer :enableGifDialog="false" :showLang="true" :locales="locales" />
    <SchoolBanner />
  </div>
</template>

<script setup lang="ts">
import dayjs from 'dayjs'
import $ajax from '~/utils/axios'
import Header from '~/components/common/Header.vue'
import Footer from '~/components/common/Footer.vue'
import GetProduct from '~/components/blog/GetProduct.vue'
import BlogBlock from '~/components/homepage/BlogBlock.vue'
import SchoolBanner from '~/components/SchoolBanner.vue'
import Helpful from '../assets/images/icons/helpful.svg?component'
import Invalid from '../assets/images/icons/invalid.svg?component'

//设置i18n路由失效
defineI18nRoute(false)
const route = useRoute()
const platform = usePlatform()
const $config = useRuntimeConfig().public
const localHref = useLocalPath()
const locales = ['en', 'de', 'ru', 'id', 'fr', 'ja', 'ko', 'es']
let SEOLocales = ['']
const isWindows = ref(platform.isWindows || platform.isAndroid)
const content = ref<any>({})
const prevBtn = ref<any>([])
const nextBtn = ref<any>([])
const blogs = ref<any>({})
const link = ref($config.webHost + route.path)
const scrollTop = ref(0)
const backTop = ref(false)
const isFixed = ref(true)
const showDialog = ref(false)
const closeDialog = ref(true)
const activeCatalogue = ref('')

try {
  const url = $config.domain + `/blog/${route.params.blog}.json`
  const { data } = await useAsyncData(
    route.path,
    () => $ajax.get(url)
  )
  const dataToRaw: any = data?.value
  const thumbUrl = dataToRaw.data.thumb_url
  SEOLocales = dataToRaw.language
  dataToRaw.data.thumb_url = /^(https?)/.test(thumbUrl) ? thumbUrl : $config.domain + thumbUrl

  dataToRaw.data.content = dataToRaw.data.content.replace(/\bsrc\b\s*=\s*[\'\"]?([^\'\"]*)[\'\"]?/gi, function (match: string, capture: string) {
    if (/^https?:\/\//gi.test(capture)) {
      return `src="${capture}"`
    }
    return `src="${$config.domain}${capture}"`
  })
  dataToRaw.data.content = dataToRaw.data.content.replace(/\bhref\b\s*=\s*[\"\']https:\/\/apps\.apple\.com\/app\/?([^\"\']*)[\"\']?/gi, function (match: string, capture: string) {
    return `href="https://apps.apple.com/app/${capture}" class="appLink"`
  })
  const prev = dataToRaw.prev_post.title ? { title: dataToRaw.prev_post.title, path: dataToRaw.prev_post.slug } : null
  const next = dataToRaw.next_post.title ? { title: dataToRaw.next_post.title, path: dataToRaw.next_post.slug } : null

  let reqUrl = $config.domain + '/api/posts/index?per=3'
  const dataBlog = await useAsyncData(
    () => $ajax.get(reqUrl)
  )
  const blog = dataBlog.data.value?.data.map((value: any) => {
    let url = value.thumb_url
    url = /^(https?)/.test(url) ? url : $config.domain + url
    return {
      thumbnailUrl: url,
      title: value.title,
      createdAt: value.show_at === 1 ? value.created_at : value.updated_at,
      slug: value.slug
    }
  })
  content.value = dataToRaw.data
  prevBtn.value = prev
  nextBtn.value = next
  blogs.value = blog
  // 初始化活跃的锚点
  if (content.value.anchors.length !== 0) {
    activeCatalogue.value = content.value.anchors[0].anchor
  }
} catch (err: any) {
  if (route.query.forward === 'home') {
    navigateTo('/')
  } else if (route.query.forward === 'help') {
    navigateTo('/help')
  } else if (route.query.forward === 'blog') {
    navigateTo('/blog')
  } else {
    showError({
      statusCode: 404,
      statusMessage: "Page not found"
    })
  }
}

let formatTime = computed(() => {
  return dayjs(content.value.show_at === 1 ? content.value.created_at : content.value.updated_at).format('ddd. DD MMM. YYYY')
})
const suffix = !content.value.default_switch ? '丨PDF Reader Pro' : ''
const seo_title = content.value.seo_title ? content.value.seo_title : content.value.title
const SeoHeader = useLanSeoHeader(seo_title + suffix, content.value.seo_description, content.value.seo_keywords, SEOLocales, true)
useHead(SeoHeader)
useSeoMeta({
  ogUrl: $config.webHost + '/blog/' + content.value.slug
})
useHead(
  {
    meta: [
      {
        hid: 'og:image',
        property: 'og:image',
        content: content.value.thumb_url
      },
      {
        hid: 'og:image:secure_url',
        property: 'og:image:secure_url',
        content: content.value.thumb_url
      },
      {
        hid: 'twitter:image:src',
        property: 'twitter:image:src',
        content: content.value.thumb_url
      }
    ],
    link: [
      {
        hid: 'amphtml',
        rel: 'amphtml',
        href: 'https://www.pdfreaderpro.com/amp' + route.path
      }]
  }
)
const handleLink = (e: any) => {
  let ele = null
  if (e.target.className === 'appLink') {
    ele = e.target
  } else if (e.target.parentElement.className === 'appLink') {
    ele = e.target.parentElement
  } else {
    return
  }
  const lang = navigator.language.toLowerCase()
  if (lang.indexOf('zh-cn') > -1) {
    e.preventDefault()
    let href = ele.getAttribute('href')
    href = href.replace(/\/app\//, '/cn/app/')
    window.open(href, '_blank')
  }
}
const fbShare = () => {
  // @ts-ignore
  FB.ui({
    method: 'share',
    href: window.location.href
    // @ts-ignore
  }, function (response) { });
}
const twiShare = (event: any) => {
  event.preventDefault();
  var d = document, e = encodeURIComponent;
  var url = "https://twitter.com/intent/tweet?url=" + e(link.value) + "&text=" + e(content.value.title) + " by @PDFReaderPro"
  function twShare() {
    if (!window.open(url, 'twitter', 'toolbar=0,resizable=1,scrollbars=yes,status=1,width=600,height=600')) location.href = url
  };
  if (/Firefox/.test(navigator.userAgent)) {
    setTimeout(twShare, 0)
  } else {
    twShare()
  }
}
const flag = ref()
const blogContainer = ref()
const handleScroll = () => {
  const scrollTops = window.pageYOffset || document.documentElement.scrollTop || document.body.scrollTop
  scrollTop.value = scrollTops
  // 回到顶部
  if (scrollTop.value > 300) {
    backTop.value = true
  } else {
    backTop.value = false
  }
  const scrollHeight = document.documentElement.scrollHeight || document.body.scrollHeight;
  // 10%弹窗
  if (scrollTop.value > (scrollHeight / 10)) {
    showDialog.value = true
  }
  if (scrollTops < 300) {
    showDialog.value = false
  }
  // 页面目录
  if (content.value.anchors.length !== 0 && content.value.anchors[0].anchor !== '') {
    //遍历小标题
    for (let i = 0; i < content.value.anchors.length; i++) {
      //获取小标题距离屏幕顶端的距离
      //@ts-ignore
      let offsetTop = document.querySelector("#" + content.value.anchors[i].anchor)?.offsetTop + blogContainer.value.offsetTop - 82
      //根据条件做出判断，屏幕顶端的距离小于100且没有被标明在读时
      if ((offsetTop - scrollTops) < 100 && activeCatalogue.value !== content.value.anchors[i].anchor) {
        activeCatalogue.value = content.value.anchors[i].anchor
      }
    }
  }
  isFixed.value = (flag.value.offsetTop - window.innerHeight) >= scrollTop.value
}
const linkSmooth = (id: string, e: any) => {
  e.preventDefault()
  //@ts-ignore
  let offsetTop = document.querySelector("#" + id).offsetTop + blogContainer.value.offsetTop
  window.scrollTo({
    left: 0,
    top: offsetTop,
    behavior: 'smooth'
  })
}
const backToTop = () => {
  window.scrollTo({
    left: 0,
    top: 0,
    behavior: 'smooth'
  })
}
onBeforeUnmount(() => {
  window.removeEventListener('scroll', handleScroll)
})
onMounted(() => {
  /* eslint-disable */
  (function (d, s, id) {
    var js, fjs = d.getElementsByTagName(s)[0];
    if (d.getElementById(id)) { return; }
    js = d.createElement(s); js.id = id;
    // @ts-ignore
    js.src = "https://connect.facebook.net/en_US/sdk.js";
    // @ts-ignore
    fjs.parentNode.insertBefore(js, fjs);
  }(document, 'script', 'facebook-jssdk'));
  // @ts-ignore
  window.fbAsyncInit = function () {
    // @ts-ignore
    FB.init({
      appId: '589202108156982',
      autoLogAppEvents: true,
      xfbml: true,
      version: 'v3.1'
    })
  }
  handleScroll()
  window.addEventListener('scroll', handleScroll)
})

// 有效性
const activeUse = ref(0)
const useful = (status: number) => {
  if (activeUse.value !== 0) return
  activeUse.value = status
  $ajax({
    method: 'POST',
    url: $config.domain + '/api/useful/add',
    data: {
      id: content.value.id,
      type: 1,
      status
    }
  })
}
const imgSrc = ref('/images/backschool/banner/blog_card.png')
onMounted(() => {
  const currentDate = new Date() // 获取当前时间
  const targetSevenDate = new Date('2025-08-25T10:00:00+08:00')
  const targetSixDate = new Date('2025-08-26T10:00:00+08:00')
  const targetFiveDate = new Date('2025-08-27T10:00:00+08:00')
  const targetFourDate = new Date('2025-08-28T10:00:00+08:00')
  const targetThreeDate = new Date('2025-08-29T10:00:00+08:00')
  const targetTwoDate = new Date('2025-08-30T10:00:00+08:00')
  const targetOneDate = new Date('2025-08-31T10:00:00+08:00')
  const targetZeroDate = new Date('2025-09-01T10:00:00+08:00')
  if (currentDate < targetSevenDate) {
    imgSrc.value = '/images/backschool/banner/blog_card.png'
  } else if (currentDate < targetSixDate) {
    imgSrc.value = '/images/backschool/banner/blog_card_7.png'
  } else if (currentDate < targetFiveDate) {
    imgSrc.value = '/images/backschool/banner/blog_card_6.png'
  } else if (currentDate < targetFourDate) {
    imgSrc.value = '/images/backschool/banner/blog_card_5.png'
  } else if (currentDate < targetThreeDate) {
    imgSrc.value = '/images/backschool/banner/blog_card_4.png'
  } else if (currentDate < targetTwoDate) {
    imgSrc.value = '/images/backschool/banner/blog_card_3.png'
  } else if (currentDate < targetOneDate) {
    imgSrc.value = '/images/backschool/banner/blog_card_2.png'
  } else if (currentDate < targetZeroDate) {
    imgSrc.value = '/images/backschool/banner/blog_card_1.png'
  } else {
    imgSrc.value = '/images/backschool/banner/blog_card.png'
  }
})
</script>

<style lang="scss" scoped>
@use '~/assets/style/blog.scss';
@media (min-width: 1280px) {
  .container {
    max-width: 1220px;
  }
}

.blog-wrapper {
  padding-top: calc(var(--pdfSiteBannerHeight, 0px) + 56px);
  color: #1d2023;

  .blog-header {
    display: flex;
    justify-content: space-between;
    margin-top: 70px;
    margin-bottom: 40px;

    @media screen and (min-width: 930px) {
      max-width: 1020px;
    }

    .blog-text {
      width: 57%;

      .blog-message {
        font-size: 14px;
        font-weight: 700;
        line-height: 20px;
        color: #4F5862;

        span+span {
          margin-left: 32px;
        }

        .read-time {
          background: #F6F7FA;
          line-height: 28px;
          padding: 0 15px;
          display: inline-block;
          border-radius: 70px;
        }
      }

      h1 {
        margin-top: 40px;
        font-size: 40px;
        font-weight: 700;
        line-height: 48px;
        color: #001A35;
      }

      .blog-des {
        font-size: 24px;
        line-height: 32px;
        color: #3F454B;
        margin-top: 32px;
      }
    }

    .img-container {
      width: 40%;

      img {
        width: 100%;
      }
    }
  }

  .blog-container {
    position: relative;
  }

  .blog-main {
    border-top: 1px solid #C4C8CC;
    padding-top: 40px;
    display: flex;

    .blog-left {
      flex-shrink: 0;
      width: 224px;
      margin-right: 28px;
      position: relative;

      .catalogues-container {
        position: sticky;
        top: 82px;
        left: 0;
      }

      .left-title {
        font-size: 16px;
        font-weight: 700;
        line-height: 40px;
        color: #232748;
        border-bottom: 1px solid #C4C8CC;
      }

      .catalogue-container {
        margin-top: 16px;

        .catalogue {
          padding: 12px 0;

          a {
            padding-left: 10px;
            font-size: 14px;
            line-height: 20px;
            display: block;
            color: #52555F;
            position: relative;
          }

          .active-catalogue {
            background: #0074F80D;

            &::before {
              position: absolute;
              top: 0;
              left: 0;
              content: '';
              width: 4px;
              height: 100%;
              background: #0074F8;
            }
          }
        }
      }
    }
  }

  .blog-main-old {
    display: block;

    .blog-content {
      margin: 0 auto;
    }

    @media screen and (min-width: 929px) {
      .blog-right {
        padding: 0;
        position: fixed;
        z-index: 3;
        bottom: 20px;
        left: 50%;
        transform: translate(350px, 0);

        @media (max-width: 1280px) {
          .float__cta {
            display: none;
          }
        }
      }
    }
  }

  .share {
    position: sticky;
    left: 0px;
    top: 530px;
    transform: translate(10px, 0);
    margin-top: 10px;
    z-index: 5;

    span {
      display: block;
      width: 38px;
      height: 38px;
      line-height: 38px;
      text-align: center;
      cursor: pointer;

      img {
        width: 100%;
        border-radius: 50%;
        background-color: #CED6E1;

        &:hover {
          background: #0097ff;
          opacity: 1;
        }
      }
    }

    .backTop {
      margin-bottom: 20px;
    }

    .tw-share-btn {
      display: inline-block;
      margin: 14px 0;
    }
  }

  .page-control {
    display: none;
    margin-top: 50px;
    font-size: 16px;

    &::after {
      content: '';
      display: block;
      clear: both;
    }

    a {
      display: inline-flex;
      align-items: center;
      width: 50%;
      color: #0097ff;

      img {
        width: 15px;
      }

      &:hover {
        color: #007AFF;
        text-decoration: underline;
      }

      &.prev {
        float: right;
        justify-content: flex-end;

        img {
          margin-left: 18px;
        }
      }

      &.next {
        float: left;

        img {
          margin-right: 18px;
        }
      }
    }
  }

  span.v-enter-active,
  span.v-leave-active {
    transition: opacity .5s;
  }

  span.v-enter,
  span.v-leave-to

  /* .fade-leave-active below version 2.1.8 */
    {
    opacity: 0;
  }

  @media screen and (max-width: 929px) {
    .blog-header {
      flex-direction: column;
      margin-top: 22px;
      margin-bottom: 48px;

      .blog-text {
        width: 100%;

        .blog-message {
          font-size: 11px;
          line-height: 16px;

          span+span {
            margin-left: 12px;
          }

          .read-time {
            line-height: 24px;
          }
        }

        h1 {
          margin-top: 8px;
          font-size: 36px;
          line-height: 44px;
        }

        .blog-des {
          font-size: 18px;
          line-height: 28px;
          margin-top: 20px;
        }
      }

      .img-container {
        margin-top: 20px;
        width: 100%;
      }
    }

    .blog-main {
      padding-top: 24px;

      .blog-left {
        display: none;
      }
    }

    .share {
      position: fixed;
      top: unset;
      left: unset;
      right: 24px;
      bottom: 20px;
      transform: translate(10px, 0);
      margin-top: 10px;
      z-index: 5;

      span {
        display: block;
        width: 38px;
        height: 38px;
        line-height: 38px;
        text-align: center;
        cursor: pointer;

        img {
          width: 100%;
          border-radius: 50%;
          background-color: #CED6E1;

          &:hover {
            background: #0097ff;
            opacity: 1;
          }
        }
      }

      .backTop {
        margin-bottom: 20px;
      }

      .tw-share-btn {
        display: inline-block;
        margin: 14px 0;
      }
    }
  }

  @media screen and (min-width: 768px) {
    .blog-content {
      width: 700px;
      min-width: initial;
      min-width: auto;
      padding-left: 0;
      padding-right: 0;
    }

    .page-control {
      display: block;
      width: 700px;
      min-width: initial;
      min-width: auto;
      padding-left: 0;
      padding-right: 0;

      a {
        width: 300px;
      }
    }
  }

  @media screen and (min-width: 930px) {
    padding-top: calc(var(--pdfSiteBannerHeight, 0px) + 80px);

    .share {
      display: block;
    }
  }
}

:deep(.templates-container) {
  .img-wrapper {
    text-align: center;
  }

  .img-container {
    position: relative;
    display: inline-block;
  }

  .img-container img {
    width: 100%;
    max-width: 700px;
  }

  .img-container .template-img {
    position: absolute;
    overflow: hidden;
    top: 14.815%;
    left: 10.714%;
    width: 64%;
    height: 72.5926%;
    background-repeat: no-repeat;
    background-size: 100% auto;
  }

  .download-btn {
    margin-top: 30px;
    text-align: center;
    display: flex;
    align-items: center;
    justify-content: center;
  }

  .download-btn a {
    display: inline-flex;
    justify-content: center;
    align-items: center;
    width: 100%;
    max-width: 228px;
    height: 50px;
    line-height: 50px;
    text-align: center;
    border-radius: 25px;
    background: linear-gradient(128deg, #0097ff 0%, #0070ff 100%);
    text-decoration: none;
  }

  .download-btn a:hover {
    background: #007aff;
  }

  .download-btn a:active {
    background: #007aff;
  }

  .download-btn a span {
    display: inline-block;
    font-size: 16px;
    font-weight: bold;
    color: #fff;
    line-height: 22px;
  }

  .download-btn a .download-icon {
    width: 22px;
    height: 20px;
    margin-right: 5px;
  }

  .download-btn a.fill {
    margin-left: 20px;
    background: #fff;
    color: #0097ff;
    border-radius: 33px;
    border: 2px solid #0097ff;
    font-weight: 700;
  }

  .download-btn a:hover {
    color: #FFFFFF;
    background-color: #0097FF;
  }

  @media screen and (max-width: 767px) {
    & {
      padding: 0 10px;
    }

    .download-btn a.fill {
      display: none;
    }
  }
}

:deep(.other-show) {
  display: none;
}

// 添加弹窗
.blog-right {
  margin-left: 30px;
  padding-top: 260px;
  width: 220px;
  flex-shrink: 0;

  .school_button {
    position: sticky;
    z-index: 8;
    right: 0;
    top: 100px;
    max-width: 220px;
    margin-bottom: 30px;

    img {
      width: 100%;
    }

    @media screen and (max-width: 1280px) {
      img {
        display: none;
      }
    }
  }

  .float__cta {
    position: sticky;
    z-index: 8;
    right: 0;
    top: 150px;
    width: 100%;
    max-width: 220px;
    background: url('/images/blog/float/back.png') center center/100% 100% no-repeat;
    padding: 56px 19px 48px;
    text-align: center;
    transition: all .5s ease-in;
  }

  .float__cta>span {
    display: inline-flex;
    position: absolute;
    left: 16px;
    top: 8px;
  }

  .float__span {
    display: flex;
    align-items: center;
    font-size: 24px;
    font-weight: 700;
    line-height: 56px;
    color: #fff;
  }

  .float__cta>a {
    display: inline-flex;
    position: absolute;
    right: 15px;
    top: 8px;
  }

  .float__cta>a img {
    max-width: 28px;
  }

  .float__cta>span img {
    max-width: 36px;
  }

  .float__cta h2 {
    margin: 0px 0px 12px;
    font-size: 20px;
    font-weight: 700;
    line-height: 28px;
    text-align: center;
    color: #fff;
  }

  .float__cta .btn {
    display: flex;
    margin-top: 16px;
    align-items: center;
    justify-content: center;
  }

  .float__cta .btn>a {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 100%;
    height: 36px;
    text-decoration: none;
    background-color: #F4F8FF;
    color: #FE4A49;
    font-size: 14px;
    text-transform: uppercase;
    max-width: 206px;
    border-radius: 250px;
    font-weight: 600;
    box-shadow: 0 8px 20px rgba(0, 0, 0, 0.3);
  }

  .float__cta p {
    font-size: 16px;
    line-height: 24px;
    color: #fff;
    margin: 0 4px;
  }

  .float__cta p span {
    font-weight: bold;
  }
}

@media (max-width: 1280px) {
  .blog-right {
    margin-left: 0px;
    padding-top: 0px;
    width: auto;

    .float__cta {
      display: none;
    }
  }
}

// 有效性
.helpful {
  display: flex;
  justify-content: center;
  margin-top: 64px;
  padding: 18px 0;
  font-size: 16px;
  font-weight: 700;
  line-height: 32px;
  color: #3F454B;

  .button-container {
    margin-left: 24px;
    display: flex;
  }

  .button {
    width: 110px;
    display: flex;
    align-items: center;
    justify-content: center;
    line-height: 32px;
    border: 1px solid #3091FF;
    border-radius: 4px;
    font-size: 14px;
    color: #065CBC;
    margin-right: 8px;
    cursor: pointer;

    svg {
      margin-right: 4px;
    }

    &:hover {
      background: #F5FAFF;
    }

    &.select {
      background: #E6F2FF;
    }

    &.not-select {
      cursor: not-allowed;
    }
  }
}

@media screen and (max-width: 929px) {
  .helpful {
    padding: 0;
    margin-top: 32px;
    flex-direction: column;
    align-items: center;

    .button-container {
      margin-left: 0px;
      margin-top: 12px;
    }
  }
}</style>
