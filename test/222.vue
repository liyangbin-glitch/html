<template>
  <Header />
  <div class="banner lg:mt-80px <lg:mt-66px">
    <div class="lg:py-100px <lg:(pt-64px pb-54px)">
      <div class="container">
        <h1 class="text-white text-center font-600 lg:(text-44px leading-56px) <lg:(text-28px leading-36px)">
          {{ $t('ads_conversion.title[0]') }}
          <span>{{ $t('ads_conversion.title[1]') }}</span>
          {{ $t('ads_conversion.title[2]') }}
        </h1>
        <div
          class="flex justify-center text-white text-sm lg:(mt-24px mb-64px flex-wrap) <lg:(mt-16px mb-24px flex-wrap)">
          <div class="rounded-4px flex items-center lg:mr-12px">
            <span class="dot inline-block min-w-9px h-9px rounded-1/2 mr-8px"></span> {{ $t('ads_conversion.desc[0]') }}
          </div>
          <div class="rounded-4px flex items-center lg:mr-12px">
            <span class="dot inline-block min-w-9px h-9px rounded-1/2 mr-8px"></span> {{ $t('ads_conversion.desc[1]') }}
          </div>
          <div class="rounded-4px flex items-center">
            <span class="dot inline-block min-w-9px h-9px rounded-1/2 mr-8px"></span> {{ $t('ads_conversion.desc[2]') }}
          </div>
        </div>
        <div @click="openDialog"
          class="rounded-8px bg-white py-12px px-24px text-20px leading-32px font-500 text-[#0C131F] w-fit mx-auto cursor-pointer hover:bg-[#FCD980]">
          {{ $t('ads_conversion.btn') }}
        </div>
      </div>
    </div>
  </div>

  <div class="bg-[#EEF0FD] poppins xl:py-20px">
    <div class="text-sm font-600 text-[#232748] mb-12px text-center <lg:hidden">{{ $t('index.platformTitle') }}</div>
    <div class="container lg:(!px-0) flex justify-between items-center">
      <div
        class="text-[#232748] 2xl:p-10px text-sm lg:(flex items-center font-600 p-8px hover:bg-[#CDDBFF] rounded-4px) <lg:py-9px">
        <CPlus class="mr-6px" /><span class="<lg:hidden">C++</span>
      </div>
      <div
        class="text-[#232748] 2xl:p-10px text-sm lg:(flex items-center font-600 p-8px hover:bg-[#CDDBFF] rounded-4px) <lg:py-9px">
        <Net class="mr-6px" /><span class="<lg:hidden">.Net</span>
      </div>
      <div
        class="text-[#232748] 2xl:p-10px text-sm lg:(flex items-center font-600 p-8px hover:bg-[#CDDBFF] rounded-4px) <lg:py-9px">
        <Java class="mr-6px" /><span class="<lg:hidden">Java</span>
      </div>
      <div
        class="text-[#232748] 2xl:p-10px text-sm lg:(flex items-center font-600 p-8px hover:bg-[#CDDBFF] rounded-4px) <lg:py-9px">
        <Php class="mr-6px" /><span class="<lg:hidden">PHP</span>
      </div>
      <div
        class="text-[#232748] 2xl:p-10px text-sm lg:(flex items-center font-600 p-8px hover:bg-[#CDDBFF] rounded-4px) <lg:py-9px">
        <Python class="mr-6px" /><span class="<lg:hidden">Python</span>
      </div>
      <div
        class="text-[#232748] 2xl:p-10px text-sm lg:(flex items-center font-600 p-8px hover:bg-[#CDDBFF] rounded-4px) <lg:py-9px">
        <Api class="mr-6px w-24px h-24px" /><span class="<lg:hidden">ComPDF API</span>
      </div>
      <div
        class="text-[#232748] 2xl:p-10px text-sm lg:(flex items-center font-600 p-8px hover:bg-[#CDDBFF] rounded-4px) <lg:py-9px">
        <Hosted class="mr-6px" /><span class="<lg:hidden whitespace-nowrap">Self-hosted</span>
      </div>
    </div>
  </div>

  <div class="container bg-white lg:py-64px <lg:py-24px">
    <video loading="lazy" src="/video/conversion_ads.mp4" class="rounded-8px <lg:w-full" muted autoplay
      webkit-playsinline playsinline loop controls></video>
  </div>

  <div class="bg-[#F6F6FB]">
    <div class="container pt-64px pb-120px <lg:(py-48px)">
      <h2 ref="targetElement"
        class="text-[#0C131F] font-600 text-center lg:(text-38px leading-48px) <lg:(text-20px leading-32px)">
        {{ t('ads_conversion.videoTitle') }}
      </h2>
      <div @click="openDialog"
        class="bg-[#396FFA] text-white flex items-center rounded-12px py-10px px-24px font-500 text-18px leading-28px w-fit mx-auto cursor-pointer lg:(mt-48px mb-120px) <lg:(mt-48px) hover:bg-[#244FF0]">
        {{ $t('ads_conversion.btn') }}
        <ArrowRightCurrent class="ml-8px" />
      </div>
      <div class="cards flex justify-center lg:(gap-40px) <lg:(flex-col items-center)">
        <div class="card flex-1 relative max-w-341px <lg:(max-w-320px w-full mt-88px)">
          <img src="/images/ads/other.png" alt="card"
            class="absolute w-171px top-[-66px] right-[-20px] @xl:(w-120px top-[-56px]) <lg:(w-130px top-[-46px] right-[0px])">
          <div class="px-24px">
            <div
              class="pl-8px pr-80px py-24px border-b border-[#B0C5FD] text-20px leading-32px font-600 text-[#2E59CA] @xl:pr-40px">
              {{ $t('ads_conversion.card.others') }}
            </div>
          </div>
          <div class="px-32px py-40px">
            <div class="text-sm text-[#404653] font-500">PDF to Word</div>
            <div class="text-sm text-[#404653] font-500 mt-24px">PDF to Excel</div>
            <div class="text-sm text-[#404653] font-500 mt-24px">PDF to Slide</div>
            <div class="text-sm text-[#404653] font-500 mt-24px">PDF to HTML</div>
            <div class="text-sm text-[#404653] font-500 mt-24px">PDF to RTF</div>
            <div class="text-sm text-[#404653] font-500 mt-24px">PDF to Image</div>
            <div class="text-sm text-[#404653] font-500 mt-24px">PDF to CSV</div>
            <div class="text-sm text-[#404653] font-500 mt-24px">PDF to TXT</div>
            <div class="text-sm text-[#404653] font-500 mt-24px">PDF to JSON</div>
            <div class="text-sm text-[#404653] font-500 mt-24px">PDF to Markdown</div>
          </div>
        </div>
        <div class="card flex-1 relative max-w-341px <lg:(max-w-320px w-full mt-89px)">
          <img src="/images/ads/pdf.png" alt="card"
            class="absolute w-171px top-[-66px] right-[-20px] @xl:(w-120px top-[-56px]) <lg:(w-130px top-[-46px] right-[0px])">
          <div class="px-24px">
            <div
              class="pl-8px pr-80px py-24px border-b border-[#FEE0D0] text-20px leading-32px font-600 text-[#973D0C] @xl:pr-40px">
              {{ $t('ads_conversion.card.pdf') }}
            </div>
          </div>
          <div class="px-32px py-40px">
            <div class="text-sm text-[#404653] font-500">Word to PDF</div>
            <div class="text-sm text-[#404653] font-500 mt-24px">Excel to PDF</div>
            <div class="text-sm text-[#404653] font-500 mt-24px">Slide to PDF</div>
            <div class="text-sm text-[#404653] font-500 mt-24px">TXT to PDF</div>
            <div class="text-sm text-[#404653] font-500 mt-24px">HTML to PDF</div>
            <div class="text-sm text-[#404653] font-500 mt-24px">RTF to PDF</div>
            <div class="text-sm text-[#404653] font-500 mt-24px">PNG to PDF</div>
            <div class="text-sm text-[#404653] font-500 mt-24px">CSV to PDF</div>
          </div>
        </div>
        <div class="card flex-1 relative max-w-341px <lg:(max-w-320px w-full mt-81px)">
          <img src="/images/ads/images.png" alt="card"
            class="absolute w-171px top-[-66px] right-[-20px] @xl:(w-120px top-[-56px]) <lg:(w-130px top-[-46px] right-[0px])">
          <div class="px-24px">
            <div
              class="pl-8px pr-80px py-24px border-b border-[#DED5FF] text-20px leading-32px font-600 text-[#351B99] @xl:pr-40px">
              {{ $t('ads_conversion.card.images') }}
            </div>
          </div>
          <div class="px-32px py-40px">
            <div class="text-sm text-[#404653] font-500">Image to Word</div>
            <div class="text-sm text-[#404653] font-500 mt-24px">Image to Excel</div>
            <div class="text-sm text-[#404653] font-500 mt-24px">Image to Slide</div>
            <div class="text-sm text-[#404653] font-500 mt-24px">Image to JSON</div>
            <div class="text-sm text-[#404653] font-500 mt-24px">Image to TXT</div>
            <div class="text-sm text-[#404653] font-500 mt-24px">Image to HTML</div>
            <div class="text-sm text-[#404653] font-500 mt-24px">Image to RTF</div>
            <div class="text-sm text-[#404653] font-500 mt-24px">Image to CSV</div>
            <div class="text-sm text-[#404653] font-500 mt-24px">Image to PDF</div>
          </div>
        </div>
      </div>
    </div>
  </div>

  <div class="container py-64px">
    <h2
      class="text-[#0C131F] font-600 text-center lg:(text-36px leading-48px mb-64px) <lg:(text-20px leading-32px mb-24px)">
      {{ t('ads_conversion.diff.title') }}
    </h2>
    <!-- pc card -->
    <div class="flex <lg:hidden">
      <div class="flex-1 bg-[#F6F6FB] rounded-12px border border-white px-16px pt-16px pb-21px">
        <div
          class="bg-[#D7E2FE] mb-40px w-fit text-[#396FFA] text-14px leading-20px font-600 rounded-20px py-4px px-12px">
          {{ $t('ads_conversion.diff.original') }}
        </div>
        <picture>
          <source type="image/png" media="(min-width: 576px)" srcset="/images/ads/original@2x.png">
          <source type="image/png" media="(max-width: 575px)" srcset="/images/ads/original@2x.png">
          <img class="mx-auto h-297px" loading="lazy" width="210" height="297" src="/images/ads/original@2x.png"
            alt="Original">
        </picture>
      </div>
      <div class="flex-1 bg-[#F6F6FB] rounded-12px border border-white px-16px pt-16px pb-21px lg:ml-16px">
        <div
          class="bg-[#C6F5E4] mb-40px w-fit text-[#007C50] text-14px leading-20px font-600 rounded-20px py-4px px-12px">
          {{ $t('ads_conversion.diff.conversion') }}
        </div>
        <picture>
          <source type="image/png" media="(min-width: 576px)" srcset="/images/ads/result@2x.png">
          <source type="image/png" media="(max-width: 575px)" srcset="/images/ads/result@2x.png">
          <img class="mx-auto h-297px" loading="lazy" width="210" height="297" src="/images/ads/result@2x.png"
            alt="Result">
        </picture>
      </div>
      <div class="flex-1 bg-[#F6F6FB] rounded-12px border border-white px-16px pt-16px pb-21px lg:ml-16px">
        <div
          class="bg-[#D7E2FE] mb-40px w-fit text-[#396FFA] text-14px leading-20px font-600 rounded-20px py-4px px-12px">
          {{ $t('ads_conversion.diff.competitor') }}
        </div>
        <picture>
          <source type="image/png" media="(min-width: 576px)" srcset="/images/ads/competitor@2x.png">
          <source type="image/png" media="(max-width: 575px)" srcset="/images/ads/competitor@2x.png">
          <img class="mx-auto h-297px" loading="lazy" width="210" height="297" src="/images/ads/competitor@2x.png"
            alt="Competitor">
        </picture>
      </div>
    </div>
    <!-- mobile swiper -->
    <Swiper class="swiper-container lg:hidden relative overflow-hidden w-full h-auto" :modules="modules"
      slidesPerView='auto' :centeredSlides="true" :navigation="navigation" :initialSlide="0" :autoplay="autoplay">
      <SwiperSlide class="rounded-12px flex flex-col justify-between flex items-start relative w-full h-full z-1">
        <div class="w-full bg-[#F6F6FB] rounded-12px border border-white px-16px pt-16px pb-21px">
          <div
            class="bg-[#D7E2FE] mb-40px w-fit text-[#396FFA] text-14px leading-20px font-600 rounded-20px py-4px px-12px">
            {{ $t('ads_conversion.diff.original') }}
          </div>
          <picture>
            <source type="image/png" media="(min-width: 576px)" srcset="/images/ads/original@2x.png">
            <source type="image/png" media="(max-width: 575px)" srcset="/images/ads/original@2x.png">
            <img class="mx-auto h-297px" loading="lazy" width="210" height="297" src="/images/ads/original@2x.png"
              alt="Original">
          </picture>
        </div>
      </SwiperSlide>
      <SwiperSlide class="rounded-12px flex flex-col justify-between flex items-start relative w-full h-full z-1">
        <div class="w-full bg-[#F6F6FB] rounded-12px border border-white px-16px pt-16px pb-21px lg:ml-16px">
          <div
            class="bg-[#C6F5E4] mb-40px w-fit text-[#007C50] text-14px leading-20px font-600 rounded-20px py-4px px-12px">
            {{ $t('ads_conversion.diff.conversion') }}
          </div>
          <picture>
            <source type="image/png" media="(min-width: 576px)" srcset="/images/ads/result@2x.png">
            <source type="image/png" media="(max-width: 575px)" srcset="/images/ads/result@2x.png">
            <img class="mx-auto h-297px" loading="lazy" width="210" height="297" src="/images/ads/result@2x.png"
              alt="Result">
          </picture>
        </div>
      </SwiperSlide>
      <SwiperSlide class="rounded-12px flex flex-col justify-between flex items-start relative w-full h-full z-1">
        <div class="w-full bg-[#F6F6FB] rounded-12px border border-white px-16px pt-16px pb-21px lg:ml-16px">
          <div
            class="bg-[#D7E2FE] mb-40px w-fit text-[#396FFA] text-14px leading-20px font-600 rounded-20px py-4px px-12px">
            {{ $t('ads_conversion.diff.competitor') }}
          </div>
          <picture>
            <source type="image/png" media="(min-width: 576px)" srcset="/images/ads/competitor@2x.png">
            <source type="image/png" media="(max-width: 575px)" srcset="/images/ads/competitor@2x.png">
            <img class="mx-auto h-297px" loading="lazy" width="210" height="297" src="/images/ads/competitor@2x.png"
              alt="Competitor">
          </picture>
        </div>
      </SwiperSlide>
    </Swiper>
    <div @click="openDialog"
      class="difference mt-64px cursor-pointer lg:(max-w-1028px mx-auto) text-white rounded-12px py-32px pl-50px flex items-center text-24px leading-42px font-600">
      <Sparkles class="mr-10px" />
      {{ $t('ads_conversion.diff.banner') }}
    </div>
  </div>

  <!-- industry -->
  <div class="lg:py-64px <lg:py-40px" @mouseenter="stop" @mouseleave="start">
    <h2 class="font-600 text-[#232748] text-center lg:(text-32px leading-48px) <lg:(text-20px leading-28px)">
      {{ $t('ads_conversion.industry.title') }}
    </h2>
    <div
      class="container text-20px leading-28px !p-8px border-1 border-[#232748] flex lg:(my-40px !max-w-1240px) mx-auto rounded-8px <xl:(overflow-auto w-[calc(100%-40px)] mx-20px my-24px)">
      <div @click="tags = 1"
        class="tag cursor-pointer w-full rounded-4px text-center text-[#232748] whitespace-nowrap px-12px lg:(py-12px text-20px leading-28px) <lg:(text-sm py-8px) mr-12px"
        :class="tags === 1 && 'bg-[#0C131F] font-600 !text-white'">{{ $t('ads_conversion.industry.financeTitle') }}
      </div>
      <div @click="tags = 2"
        class="tag cursor-pointer w-full rounded-4px text-center text-[#232748] whitespace-nowrap px-12px lg:(py-12px text-20px leading-28px) <lg:(text-sm py-8px) mr-12px"
        :class="tags === 2 && 'bg-[#0C131F] font-600 !text-white'">{{ $t('ads_conversion.industry.educationTitle') }}
      </div>
      <div @click="tags = 3"
        class="tag cursor-pointer w-full rounded-4px text-center text-[#232748] whitespace-nowrap px-12px lg:(py-12px text-20px leading-28px) <lg:(text-sm py-8px) mr-12px"
        :class="tags === 3 && 'bg-[#0C131F] font-600 !text-white'">{{ $t('ads_conversion.industry.bankingTitle') }}
      </div>
      <div @click="tags = 4"
        class="tag cursor-pointer w-full rounded-4px text-center text-[#232748] whitespace-nowrap px-12px lg:(py-12px text-20px leading-28px) <lg:(text-sm py-8px) mr-12px"
        :class="tags === 4 && 'bg-[#0C131F] font-600 !text-white'">{{ $t('ads_conversion.industry.resourcesTitle') }}
      </div>
      <div @click="tags = 5"
        class="tag cursor-pointer w-full rounded-4px text-center text-[#232748] whitespace-nowrap px-12px lg:(py-12px text-20px leading-28px) <lg:(text-sm py-8px)"
        :class="tags === 5 && 'bg-[#0C131F] font-600 !text-white'">{{ $t('ads_conversion.industry.printingTitle') }}
      </div>
    </div>
    <div v-for="(item, key, index) in customer" v-show="item.num === tags" :key="index"
      class="container flex lg:(justify-between mx-auto) <lg:flex-col-reverse">
      <div class="lg:(w-[48%] mr-30px) <lg:(w-[calc(100%-40px)] mt-24px mx-20px)">
        <picture class="<lg:w-full">
          <source type="image/png" media="(min-width: 576px)" :srcset="item.src">
          <source type="image/png" media="(max-width: 575px)" :srcset="item.mobileSrc">
          <img loading="lazy" :src="item.src" :alt="item.title" class="lg:min-h-360px">
        </picture>
      </div>
      <div class="lg:(w-[52%] flex flex-col justify-center) <lg:(w-full px-20px)">
        <div class="text-sm text-[#404653] mb-24px">{{ item.desc }}</div>
        <div @click="openDialog" class="flex text-sm cursor-pointer text-[#2E59CA] flex items-center">{{
          $t('pdf_generation.contact') }}
          <ArrowSimple class="ml-8px" />
        </div>
      </div>
    </div>
  </div>

  <!-- 合作伙伴 -->
  <HomeNewAwards :notChina="true" />

  <div v-show="btnShow" @click="openDialog"
    class="shadows cursor-pointer rounded-1/2 bg-[#F3F6FF] border-[3.38px] border-white flex flex-col justify-center items-center w-72px h-72px fixed right-8px bottom-[20%] z-3">
    <Contact class="mb-2px" />
    <span class="text-[#256FFF] text-12px leading-16px font-600">{{ $t('idp.hover') }}</span>
  </div>

  <!-- 填单弹窗 -->
  <AdsInlineForm ref="inlineForm" product="conversion" class="conversion" />

  <AdsDialog ref="dialog" source="idp" :product="[]" products="conversion" />

  <Footer />
