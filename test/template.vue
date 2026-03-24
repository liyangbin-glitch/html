<template>
  <div class="introduction-wrapper">
    <Header :style="{ position: meneShow ? 'fixed' : '' }" :isWindows="platform.isWindows || platform.isAndroid"
      @menuShow="handleMenu" />
    <div class="top-nav container" :style="{ paddingTop: meneShow ? '56px' : '' }">
      <a href="/templates">Templates</a>
      <span class="arrow"></span>
      <span class="template-now">{{ selected_category.children.name }}</span>
    </div>
    <div class="container">
      <nav>
        <div class="nav-title" :class="{ active: navShow }" @click="navShow = !navShow">{{ selected_category.children.name
        }}<span></span></div>
        <div class="nav" :class="{ active: navShow }">
          <ul>
            <template v-for="(item, index) in categories">
              <li v-if="item.children.length" :key="index" class="topic-title">
                <div class="how-to-container">
                  <span></span>
                  <div class="topic-container">
                    <div class="title" @click="currentCategoryId = item.id">{{ item.title }}</div>
                    <ul>
                      <template v-for="(childItem, ind) in item.children" :key="ind">
                        <li>
                          <a :href="'/templates/' + childItem.slug + '-category'" class="nav-item"
                            :class="{ active: slug === childItem.slug }">{{ childItem.title }}</a>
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
    </div>
    <div class="introduction-main container">
      <div class="sticky-box" top="120px">
        <aside>
          <el-scrollbar>
            <div class="aside-title">All Files</div>
            <div class="nav">
              <ul>
                <template v-for="(item, index) in categories">
                  <li v-if="item.children.length" :key="index" class="category-item">
                    <span></span>
                    <div class="category-content">
                      <div class="title">{{ item.title }}</div>
                      <ul>
                        <li v-for="(childItem, ind) in item.children" :key="ind">
                          <a :class="{ active: childItem.slug === slug }"
                            :href="'/templates/' + childItem.slug + '-category'">{{ childItem.title }}</a>
                        </li>
                      </ul>
                    </div>
                  </li>
                </template>
              </ul>
            </div>
          </el-scrollbar>
        </aside>
      </div>
      <div class="introduction-content">
        <h1 class="introduction-title">{{ selected_category.children.title || (`${selected_category.children.name} PDF
                  ${$route.params.pdfCategory === 'schedule-k-1' ? 'Forms' : 'Templates'}`) }}</h1>
        <div class="introduction-detail" :class="{ locale: !selected_category.children.up_content }"
          v-html="selected_category.children.up_content || (pdfIntroduction[slug] && pdfIntroduction[slug][0])">
        </div>
        <div class="sort-container"><span class="sort">Sort List:</span><span class="download"
            :class="{ active: order === 'download_count_desc' }" @click="handleSort('download_count_desc')">Most
            Popular</span><span class="new" :class="{ active: order === 'created_at_desc' }"
            @click="handleSort('created_at_desc')">Newest</span></div>
        <div ref="templates" class="pdf-templates">
          <a v-for="(item, index) in Data" :key="index + item.thumb_url"
            :href="'/templates/' + (item.detail ? (item.slug + (isBot ? '' : ('?category=' + selected_category.children.name))) : item.slug + '/download')"
            class="template-item" target="_blank" @mouseover="coverId = item.id" @mouseleave="coverId = ''"
            @click="handleClick($event, item.id, item.detail, item.pdf_file_url, item.filename)">
            <span v-if="item.isWeek" class="label">New</span>
            <div class="img-container">
              <div class="img-content"><img loading="lazy" class="lazyload"
                  src="data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw=="
                  :data-src="item.thumb_url" :alt="item.name"></div>
            </div>
            <div class="title">
              <div class="title-content">{{ item.name }}</div>
            </div>
            <div v-if="coverId === item.id" class="cover">
              <a class="download" :href="'/templates/' + item.slug + '/download'" target="_blank"
                @click.stop="handleDownload($event, item.pdf_file_url, item.filename)"><span
                  class="download-icon"></span><span>Free Download</span></a>
            </div>
          </a>
        </div>
        <div v-if="page.last_page && page.last_page > 1" class="page-container">
          <div class="page-content">
            <div ref="pagination" class="page-content-wrapper">
              <ul class="pagination">
                <li class="first-page arrow" :class="{ disabled: page.current_page === 1 }">
                  <nuxt-link :to="{ path: $route.path, query: { page: 1 } }"></nuxt-link>
                </li>
                <li class="pre arrow" :class="{ disabled: page.current_page === 1 }">
                  <nuxt-link
                    :to="{ path: $route.path, query: { page: page.current_page === 1 ? 1 : page.current_page - 1 } }"></nuxt-link>
                </li>
                <template v-for="(item, index) in page.last_page" :key="index">
                  <li v-if="ellipsis && index === 0 && (currentPage <= 2 || currentPage >= page.last_page - 1)"
                    class="page" :class="{ active: page.current_page === item }" @click="handlePage(item)">{{
                      item }}</li>
                  <li v-else-if="ellipsis && index === 0 && currentPage > 2 && currentPage < page.last_page - 1"
                    class="page ellipsis">...</li>
                  <li v-else-if="ellipsis && index === 1 && currentPage < 3" class="page"
                    :class="{ active: page.current_page === 2 }" @click="handlePage(2)">2</li>
                  <li v-else-if="ellipsis && index === 1 && currentPage >= 3 && currentPage <= page.last_page - 2"
                    class="page" @click="handlePage(currentPage - 1)">{{ currentPage - 1 }}</li>
                  <li v-else-if="ellipsis && index === 1 && currentPage > page.last_page - 2" :key="index"
                    class="page ellipsis">...</li>
                  <li v-else-if="ellipsis && index === 2 && currentPage < 3" class="page" @click="handlePage(3)">3</li>
                  <li v-else-if="ellipsis && index === 2 && currentPage > page.last_page - 2" class="page"
                    @click="handlePage(page.last_page - 2)">{{ page.last_page - 2 }}</li>
                  <li v-else-if="ellipsis && index === 2 && currentPage >= 3 && currentPage <= page.last_page - 2"
                    class="page active" @click="handlePage(currentPage)">{{ currentPage }}</li>
                  <li v-else-if="ellipsis && index === 3 && currentPage < 3" class="page ellipsis">...</li>
                  <li v-else-if="ellipsis && index === 3 && currentPage >= 3 && currentPage <= page.last_page - 2"
                    class="page" @click="handlePage(currentPage + 1)">{{ currentPage + 1 }}</li>
                  <li v-else-if="ellipsis && index === 3 && currentPage > page.last_page - 2" class="page"
                    :class="{ active: currentPage === page.last_page - 1 }" @click="handlePage(page.last_page - 1)">{{
                      page.last_page - 1 }}</li>
                  <li v-else-if="ellipsis && index === 4 && currentPage > 2 && currentPage < page.last_page - 1"
                    class="page ellipsis">...</li>
                  <li v-else-if="ellipsis && index === 4 && (currentPage < 3 || currentPage > page.last_page - 2)"
                    class="page" :class="{ active: currentPage === page.last_page }" @click="handlePage(page.last_page)">
                    {{ page.last_page }}</li>
                  <li v-else-if="!ellipsis" class="page" :class="{ active: page.current_page === item }"
                    @click="handlePage(item)">{{ item }}</li>
                </template>
                <li class="next arrow" :class="{ disabled: page.current_page === page.last_page }">
                  <nuxt-link
                    :to="{ path: $route.path, query: { page: page.current_page === page.last_page ? page.current_page : page.current_page + 1 } }"></nuxt-link>
                </li>
                <li class="last-page arrow" :class="{ disabled: page.current_page === page.last_page }">
                  <nuxt-link :to="{ path: $route.path, query: { page: page.last_page } }"></nuxt-link>
                </li>
              </ul>
            </div>
          </div>
        </div>
        <div class="introduction-detail introduction-detail-down"
          :class="{ locale: !selected_category.children.down_content }"
          v-html="selected_category.children.down_content || (pdfIntroduction[slug] && pdfIntroduction[slug][1])">
        </div>
        <div class="page-detail-text">
          <p>* The free templates above are provided for reference only, for all legal matters, you should always talk to
            a professional.</p>
          <p>After downloading the free template, if you need to fill in it or modify the content of the template, you may
            need a powerful PDF editor. Using PDF Reader Pro, you can add your own details and use these templates to
            design for your own needs, editing the PDF more conveniently.</p>
          <p>Download the form and fill it out using PDF Reader Pro. Click the button <b>"Free Download"</b> to download
            the app.</p>
        </div>
      </div>
    </div>
    <div class="bottom-banner">
      <div class="content">
        <div class="text container">Download the best PDF Reader Pro to fill out the form</div>
        <a :href="platform.isWindows || platform.isAndroid ? '/windows/download' : '/downloading'"
          class="free-trail-btn btn">Free Download</a>
      </div>
    </div>
    <Footer />
  </div>
