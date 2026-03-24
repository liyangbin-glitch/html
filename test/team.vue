<template>
  <div class="help-wrapper">
    <Header :isWindows="platform.isWindows || platform.isAndroid" @menuShow="changMenuShow" />
    <main>
      <div class="header">
        <h1 class="title container">Hey there, how can we help?</h1>
        <SearchHelp platform="team-plan" :menuShow="menuShow" />
      </div>
      <HelpList platform="team-plan" :data="Data" :selectTable="SelectTable" @changeSelectTable="changeSelectTable" />
      <SolutionBlock :solution="solution" />
      <GetProduct :isWindows="platform.isWindows || platform.isAndroid" :isMac="platform.isMac || platform.isIOS"
        :isTeam="true" />
    </main>
    <Footer />
  </div>
</template>

<script setup lang="ts">
import { pdf_team_help } from '~/seo'
import $ajax from '~/utils/axios'
import Footer from '~/components/common/Footer.vue'
import Header from '~/components/common/Header.vue'
import GetProduct from '~/components/GetProduct.vue'
import SearchHelp from '~/components/help/SearchHelp.vue'
import HelpList from '~/components/help/HelpList.vue'
import SolutionBlock from '~/components/help/SolutionBlock.vue'
import HelpFaq from '~/assets/images/icons/help_faq.png'
import HelpContactus from '~/assets/images/icons/help_contactus.png'

defineI18nRoute(false)
const platform = usePlatform()
const $config = useRuntimeConfig().public
const route = useRoute()

const SeoHeader = useSeoHeader(pdf_team_help.title, pdf_team_help.description, pdf_team_help.keywords)
useHead(SeoHeader)

let reqUrl = $config.domain + '/api/question.json'

let Data: any = ref()
let SelectTable = ref('')
try {
  const { data } = await useAsyncData(
    route.path,
    () => $ajax.get(reqUrl)
  )
  const res: any = data.value
  if (res.platform['team-plan']) {
    const content = res.platform['team-plan']
    let selectTable = ''
    for (const key in content) {
      if (content[key].length) {
        selectTable = key
        break
      }
    }

    const faq = route.query.item as string
    if (faq && content[faq]) {
      selectTable = faq
    }
    Data.value = content
    SelectTable.value = selectTable
  }
} catch (error) {
  console.log(error)
}
const solution = [
  {
    imgUrl: HelpFaq,
    title: 'How to',
    desc: 'Find helpful answers and tips for specific user questions.',
    href: '/team-plan/how-to/login-admin-console',
    alt: 'PDF Reader Pro FAQs'
  },
  {
    imgUrl: HelpContactus,
    title: 'Contact Us',
    desc: 'Simply contact our support team who are happy to help out.',
    href: '/vpp-purchase-program',
    alt: 'PDF Reader Pro Help: Solve PDF problems'
  }
]
const changeSelectTable = (item: string) => {
  SelectTable.value = item
}
const menuShow = ref(false)
const changMenuShow = (item: boolean) => {
  menuShow.value = item
}
</script>

<style lang="scss" scoped>
header {
  z-index: 102;
}

.help-wrapper {
  :deep(.banner-container) .swiper-container {
    top: unset;
    bottom: 0;
  }

  .header {
    width: 100%;
    height: 370px;
    padding-top: 80px;
    text-align: center;
    background: url("~assets/images/license/banner_top.jpg") center bottom no-repeat;
    background-size: cover;

    .title {
      display: inline-block;
      margin-top: 40px;
      margin-bottom: 24px;
      font-size: 44px;
      font-family: Helvetica-Bold, Helvetica;
      font-weight: bold;
      color: #fff;
      line-height: 56px;
    }
  }

  @media screen and (max-width: 767px) {
    .header {
      .title {
        font-size: 40px;
        line-height: 42px;
      }
    }
  }

  @media screen and (max-width: 575px) {
    .header {
      height: 392px;
      background-image: url("~assets/images/faq/FAQ_pic_banner_top.jpg");
    }
  }

  @media screen and (min-width: 930px) {
    header {
      background-color: transparent;

      &.active {
        background-color: #000;
      }
    }

    .container {
      min-width: initial;
      min-width: auto;
    }
  }
}

@media screen and (min-width: 576px) {
  .help-wrapper .header {
    height: 358px;
  }
}
</style>