</template>

<script lang="ts" setup>
import { ads_pdf_conversion } from '~/seo'
import { Swiper, SwiperSlide } from 'swiper/vue'
import { Autoplay, Navigation, Pagination } from 'swiper/modules'
import Contact from '~/assets/images/idp/contact.svg?component'
import CPlus from '~/assets/images/pdf-sdk/cPlus.svg?component'
import Net from '~/assets/images/pdf-sdk/net.svg?component'
import Java from '~/assets/images/pdf-sdk/java.svg?component'
import Php from '~/assets/images/pdf-sdk/php.svg?component'
import Python from '~/assets/images/pdf-sdk/python.svg?component'
import Api from '~/assets/images/pdf-sdk/api.svg?component'
import Hosted from '~/assets/images/pdf-sdk/hosted.svg?component'
import ArrowSimple from '~/assets/images/home/arrowSimple.svg?component'
import ArrowRightCurrent from '~/assets/images/icons/ArrowRightCurrent.svg?component'
import SparklesStart from '~/assets/images/icons/sparkles.svg?component'

defineI18nRoute({
  locales: ['en', 'zh-cn', 'zh-tw', 'ja', 'es']
})
const route = useRoute()
const { locale, t } = useI18n()
const $config = useRuntimeConfig().public
const title = ads_pdf_conversion[locale.value as keyof typeof ads_pdf_conversion].title
const description = ads_pdf_conversion[locale.value as keyof typeof ads_pdf_conversion].description
const SeoHeader = useSeoHeader(title, description)
const host = $config.pdfsdk
useHead(SeoHeader)
useHead({
  link: [
    {
      hid: 'canonical',
      rel: 'canonical',
      href: host + route.path
    }
  ]
})