</template>

<script lang="ts" setup>
import 'lazysizes'
import { ResizeObserver } from '@juggle/resize-observer'
import { pdfIntroduction } from '~/pdfTemplates/index.js'
import { pdf_templates_category } from '~/seo'
import { ElScrollbar } from 'element-plus'

import $ajax from '~/utils/axios'
import Header from '~/components/common/Header.vue'
import Footer from '~/components/common/Footer.vue'

defineI18nRoute(false)
const route = useRoute()
const router = useRouter()
const platform = usePlatform()
const $config = useRuntimeConfig().public

const isBot = ref(false)
const pdf_templates_selected = ref('')
const Data: any = ref({})
const page = ref<any>(null)
const categories: any = ref({})
const currentPage = ref(1)
const selected_category: any = ref({})
const currentCategoryId = ref('')
const averageNum = ref(0)
const slug = route.params.pdfCategory as string
const refreshMain = ref<any>(null)
try {
  let userAgent = ''
  const req = useRequestHeaders()
  if (req['user-agent']) {
    userAgent = req['user-agent']
  } else if (window.navigator) {
    userAgent = navigator.userAgent
  }
  if (userAgent.includes('AhrefsSiteAudit') || userAgent.includes('AhrefsBot')) {
    isBot.value = true
  }
  const pages = route.query.page || 1
  pdf_templates_selected.value = 'pdf_templates_' + slug.replace(/-/g, '_')

  const reqUrl = $config.domain + '/api/templates/new_list?page_size=12&page=' + pages + '&order=download_count_desc&slug=' + slug
  $ajax.get(reqUrl)
  const { data, refresh } = await useAsyncData(
    () => $ajax.get(reqUrl)
  )
  const res: any = data?.value
  Data.value = res.data
  categories.value = res.categories
  page.value = res.page
  currentPage.value = res.page.current_page
  selected_category.value = res.selected_category
  currentCategoryId.value = res.selected_category.id
  averageNum.value = Math.ceil(res.page.last_page / 2)

  refreshMain.value = refresh

  // $ajax.get(reqUrl).then((res: any) => {
  //   Data.value = res.data
  // })
} catch (err) {
  console.log(err)
  console.log(route.fullPath)
  showError({
    statusCode: 404,
    statusMessage: "Page not found"
  })
}

