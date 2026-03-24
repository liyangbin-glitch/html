<template>
  <Header />
  <main>
    <div class="help-wrapper">
      <FaqSearchNav :category="Data.faq.category" :faqPlatform="Data.faq.platform"
        :menuShow="menuShow" />
      <div class="help-container container">
        <aside>
          <el-scrollbar>
            <div class="nav">
              <ul v-if="Data.all_faqs.length">
                <template v-for="(title, index) in Data.all_faqs">
                  <li v-if="title.questions.length" :key="index" class="topic-title">
                    <div class="how-to-container" :class="{ active: CurrentTopicId === title.id }">
                      <span></span>
                      <div v-if="title.questions.length" class="how-to-help">
                        <a v-if="title.questions.length === 1" :href="'/help/' + title.questions[0].slug"
                          class="title">{{ title.title
                          }}</a>
                        <div v-else class="title" @click="CurrentTopicId = title.id">{{ title.title }}</div>
                        <ul v-if="title.questions.length !== 1 && CurrentTopicId === title.id">
                          <template v-for="(item, ind) in title.questions">
                            <li v-if="item.overview" :key="ind">
                              <a :href="'/help/' + item.slug" class="nav-item"
                                :class="{ active: Data.faq.slug === item.slug }">{{ item.overview }}</a>
                            </li>
                          </template>
                        </ul>
                      </div>
                    </div>
                  </li>
                </template>
              </ul>
            </div>
          </el-scrollbar>
        </aside>
        <nav>
          <div class="nav-title" :class="{ active: navShow }" @click="navShow = !navShow">Contents<span></span></div>
          <div class="nav" :class="{ active: navShow }">
            <ul v-if="Data.all_faqs.length">
              <template v-for="(title, index) in Data.all_faqs">
                <li v-if="title.questions.length" :key="index" class="topic-title">
                  <div class="how-to-container" :class="{ active: CurrentTopicId === title.id }">
                    <span></span>
                    <div v-if="title.questions.length" class="topic-container">
                      <a v-if="title.questions.length === 1" :href="'/help/' + title.questions[0].slug"
                        class="title">{{ title.title }}</a>
                      <div v-else class="title" @click="CurrentTopicId = title.id">{{ title.title }}</div>
                      <ul v-if="title.questions.length !== 1 && CurrentTopicId === title.id">
                        <template v-for="(item, ind) in title.questions" :key="ind">
                          <li>
                            <a :href="'/help/' + item.slug" class="nav-item"
                              :class="{ active: Data.faq.slug === item.slug }">{{ item.overview }}</a>
                          </li>
                        </template>
                      </ul>
                    </div>
                  </div>
                </li>
              </template>
            </ul>
          </div>
        </nav>
        <div class="help-content">
          <div class="question-wrapper">
            <div class="question">
              <div class="title">
                <h1 class="main-title" v-html="Data.faq.question"></h1>
                <div v-if="Data.faq.sub_question" class="sub-title">
                  {{ Data.faq.sub_question }}
                </div>
              </div>
            </div>
          </div>
          <div class="answer-wrapper">
            <div class="answer" @click="handleLink">
              <article v-html="Data.faq.answer"></article>
            </div>
          </div>
          <div class="line"></div>
          <div class="helpful">
            Was this article helpful for you?
            <div class="button-container">
              <div class="button" :class="{ 'select': activeUse === 1, 'not-select': activeUse === 2 }"
                @click="useful(1)">
                <Helpful />Yes
              </div>
              <div class="button" :class="{ 'select': activeUse === 2, 'not-select': activeUse === 1 }"
                @click="useful(2)">
                <Invalid /> No
              </div>
            </div>
          </div>
          <div class="line"></div>
          <div class="more-faq-wrapper">
            <div class="more">
              <h2>More FAQ</h2>
              <ul>
                <li v-for="(item, index) in Data.more_faqs" :key="index"><a :href="'/help/' + item.slug">
                    <h3>{{ item.shot_question }}</h3>
                  </a></li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
    <FooterBanner />
  </main>
  <Footer :showLang="false" />
</template>