// "feature": {
//   "other": "Others to PDF",
//   "toOther": "PDF to Others",
//   "toWord": "PDF to Word",
//   "toExcel": "PDF to Excel",
//   "toPpt": "PDF to Slide",
//   "toHtml": "PDF to HTML",
//   "toPng": "PDF to PNG",
//   "toJpg": "PDF to JPG",
//   "toCsv": "PDF to CSV",
//   "toTxt": "PDF to TXT",
//   "toJson": "PDF to JSON",
//   "toRtf": "PDF to RTF",
//   "toMd": "PDF to Markdown",
//   "otherTo": "Others to PDF",
//   "wordTo": "Word to PDF",
//   "excelTo": "Excel to PDF",
//   "pptTo": "Slide to PDF",
//   "txtTo": "TXT to PDF",
//   "htmlTo": "HTML to PDF",
//   "rtfTo": "RTF to PDF",
//   "pngTo": "PNG to PDF",
//   "csvTo": "CSV to PDF",
//   "imageTo": "Image to Others",
//   "imageToWord": "Image to Word",
//   "imageToExcel": "Image to Excel",
//   "imageToPpt": "Image to Slide",
//   "imageToJson": "Image to JSON",
//   "imageToTxt": "Image to TXT",
//   "imageToHtml": "Image to HTML",
//   "imageToRtf": "Image to RTF",
//   "imageToCsv": "Image to CSV",
//   "imageToPdf": "Image to PDF"
// },