const coverId = ref('')

const meneShow = ref(false)

const isMobile = ref(false)
const lowMac = ref(false)
const navShow = ref(false)
const order = ref('download_count_desc')
const widths = ref(900)
const ellipsis = ref(false)

const link = [{
  hid: 'canonical',
  rel: 'canonical',
  href: $config.webHost + route.path
}]
if (route.query.page) {
  if (page.value.current_page !== 1) {
    link.push({
      hid: 'pre',
      rel: 'pre',
      href: $config.webHost + route.path + '?page=' + (page.value.current_page - 1)
    })
  }
  if (page.value.current_page !== page.value.last_page) {
    link.push({
      hid: 'next',
      rel: 'next',
      href: $config.webHost + route.path + '?page=' + (page.value.current_page + 1)
    })
  }
}
const seoTitle = selected_category.value.children.seo_title || (pdf_templates_selected.value && pdf_templates_category[pdf_templates_selected.value] && pdf_templates_category[pdf_templates_selected.value].title)
const seoDescription = selected_category.value.children.seo_description || (pdf_templates_selected.value && pdf_templates_category[pdf_templates_selected.value] && pdf_templates_category[pdf_templates_selected.value].description)

const SeoHeader = useSeoHeader(seoTitle, seoDescription)
useHead(SeoHeader)
useHead({ link })

watch(widths, (val: number) => {
  ellipsis.value = Math.floor(val / 45) < (page.value.last_page + 4)
})