<script setup lang="ts">
import $ajax from '~/utils/axios'
import Header from '~/components/common/Header.vue'
import Footer from '~/components/common/Footer.vue'
import FaqSearchNav from '~/components/help/FaqSearchNav.vue'
import Helpful from '../assets/images/faq/helpful.svg?component'
import Invalid from '../assets/images/faq/invalid.svg?component'
import FooterBanner from '~/components/FooterBanner.vue'

defineI18nRoute(false)
const platform = usePlatform()
const route = useRoute()
const $config = useRuntimeConfig().public

type DataType = {
  all_faqs?: any,
  faq?: any,
  more_faqs?: any
}
const Data = ref<DataType>({})
const CurrentTopicId = ref('')

try {
  const reqUrl = $config.domain + '/api/question/' + route.params.question + '.json?product=2'
  const reg = /^(\/mac|\/windows|\/android|\/ios|\/team-plan|\/lynxpdfeditor|\/pc|\/member-system)/g
  const { data } = await useAsyncData(
    route.path,
    () => $ajax.get(reqUrl)
  )
  const faq = data.value?.data.faq
  if (Array.isArray(faq)) {
    console.log(route.fullPath)
    showError({
      statusCode: 404,
      statusMessage: "Page not found"
    })
  }
  if (faq.category === 'How to') {
    navigateTo('/how-to/' + faq.slug, { redirectCode: 302 })
  }
  faq.answer = faq.answer.replace(/\bsrc\b\s*=\s*[\'\"]?([^\'\"]*)[\'\"]?/gi, function (match: any, capture: any) {
    if (/^https?:\/\//gi.test(capture)) {
      return `src="${capture}"`
    }
    return `src="${$config.domain}${capture}"`
  })
  faq.answer = faq.answer.replace(/\bhref\b\s*=\s*[\"\']https:\/\/apps\.apple\.com\/app\/?([^\"\']*)[\"\']?/gi, function (match: any, capture: any) {
    return `href="https://apps.apple.com/app/${capture}" class="appLink"`
  })
  const moreFaqs = data.value?.data.more_faqs.map((val: any) => {
    return {
      shot_question: val.shot_question,
      slug: val.slug
    }
  })
  Data.value = {
    all_faqs: data.value?.data.all_faqs,
    faq: faq,
    more_faqs: moreFaqs
  }
  CurrentTopicId.value = Data.value.faq.topic_id
} catch (err) {
  console.log(err)
  console.log(route.fullPath)
  // console.log(req ? req.headers.referer : document.referrer)
  if (route.query.forward === 'home') {
    navigateTo('/', { redirectCode: 302 })
  } else if (route.query.forward === 'help') {
    navigateTo('/help', { redirectCode: 302 })
  } else if (route.query.forward === 'blog') {
    navigateTo('/blog', { redirectCode: 302 })
  } else {
    showError({
      statusCode: 404,
      statusMessage: "Page not found"
    })
  }
}

const suffix = !Data.value.faq.default_switch ? '丨LynxPDF' : ''
useHead({
  title: (Data.value.faq.title || Data.value.faq.question) + suffix,
  meta: [
    {
      name: 'keywords',
      content: Data.value.faq.seo_keywords
    },
    {
      name: 'description',
      content: Data.value.faq.seo_description
    },
    {
      property: 'og:title',
      content: Data.value.faq.question + suffix
    },
    {
      property: 'og:description',
      content: Data.value.faq.seo_description
    },
    {
      property: 'og:url',
      content: 'https://www.lynxpdf.com/help/' + route.params.question
    },
    {
      property: 'twitter:title',
      content: Data.value.faq.question + suffix
    },
    {
      property: 'twitter:description',
      content: Data.value.faq.seo_description
    },
    {
      property: 'og:site_name',
      content: 'Help Center'
    }
  ],
  link: [{
    rel: 'canonical',
    href: 'https://www.lynxpdf.com/help/' + route.params.question
  }]
})