const btnShow = ref(false)
let observer: IntersectionObserver | null = null
const targetElement = ref<HTMLElement | null>(null)
const hasAnimated = ref(false) // 添加标志防止重复执行
onMounted(async () => {
  // 等待 DOM 完全渲染
  await nextTick()

  if (!targetElement.value) return

  try {
    observer = new IntersectionObserver((entries: IntersectionObserverEntry[]) => {
      entries.forEach(entry => {
        if (entry.isIntersecting && !hasAnimated.value) {
          hasAnimated.value = true // 标记为已执行
          btnShow.value = true
        }
      })
    }, {
      threshold: 0.1,
      rootMargin: '0px'
    })

    observer.observe(targetElement.value)
  } catch (error) {
    console.error('Error observing element:', error)
  }
})

const dialog = ref()
const openDialog = () => {
  dialog.value.dialogVisibleShow = true
}
const tags = ref(1)
const timer = ref()
const start = () => {
  timer.value = setInterval(() => {
    next()
  }, 2000)
}
const next = () => {
  tags.value > 3 ? tags.value = 1 : tags.value++
}
const stop = () => {
  clearInterval(timer.value)
}
const customer = ref({
  one: {
    num: 1,
    title: t('ads_conversion.industry.financeTitle'),
    desc: t('ads_conversion.industry.financeDesc'),
    src: '/images/ads/finance@2x.png',
    mobileSrc: '/images/ads/finance.png'
  },
  two: {
    num: 2,
    title: t('ads_conversion.industry.educationTitle'),
    desc: t('ads_conversion.industry.educationDesc'),
    src: '/images/ads/education@2x.png',
    mobileSrc: '/images/ads/education.png'
  },
  three: {
    num: 3,
    title: t('ads_conversion.industry.bankingTitle'),
    desc: t('ads_conversion.industry.bankingDesc'),
    src: '/images/ads/banking@2x.png',
    mobileSrc: '/images/ads/banking.png'
  },
  four: {
    num: 4,
    title: t('ads_conversion.industry.resourcesTitle'),
    desc: t('ads_conversion.industry.resourcesDesc'),
    src: '/images/ads/resources@2x.png',
    mobileSrc: '/images/ads/resources.png'
  },
  five: {
    num: 5,
    title: t('ads_conversion.industry.printingTitle'),
    desc: t('ads_conversion.industry.printingDesc'),
    src: '/images/ads/printing@2x.png',
    mobileSrc: '/images/ads/printing.png'
  }
})
const navigation = {
  nextEl: '.swiper-button-next',
  prevEl: '.swiper-button-prev'
}
const autoplay = {
  delay: 3000000,
  disableOnInteraction: false
}
const modules = [Autoplay, Navigation, Pagination]
</script>