watch(() => route.query, () => {
  const pages = route.query.page || 1
  const reqUrl = $config.domain + '/api/templates/new_list?page_size=12&page=' + pages + '&order=download_count_desc&slug=' + slug
  $ajax.get(reqUrl).then((res: any) => {
    Data.value = res.data
    categories.value = res.categories
    page.value = res.page
    currentPage.value = res.page.current_page
    selected_category.value = res.selected_category
    currentCategoryId.value = res.selected_category.id
    averageNum.value = Math.ceil(res.page.last_page / 2)
  })
})
// watchQuery: ['page'],

const pagination = ref()
onMounted(() => {
  document.onclick = function () {
    if (coverId.value === '') { return }
    coverId.value = ''
  }
  isMobile.value = /(iPhone|iPad|iPod|Opera Mini|Android.*Mobile|NetFront|PSP|BlackBerry|Windows Phone)/ig.test(navigator.userAgent)
  if (!isMobile.value && /Safari/ig.test(navigator.userAgent) && !/Chrome/ig.test(navigator.userAgent) && !!window.TouchEvent) {
    isMobile.value = true
  }
  if (!isMobile.value && /Safari/ig.test(navigator.userAgent) && !/Chrome/ig.test(navigator.userAgent) && navigator.userAgent.includes('Version/10')) {
    lowMac.value = true
  }
  currentPage.value = page.value.current_page
  const ro = new ResizeObserver((entries, observer) => {
    entries.forEach((entry, index) => {
      const { inlineSize: width } = entry.borderBoxSize[0]
      widths.value = width
    })
  })
  pagination.value && ro.observe(pagination.value)
})
const handleSort = async (sort: string) => {
  if (order.value === sort) { return }
  order.value = sort
  const data: any = await $ajax.get($config.domain + '/api/templates/new_list?page_size=12&order=' + sort + '&slug=' + route.params.pdfCategory)
  Data.value = []
  nextTick(() => {
    Data.value = data.data // 解决lazysizes的不刷新图片问题
  })
  page.value = data.page
  currentPage.value = data.page.current_page
  averageNum.value = Math.ceil(data.page.last_page / 2)
}
const downloadClick = (blobUrl: string, filename: string) => {
  const a = document.createElement('a')
  if (!a.click) {
    throw new Error('DownloadManager: "a.click()" is not supported.')
  }
  a.href = blobUrl
  a.target = isMobile.value ? '_blank' : '_parent'
  // Use a.download if available. This increases the likelihood that
  // the file is downloaded instead of opened by another PDF plugin.
  if ('download' in a) {
    a.download = filename
  }
  // <a> must be in the document for IE and recent Firefox versions,
  // otherwise .click() is ignored.
  (document.body || document.documentElement).appendChild(a)
  a.click()
  a.remove()
}
const handleDownload = (e: any, url: string, filename: string) => {
  if (isMobile.value || lowMac.value) {
    e.preventDefault()
    downloadClick(url, filename)
  }
}
const handleClick = (e: any, id: string, detail: string, url: string, filename: string) => {
  if (!detail) {
    handleDownload(e, url, filename)
  }
  if ((isMobile.value || lowMac.value) && !coverId.value) {
    e.preventDefault()
  }
  e.stopPropagation()
  const self = this
  setTimeout(function () {
    coverId.value = id
  })
}
const handleMenu = (meneShows: any) => {
  if (!meneShows) {
    setTimeout(function () {
      meneShow.value = meneShows
    }, 200)
  } else {
    meneShow.value = meneShows
  }
}
const templates = ref()
const handlePage = (num: number) => {
  if (num === page.value.current_page) { return }
  const reqUrl = $config.domain + '/api/templates/new_list?page_size=12&page=' + num + '&order=' + order.value + '&slug=' + route.params.pdfCategory
  $ajax.get(reqUrl)
    .then(function (res: any) {
      currentPage.value = res.page.current_page
      page.value = res.page
      Data.value = []
      nextTick(() => {
        Data.value = res.data // 解决lazysizes的不刷新图片问题
      })
      averageNum.value = Math.ceil(res.page.last_page / 2)
      const ele = templates.value
      const offsetTop = ele.offsetTop - 120
      window.pageYOffset = document.documentElement.scrollTop = document.body.scrollTop = offsetTop
      router.push({
        query: {
          page: num
        }
      })
    })
}
const handlePagePre = () => {
  if (currentPage.value === 1) { return }
  const num = currentPage.value - 1
  handlePage(num)
}
const handlePageNext = () => {
  if (currentPage.value === page.value.last_page) { return }
  const num = currentPage.value + 1
  handlePage(num)
}
</script>