const navShow = ref(false)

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
  if (lang.includes('zh-cn')) {
    e.preventDefault()
    let href = ele.getAttribute('href')
    href = href.replace(/\/app\//, '/cn/app/')
    window.open(href, '_blank')
  }
}
const menuShow = ref(false)
const changMenuShow = (item: boolean) => {
  menuShow.value = item
}

// 有效性
const activeUse = ref(0)
const useful = (status: number) => {
  if (activeUse.value !== 0) return
  activeUse.value = status
  $ajax({
    method: 'POST',
    url: $config.domain + '/api/useful/add',
    data: {
      id: Data.value.faq.id,
      type: 2,
      status
    }
  })
}
</script>

<style lang="scss" scoped>
main {
  margin-top: 64px;
  font-family: Helvetica;
}
:deep(.navbar-fixed-top) {
  .navbar {
    .help {
      .el-dropdown-link {
        color: #0097ff;
      }
    }
  }
}

.help-wrapper {
  font-size: 14px;
  color: #333;
  line-height: 1.42857;

  :deep(table) {
    border-collapse: collapse;
    border-spacing: 0;
  }

  :deep(th) {
    text-align: left;
  }

  a {
    color: #337ab7;

    &:hover {
      color: #23527c;
      text-decoration: underline;
    }
  }

  .question {
    display: flex;
    margin-top: 17px;
    font-weight: normal;
    color: #333333;

    .initial {
      font-size: 24px;
      line-height: 1.1;
    }

    .main-title {
      font-size: 36px;
      font-family: Helvetica-Bold, Helvetica;
      font-weight: bold;
      color: #1d2023;
      line-height: 44px;
    }

    .sub-title {
      margin-top: 50px;
      font-size: 20px;
      font-weight: 500;
      color: #333333;
      line-height: 32px;
    }
  }

  .answer-wrapper {
    margin-top: 40px;
    margin-bottom: 80px;

    .answer {
      display: flex;

      :deep(article) {
        width: 100%;
        color: #3f454b;
        font-size: 16px;
        line-height: 28px;

        ul {
          padding-left: 20px;
        }

        li {
          list-style: inherit;
        }

        p {
          margin-bottom: 10px;
        }

        a {
          color: #0097ff;

          &:hover {
            color: #007aff;
          }
        }

        pre {
          white-space: pre-wrap;
          word-wrap: break-word;
        }

        img {
          max-width: 100%;
          height: auto !important;
        }

        .table-container {
          .table-content {
            padding-left: 10px;
            padding-right: 10px;
          }

          table {
            .title {
              width: 30%;
            }

            .free {
              width: 10%;
            }

            .months {
              width: 22.58%;
            }

            .permanent {
              width: 20.16%;
            }

            .premuim {
              width: 17.26%;
            }
          }
        }
      }
    }

    .initial {
      font-size: 24px;
      font-weight: normal;
      color: #333333;
      line-height: 1.1;

      span {
        display: inline-block;
      }
    }
  }

  .line {
    width: 100%;
    height: 1px;
    margin: 32px 0;
    background-color: #e6e6e6;
  }

  .more-faq-wrapper {
    h2 {
      margin-bottom: 40px;
      font-size: 30px;
      font-family: Helvetica-Bold, Helvetica;
      color: rgba(29, 32, 35, 1);
      line-height: 42px;
    }

    li {
      a {
        display: block;
        margin-bottom: 20px;
        color: rgba(63, 69, 75, 1);
        line-height: 26px;
        text-decoration: none;

        h3 {
          font-weight: normal;
          font-size: 16px;
        }

        &:hover {
          color: #0097ff;
        }
      }
    }
  }

  @media screen and (max-width: 575px) {
    .question-wrapper {
      .question {
        .main-title {
          font-size: 30px;
          line-height: 42px;
        }
      }
    }
  }

  @media screen and (max-width: 929px) {
    .more-faq-wrapper {
      margin-bottom: 100px;
    }
  }

  @media screen and (max-width: 767px) {
    .answer-wrapper {
      .answer {
        :deep(article) {
          .table-container {
            width: 100%;
            overflow-x: auto;

            .table-content {
              width: 630px;
            }
          }
        }
      }
    }
  }

  @media screen and (min-width: 768px) {
    .answer-wrapper {
      .answer {
        :deep(article) {
          .table-container {
            min-width: 610px;

            .table-content {
              width: 100%;
            }
          }
        }
      }
    }
  }

  @media screen and (min-width: 930px) {

    .help-container {
      position: relative;
      display: flex;
      margin: 50px auto 100px;

      .faq-title {
        margin-top: 17px;
        margin-bottom: 74px;
        padding-left: 20px;
        font-size: 30px;
        font-family: Helvetica-Bold, Helvetica;
        font-weight: bold;
        color: rgba(29, 32, 35, 1);
        line-height: 42px;
      }

      .help-content {
        margin-left: 5.0847%;
        width: 66.9493%;
      }
    }
  }
}