<style lang="scss" scoped>
@media (max-width: 1085px) {
  .tag {
    margin-right: 0;
    width: fit-content;
  }
}

.cards {
  .card {
    border-radius: 12px;
    box-shadow: 0px 2.32px 27.02px 0px #8195C82E;
    background: url('/images/ads/other_bg.png') center center/100% 100%;

    &:nth-child(2) {
      background: url('/images/ads/pdf_bg.png') center center/100% 100%;
    }

    &:nth-child(3) {
      background: url('/images/ads/images_bg.png') center center/100% 100%;
    }
  }
}

.banner {
  position: relative;
  background: url('/images/ads/conversion_banner@2x.png') 100% 100%/cover no-repeat;

  h1 {
    span {
      background: linear-gradient(270deg, #56F9C8 16.12%, #396FFA 35.19%, #79D7FF 52.01%, #396FFA 107.53%);
      -webkit-background-clip: text;
      background-clip: text;
      color: transparent;
    }
  }

  .dot {
    background: linear-gradient(280.49deg, #396FFA -57.12%, #56F9C8 18.76%, #396FFA 78.92%);
  }
}

.difference {
  box-shadow: 0px 4px 35px 0px #0029921A;
  background: url('/images/ads/difference@2x.png') 100% 100%/cover no-repeat;
}

@media (max-width: 930px) {
  .banner {
    position: relative;
    background: url('/images/ads/conversion_banner.png') 100% 100%/cover no-repeat;
  }

  .difference {
    background: url('/images/ads/difference.png') cover no-repeat;
  }
}

:deep(.swiper-container) {
  width: 100%;
  background: #fff;
  text-align: left;
  overflow: hidden;
  position: relative;

  .swiper-wrapper {
    z-index: 1;
    width: 100%;
    display: flex;
    position: relative;
    display: -webkit-box;
    display: -ms-flexbox;
    align-items: flex-end;
    display: -webkit-flex;
    box-sizing: content-box;
    transition-property: transform;
    -webkit-box-sizing: content-box;
    -o-transition-property: transform;
    transition-property: -webkit-transform;
    -webkit-transition-property: -webkit-transform;
    transition-property: transform, -webkit-transform;
  }

  .swiper-slide {
    width: 83%;
    flex-shrink: 0;
    transition: 300ms;
    position: relative;
    -ms-flex-negative: 0;
    -webkit-flex-shrink: 0;
    transition-property: transform;
    -o-transition-property: transform;
    transition-property: -webkit-transform;
    -webkit-transition-property: -webkit-transform;
    transition-property: transform, -webkit-transform;
  }

  .swiper-container-android .swiper-slide,
  .swiper-wrapper {
    -webkit-transform: translate3d(0px, 0, 0);
    transform: translate3d(0px, 0, 0);
  }

  .swiper-slide {
    flex-shrink: 0;
    -ms-flex-negative: 0;
    -webkit-flex-shrink: 0;
    transition-property: transform;
    -o-transition-property: transform;
    transition-property: -webkit-transform;
    -webkit-transition-property: -webkit-transform;
    transition-property: transform, -webkit-transform;

    &:nth-child(2) {
      margin-left: 8px;
      margin-right: 8px;
    }
  }
}
</style>