<style lang="scss" scoped>
.introduction-wrapper {
  .sticky-box {
    z-index: 1;
  }

  .top-nav {
    font-family: Arial, Helvetica, sans-serif;
    margin-top: 20px;
    margin-bottom: 60px;

    a,
    span {
      display: inline-block;
      font-size: 16px;
      color: #404653;
      line-height: 24px;
      vertical-align: middle;
    }

    a {
      color: #888C94;
    }

    a:hover {
      text-decoration: underline;
    }

    .arrow {
      width: 15px;
      height: 22px;
      margin: 0 15px;
      background: url('/images/icons/ic_view_more_dark.png') center no-repeat;
      background-size: 15px auto;
    }
  }

  .templates-tab-container {
    margin-bottom: 26px;
    background-color: #fff;

    .templates-tab-content {
      display: flex;
      width: 100%;
      max-width: none;
      min-width: initial;
      min-width: auto;
      padding-top: 6px;
      padding-bottom: 6px;
      padding-left: calc((100% - 700px) / 2);
      overflow-x: scroll;

      &::-webkit-scrollbar {
        display: none;
        width: 0px;
        height: 0px;
      }

      &::-o-scrollbar {
        display: none;
        width: 0px;
        height: 0px;
      }

      scrollbar-width: none;
      -ms-overflow-style: none;
      -ms-scroll-chaining: chained;
      -ms-overflow-style: none;
      -ms-content-zooming: zoom;
      -ms-scroll-rails: none;
      -ms-content-zoom-limit-min: 100%;
      -ms-content-zoom-limit-max: 500%;
      -ms-scroll-snap-type: proximity;
      -ms-scroll-snap-points-x: snapList(100%, 200%, 300%, 400%, 500%);
      -ms-overflow-style: none;

      .tab-item {
        display: inline-flex;
        justify-content: center;
        align-items: center;
        height: 26px;
        padding: 4px 15px;
        background-color: #969b9f;
        font-weight: bold;
        font-size: 14px;
        line-height: 18px;
        color: #fff;
        border-radius: 13px;
        cursor: default;
        white-space: nowrap;

        &.active {
          background-color: #0097ff;
        }

        &+.tab-item {
          margin-left: 18px;
        }
      }
    }
  }

  .introduction-main {
    .sticky-box {
      width: 17.2414%;
      flex-grow: 1;
      max-height: calc(100vh - 200px);
      position: sticky;
      top: 120px;
    }

    aside {
      height: 100%;

      .nav {
        .category-item {
          display: flex;
          align-items: flex-start;
          margin-bottom: 20px;
          padding-right: 20px;

          span {
            flex-shrink: 0;
            display: inline-block;
            width: 12px;
            height: 12px;
            margin-top: 5px;
            margin-right: 10px;
            background-color: #0097FF;
            border-radius: 50%;
          }

          .category-content {
            flex-grow: 1;
            cursor: pointer;

            li {
              cursor: default;

              +li {
                margin-top: 6px;
              }
            }

            .title {
              font-size: 18px;
              font-weight: bold;
              color: #3F454B;
              line-height: 22px;
            }

            ul {
              margin-top: 10px;

              a {
                font-size: 16px;
                color: #3F454B;
                line-height: 22px;

                &.active,
                &:hover {
                  color: #0097FF;
                }
              }
            }
          }
        }
      }
    }

    .aside-title {
      margin-bottom: 40px;
      font-size: 36px;
      font-weight: bold;
      color: #1D2023;
      line-height: 44px;
    }

    .introduction-content {
      .introduction-title {
        margin-bottom: 40px;
        font-size: 36px;
        font-weight: bold;
        color: #1D2023;
        line-height: 44px;
      }

      .introduction-content {
        position: relative;

        button {
          position: absolute;
          right: 0;
        }
      }

      :deep(.introduction-detail) {
        ul {
          padding-left: 20px;

          li {
            list-style-type: inherit;
          }
        }

        div,
        p,
        li {
          color: #3F454B;
        }
      }

      :deep(.locale) {
        h2 {
          font-size: 20px;
          margin-bottom: 20px;
          margin-top: 20px;
          text-align: center;
        }

        h3 {
          font-size: 18px;
          margin-bottom: 10px;
          line-height: 32px;
        }

        ul.padding-dot li {
          list-style-type: initial;

          &+li {
            margin-top: 10px;
          }
        }

        ul.mg-bottom-middle {
          margin-bottom: 15px;
        }

        ul.mg-bottom {
          margin-bottom: 30px;
        }

        div,
        p,
        li {
          font-size: 16px;
          color: #3F454B;
          line-height: 28px;
        }

        p {
          margin-bottom: 30px;
        }

        p.mg-bottom-middle {
          margin-bottom: 15px;
        }
      }

      .introduction-detail-down {
        margin-top: 30px;
      }

      .sort-container {
        display: flex;
        margin-top: 30px;
        margin-bottom: 20px;

        .sort {
          font-size: 16px;
          color: #3F454B;
          line-height: 28px;
          white-space: nowrap;
        }

        .download {
          margin-left: 12px;
          margin-right: 20px;
        }

        .download,
        .new {
          display: inline-block;
          padding: 3px 16px;
          background-color: #DCDCDC;
          border-radius: 13px;
          font-size: 14px;
          color: #3F454B;
          line-height: 22px;
          cursor: pointer;
          white-space: nowrap;

          &.active {
            background-color: #0097FF;
            color: #FFFFFF;
          }
        }
      }

      .pdf-templates {
        .template-item {
          position: relative;
          display: inline-block;
          margin-bottom: 24px;
          box-shadow: 0px 2px 11px 0px rgba(0, 0, 0, 0.08);
          border-radius: 6px;
          vertical-align: top;

          .label {
            position: absolute;
            top: 16px;
            right: 0;
            padding: 2px 4px 2px 6px;
            background-color: #00BE6E;
            border-radius: 6px 0px 0px 6px;
            font-size: 15px;
            font-family: Roboto;
            font-weight: 500;
            color: #fff;
            line-height: 18px;
          }

          .img-container {
            padding: 8px 17px;
            background-color: #f8faff;

            .img-content {
              width: 100%;
              height: 100%;
              overflow: hidden;
            }

            img {
              width: 100%;
              border-radius: 4px;
            }
          }

          .title {
            display: flex;
            align-items: center;
            justify-content: center;
            height: 72px;
            padding: 10px 16px;
            font-size: 20px;
            font-weight: bold;
            color: #3F454B;
            line-height: 26px;
            text-align: center;

            .title-content {
              display: -webkit-box;
              width: 100%;
              overflow: hidden;
              text-align: center;
              -webkit-box-orient: vertical;
              -webkit-line-clamp: 2;
            }
          }

          .cover {
            position: absolute;
            top: 0;
            left: 0;
            width: 100%;
            background: rgba(0, 0, 0, 0.29);
            border-radius: 8px 8px 0px 0px;

            .download {
              position: absolute;
              bottom: 30px;
              left: 50%;
              display: flex;
              justify-content: center;
              align-items: center;
              width: 155px;
              height: 40px;
              transform: translateX(-50%);
              line-height: 40px;
              text-align: center;
              border-radius: 25px;
              background: linear-gradient(128deg, rgba(0, 151, 255, 1) 0%, rgba(0, 112, 255, 1) 100%);

              span {
                display: inline-block;
                font-size: 14px;
                font-weight: bold;
                color: #fff;
                line-height: 22px;
                vertical-align: middle;
              }

              .download-icon {
                width: 22px;
                height: 20px;
                margin-right: 5px;
                background: url('~assets/images/pdf-templates/ic_view_download.png') center no-repeat;
                background-size: 100%;
              }

              &:hover {
                background: #007aff;
              }
            }
          }
        }
      }
    }
  }

  .page-detail-text {
    margin-top: 30px;

    p {
      margin-bottom: 30px;
      font-size: 16px;
      color: #3F454B;
      line-height: 32px;

      &:last-child {
        margin-bottom: 0;
      }

      a {
        color: #0097ff;

        &:hover {
          text-decoration: underline;
          color: #007aff;
        }
      }
    }
  }

  .page-container {
    margin-top: 30px;
    margin-bottom: 50px;

    .page-content {
      .page-content-wrapper {
        width: 100%;
        text-align: center;
      }

      .pagination {
        display: inline-block;
        font-size: 0;

        li {
          display: inline-block;
          width: 40px;
          height: 35px;
          line-height: 35px;
          text-align: center;
          cursor: pointer;
          font-size: 16px;
          color: #3F454B;
          background-color: rgb(241, 243, 244);
          border-radius: 4px;
          vertical-align: middle;

          &.ellipsis {
            pointer-events: none;
          }

          &:active {
            color: #fff;
            background-color: #0097ff;
          }

          &+li {
            margin-left: 5px;
          }

          a {
            display: inline-block;
            width: 100%;
            height: 100%;
          }
        }

        .arrow {
          background: #f1f3f4 center no-repeat;
          background-size: 20px auto;
        }

        .pre {
          background-image: url('~assets/images/pdf-templates/ic_template_pre_dark.png');

          &:active {
            background-image: url('~assets/images/pdf-templates/ic_template_pre_hover.png');
          }

          &.disabled {
            background-image: url('~assets/images/pdf-templates/ic_template_pre_dark.png');
          }
        }

        .next {
          background-image: url('~assets/images/pdf-templates/ic_template_next_dark.png');

          &:active {
            background-image: url('~assets/images/pdf-templates/ic_template_next_hover.png');
          }

          &.disabled {
            background-image: url('~assets/images/pdf-templates/ic_template_next_dark.png');
          }
        }

        .first-page,
        .last-page {
          background-image: url('~assets/images/pdf-templates/ic_page_gray.png');

          &:active {
            background-image: url('~assets/images/pdf-templates/ic_page_white.png');
          }

          &.disabled {
            background-color: #f1f3f4;
            background-image: url('~assets/images/pdf-templates/ic_page_gray.png');
          }
        }

        .last-page {
          transform: rotate(180deg);
        }

        li.disabled {
          opacity: 0.6;
          cursor: not-allowed;
          color: #d9d9d9;
          background-color: #f1f3f4;

          a {
            cursor: not-allowed;
          }
        }

        li.page.active {
          background-color: #0097ff;
          color: #fff;
        }
      }
    }
  }

  .bottom-banner {
    margin-top: 80px;

    .content {
      padding-top: 60px;
      padding-bottom: 48px;
      background-color: #f8faff;
      text-align: center;

      .text {
        font-size: 22px;
        font-weight: bold;
        color: rgba(29, 32, 35, 1);
        line-height: 26px;
      }

      a {
        display: inline-block;
        width: 100%;
        max-width: 186px;
        height: 50px;
        margin-top: 20px;
        background: linear-gradient(128deg, rgba(0, 151, 255, 1) 0%, rgba(0, 112, 255, 1) 100%);
        border-radius: 25px;
        font-size: 16px;
        line-height: 50px;
        font-weight: bold;
        color: #fff;
        text-align: center;

        &:hover {
          background: #007aff;
        }

        &:active {
          background: #007aff;
        }
      }
    }
  }
}