// 有效性
.helpful {
  display: flex;
  justify-content: center;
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
    flex-direction: column;
    align-items: center;

    .button-container {
      margin-left: 0px;
      margin-top: 12px;
    }
  }
}

// 侧边栏
aside {
  display: none;
  position: sticky;
  top: 120px;
  flex: none;
  height: calc(100vh - 140px);

  .el-scrollbar {
    height: 100%;
  }

  .aside-title {
    margin-top: 25px;
    margin-bottom: 24px;
    font-size: 30px;
    font-weight: bold;
    color: #1d2023;
    line-height: 42px;
  }

  .nav {
    .topic-title {
      padding-right: 20px;

      .how-to-container {
        position: relative;
        padding: 18px 0;
        padding-left: 40px;
        border-radius: 6px;

        &.active {
          background-color: #F8FAFF;
        }
      }

      span {
        position: absolute;
        left: 18px;
        top: 23px;
        width: 12px;
        height: 12px;
        border-radius: 50%;
        background-color: #0097ff;
      }
    }

    .help {
      position: relative;
      padding: 18px 40px;

      span {
        position: absolute;
        left: 18px;
        top: 23px;
        width: 12px;
        height: 12px;
        border-radius: 50%;
        background-color: #0097ff;
      }

      .title {
        font-size: 18px;
        font-family: Helvetica-Bold, Helvetica;
        font-weight: bold;
        color: #3f454b;
        line-height: 22px;
        cursor: pointer;
      }
    }

    .title {
      font-size: 18px;
      font-family: Helvetica-Bold, Helvetica;
      font-weight: bold;
      color: #3f454b;
      line-height: 22px;
      cursor: pointer;

      &.active {
        color: #006aee;
      }
    }

    .nav-item {
      display: inline-block;
      margin-top: 7px;
      font-size: 16px;
      font-family: Helvetica;
      color: rgba(63, 69, 75, 1);
      line-height: 22px;

      &.active,
      &:hover {
        color: #0097FF;
      }
    }

    .help {
      margin-bottom: 40px;
    }
  }
}

