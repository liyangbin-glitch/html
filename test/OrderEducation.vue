<template>
  <Header />
  <main>
    <HowTo :data="Data" :currentTopicId="CurrentTopicId" :solution="solution" @changeTopicId="CurrentTopicId = $event"
      :HelpID="HelpID" />
    <FooterBanner />
  </main>
  <Footer :showLang="false" />
</template>

<script setup lang="ts">
import $ajax from '~/utils/axios'
import Header from '~/components/common/Header.vue'
import Footer from '~/components/common/Footer.vue'
import HowTo from '~/components/help/HowTo.vue'
import FooterBanner from '~/components/FooterBanner.vue'

import HelpFaq from '~/assets/images/faq/help_faq.png'
import HelpContactus from '~/assets/images/faq/help_contactus.png'
defineI18nRoute(false)
const platform = usePlatform()
const route = useRoute()
const $config = useRuntimeConfig().public

const reg = /^(\/mac|\/windows|\/android|\/ios|\/team-plan|\/lynxpdfeditor|\/pc|\/member-system)/g

const solution = [
  {
    imgUrl: HelpFaq,
    title: 'Partner',
    desc: 'Contact our Partner around the world or apply to become our partner.',
    href: '/partner',
    alt: 'Contact Us'
  },
  {
    imgUrl: HelpContactus,
    title: 'Contact Us',
    desc: 'Simply contact our support team who are happy to help out.',
    href: '/contact',
    alt: 'Contact Us'
  }
]

const Data = ref<any>({})
const CurrentTopicId = ref('')
const HelpID = ref('')
try {
  const reqUrl = $config.domain + '/api/question/topic_list?category=how_to&product=2&selected_qa=' + route.params.name
  const { data } = await useAsyncData(
    route.path,
    () => $ajax.get(reqUrl)
  )
  const res: any = data.value
  //判断 当内容为空时，去404页面不走下面的replace
  if (!res.selected_qa.answer) {
    showError({
      statusCode: 404,
      statusMessage: "Page not found"
    })
  } else {
    res.selected_qa.answer = res.selected_qa.answer.replace(/\bsrc\b\s*=\s*[\'\"]?([^\'\"]*)[\'\"]?/gi, function (match: any, capture: string) {
      if (/^https?:\/\//gi.test(capture)) {
        return `src="${capture}"`
      }
      return `src="${$config.domain}${capture}"`
    })
    Data.value = res
    CurrentTopicId.value = res.selected_qa.topic_id
    HelpID.value = res.selected_qa.id
  }
} catch (e) {
  console.log(e)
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
const suffix = !Data.value.selected_qa.default_switch ? '丨LynxPDF' : ''
useHead({
  title: (Data.value.selected_qa.title || Data.value.selected_qa.question) + suffix,
  meta: [
    {
      name: 'keywords',
      content: Data.value.selected_qa.seo_keywords
    },
    {
      name: 'description',
      content: Data.value.selected_qa.seo_description
    },
    {
      property: 'og:title',
      content: Data.value.selected_qa.question + suffix
    },
    {
      property: 'og:description',
      content: Data.value.selected_qa.seo_description
    },
    {
      property: 'twitter:title',
      content: Data.value.selected_qa.question + suffix
    },
    {
      property: 'twitter:description',
      content: Data.value.selected_qa.seo_description
    }
  ],
  link: [{
    rel: 'canonical',
    href: 'https://www.lynxpdf.com/how-to/' + route.params.name
  }]
})
</script>