@media screen and (max-width: 929px) {

  .introduction-wrapper {
    .top-nav {
      margin-bottom: 20px;
    }

    .introduction-main {
      .sticky-box {
        display: none;
      }

      .introduction-content {
        .introduction-title {
          margin-bottom: 20px;
        }

        .pdf-templates {
          .template-item {
            width: 47.561%;
            margin-bottom: 4.878%;

            &:nth-child(2n) {
              margin-left: 4.878%;
            }
          }
        }
      }
    }

    .templates-tab-container {
      .templates-tab-content {
        padding-left: calc((100% - 700px) / 2);
      }
    }
  }

  nav {
    position: relative;
    z-index: 9;
    margin-bottom: 20px;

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
        background: url('~assets/images/icons/xiala.png') center no-repeat;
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

      .help {
        margin-bottom: 42px;
      }
    }
  }
}

@media screen and (max-width: 767px) {
  .introduction-wrapper {
    .introduction-main {
      .introduction-content {
        .pdf-templates {
          .template-item {

            .img-container,
            .cover {
              height: 292px;
            }

            .img-container {
              padding: 5px 10px;
            }

            .title {
              height: 40px;
              font-size: 12px;
              line-height: 14px;
            }

            .cover .download {
              bottom: 14px;
              width: 130px;
              height: 38px;

              span {
                font-size: 12px;
              }
            }
          }
        }
      }
    }

    .templates-tab-container {
      .templates-tab-content {
        padding-left: calc((100% - 520px) / 2);
      }
    }
  }
}