@media screen and (max-width: 929px) {
  nav {
    position: relative;
    margin-top: 30px;
    z-index: 9;

    .nav-title {
      position: relative;
      width: 100%;
      padding: 14px 15px;
      font-size: 26px;
      font-family: Helvetica-Bold, Helvetica;
      font-weight: bold;
      color: rgba(29, 32, 35, 1);
      background-color: #fff;
      line-height: 36px;
      border: 1px solid rgba(204, 204, 204, 1);
      border-radius: 3px;

      &.active {
        border-bottom-right-radius: 0;
        border-bottom-left-radius: 0;
        border-bottom: none;

        span {
          transform: rotateZ(180deg);
        }
      }

      span {
        position: absolute;
        top: 20px;
        right: 20px;
        width: 28px;
        height: 28px;
        background: url('~assets/images/faq/xiala.png') center no-repeat;
        background-size: 20px;
        transition: transform 0.2s;
      }
    }

    .nav {
      position: absolute;
      top: 65px;
      width: 100%;
      max-height: 0;
      overflow: hidden;
      opacity: 0;
      transition: all .2s ease-in-out;
      border-bottom-right-radius: 3px;
      border-bottom-left-radius: 3px;

      &.active {
        max-height: none;
        opacity: 1;
        background-color: #fff;
        border: 1px solid #ccc;
      }

      .topic-title {
        .how-to-container {
          position: relative;
          padding: 9px 0;
          padding-left: 38px;
          border-radius: 4px;

          &.active {
            background-color: #F8FAFF;
          }
        }

        span {
          position: absolute;
          left: 18px;
          top: 14px;
          width: 12px;
          height: 12px;
          border-radius: 50%;
          background-color: #0097ff;
        }
      }

      .help {
        position: relative;
        padding: 18px 40px;

        span {
          position: absolute;
          left: 18px;
          top: 23px;
          width: 12px;
          height: 12px;
          border-radius: 50%;
          background-color: #0097ff;
        }

        .title {
          font-size: 18px;
          font-family: Helvetica-Bold, Helvetica;
          font-weight: bold;
          color: #3f454b;
          line-height: 22px;
          cursor: pointer;
        }
      }

      .title {
        font-size: 18px;
        font-family: Helvetica-Bold, Helvetica;
        font-weight: bold;
        color: #3f454b;
        line-height: 22px;
        cursor: pointer;

        &.active {
          color: #006aee;
        }
      }

      .nav-item {
        display: inline-block;
        margin-top: 7px;
        font-size: 16px;
        font-family: Helvetica;
        color: rgba(63, 69, 75, 1);
        line-height: 22px;

        &.active,
        &:hover {
          color: #0097FF;
        }
      }
    }
  }
}

@media screen and (max-width: 575px) {
  nav {
    .nav-title {
      height: 54px;
      padding: 11px 20px 11px 14px;
      font-size: 22px;
      line-height: 30px;

      span {
        width: 20px;
        height: 20px;
        top: 17px;
        background-size: 14px auto;
      }
    }

    .nav {
      top: 54px;

      .topic-title {
        .how-to-container {
          padding-left: 34px;
        }

        span {
          top: 17px;
          width: 6px;
          height: 6px;
        }
      }

      .help {
        padding-left: 34px;

        span {
          top: 26px;
          width: 6px;
          height: 6px;
        }
      }
    }
  }
}

@media screen and (min-width: 930px) {
  :deep(aside) {
    display: block;
    width: 25.42%;

    .el-scrollbar {
      height: 100%;
      width: 100%;
      padding-right: 16px;
    }

    .el-scrollbar {
      overflow: hidden;
      position: relative
    }

    .el-scrollbar:active>.el-scrollbar__bar,
    .el-scrollbar:focus>.el-scrollbar__bar,
    .el-scrollbar:hover>.el-scrollbar__bar {
      opacity: 1;
      -webkit-transition: opacity 340ms ease-out;
      transition: opacity 340ms ease-out
    }

    .el-scrollbar__wrap {
      overflow-y: scroll;
      height: 100%;
    }

    .el-scrollbar__wrap--hidden-default::-webkit-scrollbar {
      width: 0;
      height: 0
    }

    .el-scrollbar__wrap::-webkit-scrollbar {
      background-color: transparent;
    }

    .el-scrollbar .el-scrollbar__thumb {
      position: relative;
      display: block;
      cursor: pointer;
      border-radius: inherit;
      background-color: #0097ff;
      -webkit-transition: .3s background-color;
      transition: .3s background-color
    }

    .el-scrollbar__thumb:hover {
      background-color: #0097ff;
    }

    .el-scrollbar__bar {
      position: absolute;
      right: 2px;
      bottom: 2px;
      z-index: 1;
      border-radius: 4px;
      -webkit-transition: opacity 120ms ease-out;
      transition: opacity 120ms ease-out
    }

    .el-scrollbar__bar.is-vertical {
      width: 4px;
      top: 2px;
      border-radius: 2px;
      background-color: #f0eeee;
      display: block !important;
    }

    .el-scrollbar__bar.is-vertical>div {
      width: 100%
    }

    .el-scrollbar__bar.is-horizontal {
      height: 6px;
      left: 2px
    }

    .el-scrollbar__bar.is-horizontal>div {
      height: 100%
    }
  }

  nav {
    display: none;
  }
}
</style>