@media screen and (max-width: 575px) {
  .introduction-wrapper {
    .top-nav {
      margin-top: 20px;
      margin-bottom: 10px;
    }

    .introduction-main {
      .introduction-content {
        .introduction-title {
          margin-bottom: 12px;
          font-size: 26px;
          line-height: 44px;
        }

        .pdf-templates .template-item {

          .img-container,
          .cover {
            height: 188px;
          }

          .label {
            top: 6px;
            font-size: 12px;
            line-height: 14px;
          }
        }
      }
    }

    .templates-tab-container {
      .templates-tab-content {
        padding-left: 20px;

        .tab-item {
          padding-top: 5px;
          padding-bottom: 3px;
        }
      }
    }

    .page-container .page-content .pagination li {
      width: 30px;
      height: 30px;
      line-height: 30px;

      &.page {
        width: 30px;
        height: 30px;
        line-height: 30px;
      }
    }
  }

  nav {
    .nav-title {
      height: 54px;
      padding: 12px;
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

@media (min-width: 360px) and (max-width: 420px) {
  .introduction-wrapper :deep(.container) {
    width: 100%;
    padding: 0 16px;
  }

  .templates-wrapper .templates-tab-container .templates-tab-content {
    width: 100%;
    padding-left: 16px;
    padding-right: 16px;
  }

  .templates-wrapper .templates-main-container .templates-item {

    .templates-item-title .container,
    .template-item-container {
      width: 100%;
      padding-left: 16px;
      padding-right: 16px;
    }
  }
}

@media screen and (max-width: 420px) {
  .introduction-wrapper {
    .templates-tab-container {
      .templates-tab-content {
        padding-left: calc((100% - 320px) / 2);
      }
    }
  }
}

@media screen and (max-width: 320px) {
  .introduction-wrapper .introduction-main .introduction-content .sort-container {
    .sort {
      font-size: 14px;
    }

    .download,
    .new {
      font-size: 12px;
    }
  }
}

@media screen and (min-width: 576px) {
  .introduction-wrapper .page-container .page-content .pagination {
    li:hover {
      color: #fff;
      background-color: #0097ff;
    }

    li {
      &.pre:hover {
        background-image: url('~assets/images/pdf-templates/ic_template_pre_hover.png');
      }

      &.next:hover {
        background-image: url('~assets/images/pdf-templates/ic_template_next_hover.png');
      }

      &.first-page,
      &.last-page {
        &:hover {
          background-image: url('~assets/images/pdf-templates/ic_page_white.png');
        }

        &.disabled {
          background-image: url('~assets/images/pdf-templates/ic_page_gray.png');
        }
      }

      &.disabled {
        background-color: #f1f3f4;

        &.pre {
          background-image: url('~assets/images/pdf-templates/ic_template_pre_dark.png');
        }

        &.next {
          background-image: url('~assets/images/pdf-templates/ic_template_next_dark.png');
        }
      }
    }
  }
}

@media screen and (min-width: 768px) {
  .introduction-wrapper {
    .introduction-main {
      .introduction-content {
        .pdf-templates {
          .template-item {

            .img-container,
            .cover {
              height: 370px;
            }
          }
        }
      }
    }
  }
}

@media screen and (min-width: 930px) {
  .container {
    padding-left: 30px;
  }

  nav {
    display: none;
  }

  .introduction-wrapper {
    padding-top: 80px;

    .templates-tab-container {
      display: none;
    }

    .introduction-main {
      display: flex;
      justify-content: space-between;

      aside {
        max-height: calc(100vh - 200px);

        .el-scrollbar {
          height: 100%;
        }
      }

      .introduction-content {
        width: 77.931%;
        flex: none;
        margin-left: 5.1724%;

        .pdf-templates {
          .template-item {
            width: 30.905%;

            &:nth-child(2n) {
              margin-left: 0px;
            }

            &:nth-child(3n - 1) {
              margin-left: 2.649%;
              margin-right: 2.649%;
            }

            .img-container,
            .cover {
              height: 276px;
            }
          }
        }
      }
    }
  }
}

@media screen and (min-width: 1280px) {
  .introduction-wrapper {
    .introduction-main {
      .introduction-content {
        .pdf-templates {
          .template-item {

            .img-container,
            .cover {
              height: 336px;
            }
          }
        }
      }
    }
  }
}

:deep(.el-scrollbar) {
  height: 100%;
  width: 100%;
  padding-right: 16px;
  overflow: hidden;
  position: relative;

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

  .el-scrollbar__thumb {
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
</style>
