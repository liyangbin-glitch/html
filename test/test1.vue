<template>
  <div ref="nav" class="nav container">
    <div class="title">{{ $t('store.team.compare.title') }}</div>
    <div class="table-nav">
      <div v-if="mode === 'education'" class="edu-header" :class="{ 'top-header': isFixed }">
        <div class="firstChild">{{ $t('store.function') }}</div>
        <div class="fourChild">
          <div class="des">{{ $t('store.card.Premium') }}</div>
          <div class="pricing-number">
            <span class="icon">{{ $t('store.card.symbol') }}</span>
            <span class="num">{{ $t('store.card.PremiumEduPricing') }}</span>
            <span class="pricing">{{ $t('store.card.PremiumPricingNow') }}</span>
          </div>
          <a href="javascript:;" class="pricing-button" @click="showEduModal('premium')">{{ $t('store.card.buy') }}</a>
        </div>
        <div class="threeChild">
          <div class="popular">{{ $t('store.card.Best') }}</div>
          <div class="des">{{ $t('store.card.Permanent') }}</div>
          <div class="block">{{ $t('store.PermanentDescription') }}</div>
          <div class="pricing-number">
            <span class="icon">{{ $t('store.card.symbol') }}</span>
            <span class="num">{{ $t('store.card.PermanentEduPricing') }}</span>
            <span class="pricing">{{ $t('store.card.PermanentPricingNow') }}</span>
          </div>
          <a href="javascript:;" class="pricing-button" @click="showEduModal('permanent')">{{ $t('store.card.buy') }}</a>
        </div>
      </div>
      <div v-if="mode === 'team'" class="team-header" :class="{ 'top-header': isFixed }">
        <div class="firstChild">{{ $t('store.team.compare.part1') }}</div>
        <div class="fourChild">
          <div class="header-title">{{ $t('store.team.compare.part3') }}</div>
        </div>
        <div class="threeChild">
          <div class="popular">{{ $t('store.card.popular') }}</div>
          <div class="header-title">{{ $t('store.team.compare.part4') }}</div>
          <div class="header-des">{{ $t('store.team.compare.part5') }}</div>
        </div>
      </div>
      <div class="table-container">
        <!-- Convert PDFs -->
        <div class="table-title" @click.stop="table.Office = !table.Office">
          <div class="firstChild">
            <Down :class="{ 'active': table.Office }" />
            <div>{{ $t('nowStore.mac.convert.title') }}</div>
          </div>
          <div class="threeChild"></div>
          <div class="fourChild"></div>
        </div>
        <div v-show="table.Office" class="table-des-nav">
          <div class="table-des">
            <div class="firstChild">
              <div v-if="$i18n.locale === 'en'">
                <a href="/mac/features/pdf-convert-mac" class="link-blue">{{ $t('nowStore.mac.convert.convertWord') }}</a>
              </div>
              <div v-else>{{ $t('nowStore.mac.convert.convertWord') }}</div>
            </div>
            <div class="threeChild">{{ $t('nowStore.standard') }}</div>
            <div class="fourChild">{{ $t('nowStore.advanced') }}</div>
          </div>
          <div class="table-des">
            <div class="firstChild">{{ $t('nowStore.mac.convert.convertPowerPoint') }}</div>
            <div class="threeChild">{{ $t('nowStore.only') }}</div>
            <div class="fourChild"><img loading="lazy" src="~/assets/images/store/check.png" alt="icon"></div>
          </div>
          <div class="table-des">
            <div class="firstChild">{{ $t('nowStore.mac.convert.convertTIFF') }}</div>
            <div class="threeChild">{{ $t('nowStore.only') }}</div>
            <div class="fourChild"><img loading="lazy" src="~/assets/images/store/check.png" alt="icon"></div>
          </div>
          <div class="table-des">
            <div class="firstChild">{{ $t('nowStore.mac.convert.convertJPG') }}</div>
            <div class="threeChild"><img loading="lazy" src="~/assets/images/store/check.png" alt="icon"></div>
            <div class="fourChild"><img loading="lazy" src="~/assets/images/store/check.png" alt="icon"></div>
          </div>
          <div class="table-des">
            <div class="firstChild">
              <div v-if="$i18n.locale === 'en'">
                <a href="/mac/features/pdf-convert-ocr" class="link-blue">{{ $t('nowStore.mac.convert.extractText') }}</a>
              </div>
              <div v-else>{{ $t('nowStore.mac.convert.extractText') }}</div>
            </div>
            <div class="threeChild"><img loading="lazy" src="~/assets/images/store/check.png" alt="icon"></div>
            <div class="fourChild"><img loading="lazy" src="~/assets/images/store/check.png" alt="icon"></div>
          </div>
          <div class="table-des last-table-des">
            <div class="firstChild">{{ $t('nowStore.mac.convert.extractTables') }}</div>
            <div class="threeChild">{{ $t('nowStore.only') }}</div>
            <div class="fourChild"><img loading="lazy" src="~/assets/images/store/check.png" alt="icon"></div>
          </div>
        </div>
        <!-- Edit PDFs（NEW） -->
        <div class="table-interval">
          <div class="firstChild"></div>
          <div class="threeChild"></div>
          <div class="fourChild"></div>
        </div>
        <div class="table-title" @click.stop="table.Key = !table.Key">
          <div class="firstChild">
            <Down :class="{ 'active': table.Key }" />
            {{ $t('nowStore.mac.edit.title') }}
          </div>
          <div class="threeChild"></div>
          <div class="fourChild"></div>
        </div>
        <div v-show="table.Key" class="table-des-nav">
          <div class="table-des">
            <div class="firstChild">{{ $t('nowStore.mac.edit.compare') }}</div>
            <div class="threeChild"><img loading="lazy" src="~/assets/images/store/check.png" alt="icon"></div>
            <div class="fourChild"><img loading="lazy" src="~/assets/images/store/check.png" alt="icon"></div>
          </div>
          <div class="table-des">
            <div class="firstChild">
              <div v-if="$i18n.locale === 'en'"><a href="/mac/features/pdf-edit-mac" class="link-blue">{{ $t('nowStore.mac.edit.editPDF') }}</a></div>
              <div v-else>{{ $t('nowStore.mac.edit.editPDF') }}</div>
            </div>
            <div class="threeChild"><img loading="lazy" src="~/assets/images/store/check.png" alt="icon"></div>
            <div class="fourChild"><img loading="lazy" src="~/assets/images/store/check.png" alt="icon"></div>
          </div>
          <div class="table-des">
            <div class="firstChild">{{ $t('nowStore.mac.edit.editDelete') }}</div>
            <div class="threeChild"><img loading="lazy" src="~/assets/images/store/check.png" alt="icon"></div>
            <div class="fourChild"><img loading="lazy" src="~/assets/images/store/check.png" alt="icon"></div>
          </div>
          <div class="table-des">
            <div class="firstChild">{{ $t('nowStore.mac.edit.addEdit') }}</div>
            <div class="threeChild"><img loading="lazy" src="~/assets/images/store/check.png" alt="icon"></div>
            <div class="fourChild"><img loading="lazy" src="~/assets/images/store/check.png" alt="icon"></div>
          </div>
          <div class="table-des last-table-des">
            <div class="firstChild">{{ $t('nowStore.mac.edit.extractImage') }}</div>
            <div class="threeChild"><img loading="lazy" src="~/assets/images/store/check.png" alt="icon"></div>
            <div class="fourChild"><img loading="lazy" src="~/assets/images/store/check.png" alt="icon"></div>
          </div>
        </div>
        <!-- Organize Pages -->
        <div class="table-interval">
          <div class="firstChild"></div>
          <div class="threeChild"></div>
          <div class="fourChild"></div>
        </div>
        <div class="table-title" @click.stop="table.Edit = !table.Edit">
          <div class="firstChild">
            <Down :class="{ 'active': table.Edit }" />
            {{ $t('nowStore.mac.organize.title') }}
          </div>
          <div class="threeChild"></div>
          <div class="fourChild"></div>
        </div>
        <div v-show="table.Edit" class="table-des-nav">
          <div class="table-des">
            <div class="firstChild">{{ $t('nowStore.mac.organize.insert') }}</div>
            <div class="threeChild"><img loading="lazy" src="~/assets/images/store/check.png" alt="icon"></div>
            <div class="fourChild"><img loading="lazy" src="~/assets/images/store/check.png" alt="icon"></div>
          </div>
          <div class="table-des">
            <div class="firstChild">{{ $t('nowStore.mac.organize.combine') }}</div>
            <div class="threeChild"><img loading="lazy" src="~/assets/images/store/check.png" alt="icon"></div>
            <div class="fourChild"><img loading="lazy" src="~/assets/images/store/check.png" alt="icon"></div>
          </div>
          <div class="table-des last-table-des">
            <div class="firstChild">{{ $t('nowStore.mac.organize.spilt') }}</div>
            <div class="threeChild"><img loading="lazy" src="~/assets/images/store/check.png" alt="icon"></div>
            <div class="fourChild"><img loading="lazy" src="~/assets/images/store/check.png" alt="icon"></div>
          </div>
        </div>
        <!-- Create & Fill & Sign Forms -->
        <div class="table-interval">
          <div class="firstChild"></div>
          <div class="threeChild"></div>
          <div class="fourChild"></div>
        </div>
        <div class="table-title" @click.stop="table.Organize = !table.Organize">
          <div class="firstChild">
            <Down :class="{ 'active': table.Organize }" />
            <div v-if="$i18n.locale === 'en'">
              <a href="/mac/features/pdf-sign-mac" class="link-blue" @click="stopHandle">{{ $t('nowStore.mac.create.title') }}</a>
            </div>
            <div v-else>{{ $t('nowStore.mac.create.title') }}</div>
            <div class="label">New</div>
          </div>
          <div class="threeChild"></div>
          <div class="fourChild"></div>
        </div>
        <div v-show="table.Organize" class="table-des-nav">
          <div class="table-des">
            <div class="firstChild">{{ $t('nowStore.mac.create.create') }}</div>
            <div class="threeChild"><img loading="lazy" src="~/assets/images/store/check.png" alt="icon"></div>
            <div class="fourChild"><img loading="lazy" src="~/assets/images/store/check.png" alt="icon"></div>
          </div>
          <div class="table-des">
            <div class="firstChild">{{ $t('nowStore.mac.create.fill') }}</div>
            <div class="threeChild"><img loading="lazy" src="~/assets/images/store/check.png" alt="icon"></div>
            <div class="fourChild"><img loading="lazy" src="~/assets/images/store/check.png" alt="icon"></div>
          </div>
          <div class="table-des">
            <div class="firstChild">{{ $t('nowStore.mac.create.digital') }}<div class="label">New</div></div>
            <div class="threeChild"><img loading="lazy" src="~/assets/images/store/check.png" alt="icon"></div>
            <div class="fourChild"><img loading="lazy" src="~/assets/images/store/check.png" alt="icon"></div>
          </div>
          <div class="table-des last-table-des">
            <div class="firstChild">{{ $t('nowStore.mac.create.signature') }}</div>
            <div class="threeChild"><img loading="lazy" src="~/assets/images/store/check.png" alt="icon"></div>
            <div class="fourChild"><img loading="lazy" src="~/assets/images/store/check.png" alt="icon"></div>
          </div>
        </div>
        <!-- Advanced Editing Tools -->
        <div class="table-interval">
          <div class="firstChild"></div>
          <div class="threeChild"></div>
          <div class="fourChild"></div>
        </div>
        <div class="table-title" @click.stop="table.Advanced = !table.Advanced">
          <div class="firstChild">
            <Down :class="{ 'active': table.Advanced }" />
            {{ $t('nowStore.mac.annotations.title') }}
          </div>
          <div class="threeChild"></div>
          <div class="fourChild"></div>
        </div>
        <div v-show="table.Advanced" class="table-des-nav">
          <div class="table-des">
            <div class="firstChild">{{ $t('nowStore.mac.annotations.highlight') }}</div>
            <div class="threeChild"><img loading="lazy" src="~/assets/images/store/check.png" alt="icon"></div>
            <div class="fourChild"><img loading="lazy" src="~/assets/images/store/check.png" alt="icon"></div>
          </div>
          <div class="table-des">
            <div class="firstChild">{{ $t('nowStore.mac.annotations.customize') }}</div>
            <div class="threeChild"><img loading="lazy" src="~/assets/images/store/check.png" alt="icon"></div>
            <div class="fourChild"><img loading="lazy" src="~/assets/images/store/check.png" alt="icon"></div>
          </div>
          <div class="table-des">
            <div class="firstChild">{{ $t('nowStore.mac.annotations.add') }}</div>
            <div class="threeChild"><img loading="lazy" src="~/assets/images/store/check.png" alt="icon"></div>
            <div class="fourChild"><img loading="lazy" src="~/assets/images/store/check.png" alt="icon"></div>
          </div>
          <div class="table-des last-table-des">
            <div class="firstChild">{{ $t('nowStore.mac.annotations.insert') }}</div>
            <div class="threeChild">{{ $t('nowStore.pageURL') }}</div>
            <div class="fourChild">{{ $t('nowStore.pageURL') }}</div>
          </div>
        </div>
        <!-- Document Management  -->
        <div class="table-interval">
          <div class="firstChild"></div>
          <div class="threeChild"></div>
          <div class="fourChild"></div>
        </div>
        <div class="table-title" @click.stop="table.Forms = !table.Forms">
          <div class="firstChild">
            <Down :class="{ 'active': table.Forms }" />
            {{ $t('nowStore.mac.document.title') }}
          </div>
          <div class="threeChild"></div>
          <div class="fourChild"></div>
        </div>
        <div v-show="table.Forms" class="table-des-nav">
          <div class="table-des">
            <div class="firstChild">{{ $t('nowStore.mac.document.createPDF') }}</div>
            <div class="threeChild"><img loading="lazy" src="~/assets/images/store/check.png" alt="icon"></div>
            <div class="fourChild"><img loading="lazy" src="~/assets/images/store/check.png" alt="icon"></div>
          </div>
          <div class="table-des">
            <div class="firstChild">{{ $t('nowStore.mac.document.createFlattened') }}</div>
            <div class="threeChild"><img loading="lazy" src="~/assets/images/store/check.png" alt="icon"></div>
            <div class="fourChild"><img loading="lazy" src="~/assets/images/store/check.png" alt="icon"></div>
          </div>
          <div class="table-des">
            <div class="firstChild">{{ $t('nowStore.mac.document.Multi') }}</div>
            <div class="threeChild"><img loading="lazy" src="~/assets/images/store/check.png" alt="icon"></div>
            <div class="fourChild"><img loading="lazy" src="~/assets/images/store/check.png" alt="icon"></div>
          </div>
          <div class="table-des">
            <div class="firstChild">{{ $t('nowStore.mac.document.insertHeader') }}</div>
            <div class="threeChild"><img loading="lazy" src="~/assets/images/store/check.png" alt="icon"></div>
            <div class="fourChild"><img loading="lazy" src="~/assets/images/store/check.png" alt="icon"></div>
          </div>
          <div class="table-des">
            <div class="firstChild">{{ $t('nowStore.mac.document.insertPDF') }}</div>
            <div class="threeChild"><img loading="lazy" src="~/assets/images/store/check.png" alt="icon"></div>
            <div class="fourChild"><img loading="lazy" src="~/assets/images/store/check.png" alt="icon"></div>
          </div>
          <div class="table-des">
            <div class="firstChild">
              <div v-if="$i18n.locale === 'en'"><a href="/blog/bates-numbering-on-pdf" class="link-blue">{{ $t('nowStore.mac.document.add') }}</a></div>
              <div v-else>{{ $t('nowStore.mac.document.add') }}</div>
            </div>
            <div class="threeChild"><img loading="lazy" src="~/assets/images/store/check.png" alt="icon"></div>
            <div class="fourChild"><img loading="lazy" src="~/assets/images/store/check.png" alt="icon"></div>
          </div>
          <div class="table-des">
            <div class="firstChild">{{ $t('nowStore.mac.document.printBooklet') }}</div>
            <div class="threeChild"><img loading="lazy" src="~/assets/images/store/check.png" alt="icon"></div>
            <div class="fourChild"><img loading="lazy" src="~/assets/images/store/check.png" alt="icon"></div>
          </div>
          <div class="table-des last-table-des">
            <div class="firstChild">{{ $t('nowStore.mac.document.PrintMultiple') }}</div>
            <div class="threeChild"><img loading="lazy" src="~/assets/images/store/check.png" alt="icon"></div>
            <div class="fourChild"><img loading="lazy" src="~/assets/images/store/check.png" alt="icon"></div>
          </div>
        </div>
        <!-- Security -->
        <div class="table-interval">
          <div class="firstChild"></div>
          <div class="threeChild"></div>
          <div class="fourChild"></div>
        </div>
        <div class="table-title" @click.stop="table.Security = !table.Security">
          <div class="firstChild">
            <Down :class="{ 'active': table.Security }" />
            {{ $t('nowStore.mac.security.title') }}
          </div>
          <div class="threeChild"></div>
          <div class="fourChild"></div>
        </div>
        <div v-show="table.Security" class="table-des-nav">
          <div class="table-des">
            <div class="firstChild">
              <div v-if="$i18n.locale === 'en'">
                <a href="/blog/how-to-redact-a-pdf" class="link-blue">{{ $t('nowStore.mac.security.redact') }}</a>
              </div>
              <div v-else>{{ $t('nowStore.mac.security.redact') }}</div>
            </div>
            <div class="threeChild"><img loading="lazy" src="~/assets/images/store/check.png" alt="icon"></div>
            <div class="fourChild"><img loading="lazy" src="~/assets/images/store/check.png" alt="icon"></div>
          </div>
          <div class="table-des">
            <div class="firstChild">{{ $t('nowStore.mac.security.add') }}</div>
            <div class="threeChild"><img loading="lazy" src="~/assets/images/store/check.png" alt="icon"></div>
            <div class="fourChild"><img loading="lazy" src="~/assets/images/store/check.png" alt="icon"></div>
          </div>
          <div class="table-des">
            <div class="firstChild">{{ $t('nowStore.mac.security.batch') }}</div>
            <div class="threeChild"><img loading="lazy" src="~/assets/images/store/check.png" alt="icon"></div>
            <div class="fourChild"><img loading="lazy" src="~/assets/images/store/check.png" alt="icon"></div>
          </div>
          <div class="table-des last-table-des">
            <div class="firstChild">{{ $t('nowStore.mac.security.PDF') }}</div>
            <div class="threeChild"><img loading="lazy" src="~/assets/images/store/check.png" alt="icon"></div>
            <div class="fourChild"><img loading="lazy" src="~/assets/images/store/check.png" alt="icon"></div>
          </div>
        </div>
        <!-- Ultimate PDF Solution -->
        <div class="table-interval">
          <div class="firstChild"></div>
          <div class="threeChild"></div>
          <div class="fourChild"></div>
        </div>
        <div class="table-title" @click.stop="table.Ultimate = !table.Ultimate">
          <div class="firstChild">
            <Down :class="{ 'active': table.Ultimate }" />
            {{ $t('nowStore.mac.ultimate.title') }}
          </div>
          <div class="threeChild"></div>
          <div class="fourChild last-tab" :class="{'last-tab-unfold' : table.Ultimate}"></div>
        </div>
        <div v-show="table.Ultimate" class="table-des-nav">
          <div class="table-des">
            <div class="firstChild">{{ $t('nowStore.mac.ultimate.access') }}</div>
            <div class="threeChild"><img loading="lazy" src="~/assets/images/store/ic_price_wuqiong.png" alt="icon"></div>
            <div class="fourChild"><img loading="lazy" src="~/assets/images/store/ic_price_wuqiong.png" alt="icon"></div>
          </div>
          <div class="table-des">
            <div class="firstChild">{{ $t('nowStore.mac.ultimate.priority') }}</div>
            <div class="threeChild"><img loading="lazy" src="~/assets/images/store/check.png" alt="icon"></div>
            <div class="fourChild"><img loading="lazy" src="~/assets/images/store/check.png" alt="icon"></div>
          </div>
          <div class="table-des last-table-des">
            <div class="firstChild">{{ $t('nowStore.mac.ultimate.Ad') }}</div>
            <div class="threeChild"><img loading="lazy" src="~/assets/images/store/check.png" alt="icon"></div>
            <div class="fourChild last-tab"><img loading="lazy" src="~/assets/images/store/check.png" alt="icon"></div>
          </div>
        </div>
      </div>
    </div>
    <div ref="footer"></div>
  </div>
</template>

<script setup lang='ts'>
import Down from '../assets/images/store/product/down.svg?component'

const emit = defineEmits(['showEduModal', 'eduModalStatus'])
const props = defineProps({
  mode: {
    default: ''
  }
})
const table = reactive({
  Office: true,
  Key: false,
  Edit: false,
  Organize: false,
  Advanced: false,
  Forms: false,
  Security: false,
  Annotations: false,
  Ultimate: false
})
const isFixed = ref(false)

const nav = ref<any>(null)
const footer = ref<any>(null)
const handleScroll = () => {
  const scrollTop = window.pageYOffset || document.documentElement.scrollTop || document.body.scrollTop
  const offsetTop = nav.value.offsetTop || 0
  const closeTop = footer.value.offsetTop - 100
  if (closeTop < scrollTop) {
    isFixed.value = false
    return
  }
  isFixed.value = scrollTop >= offsetTop
}
const stopHandle = (e: any) => {
  e.stopPropagation()
}
const showEduModal = (type: string) => {
  if (window.innerWidth >= 930) {
    emit('showEduModal', type)
    return
  }
  emit('eduModalStatus', true, type)
}
onMounted(() => {
    handleScroll()
    window.addEventListener('scroll', handleScroll)
    window.addEventListener('resize', handleScroll)
    // this.isWindowsVersion = Platform.os.family.includes('Windows')
})
onBeforeUnmount(() => {
  window.removeEventListener('scroll', handleScroll)
  window.removeEventListener('resize', handleScroll)
})

</script>

<style scoped lang="scss">
.nav {
  margin-top: 61px;
  margin-bottom: 96px;
  .title {
    font-size: 36px;
    font-weight: 700;
    line-height: 41px;
    text-align: center;
    color: #000000;
    margin-bottom: 52px;
  }
  .edu-header {
    display: flex;
    justify-content: center;
    position: sticky;
    top: 0px;
    background: #fff;
    z-index: 2;
    .firstChild {
      width: 42%;
      font-size: 18px;
      font-weight: 700;
      line-height: 22px;
      color: #3F454B;
      display: flex;
      padding-top: 120px;
      text-align: left;
      padding-left: 10px;
    }
    .threeChild, .fourChild {
      width: 29%;
      .des {
        font-size: 18px;
        font-weight: 700;
        line-height: 22px;
        color: #3F454B;
        padding-top: 55px;
        padding-bottom: 48px;
      }
      .pricing-number {
        padding-bottom: 11px;
        .icon {
          font-weight: 700;
          font-size: 18px;
          line-height: 18px;
          vertical-align: top;
          margin-top: 8px;
          color: #1D2023;
          display: inline-block;
        }
        .num {
          font-weight: 700;
          font-size: 42px;
          line-height: 48px;
          color: #1D2023;
        }
        .pricing {
          text-decoration:line-through;
          font-size: 14px;
          color: #626971;
        }
      }
      .pricing-button{
        display: inline-block;
        text-align: center;
        border: 1px solid #0097FF;
        border-radius: 30px;
        margin: 0 auto;
        margin-bottom: 24px;
        margin-top: 16px;
        width: 70%;
        max-width: 164px;
        font-weight: 700;
        font-size: 16px;
        line-height: 50px;
        color: #0097FF;
        &:hover {
          background: linear-gradient(127.63deg, #0097FF 15.23%, #0070FF 96.95%);
          color: #FFFFFF;
        }
      }
    }
    .threeChild {
      background: linear-gradient(0deg, #FFFFFF, #ffefeb);
      border-left: 1px solid #FF6C6C;
      border-right: 1px solid #FF6C6C;
      border-radius: 20px 20px 0px 0px;
      .popular {
        border-radius: 20px 20px 0px 0px;
        background: linear-gradient(100.04deg, #FF6B6B 25.32%, rgba(251, 92, 42, 0.85) 79.18%);
        font-size: 16px;
        font-weight: 700;
        line-height: 40px;
        text-align: center;
        color: #FFFFFF;
      }
      .block {
        background: #FF6B6B29;
        padding: 10px 12px 10px 12px;
        width: 80%;
        margin: 0 auto;
        margin-top: 10px;
        margin-bottom: 18px;
        font-size: 12px;
        line-height: 20px;
        color: #CD320F;
      }
      .des {
        padding-top: 13px;
        padding-bottom: 0px;
      }
      .pricing-number {
        .icon {
          color: #1D2023;
        }
        .num {
          color: #1D2023;
        }
        .pricing {
          text-decoration:line-through;
          font-size: 14px;
          color: #626971;
        }
      }
      .pricing-button{
        border: 1px solid #FF6B6B;
        background: linear-gradient(100.04deg, #FF6B6B 25.32%, rgba(251, 92, 42, 0.85) 79.18%);
        color: #FFFFFF;
        margin-top: 0px;
        &:hover {
          background: linear-gradient(100.04deg, #FF6B6B 25.32%, rgba(251, 92, 42, 0.85) 79.18%);
          color: #FFFFFF;
          opacity: .8;
        }
      }
    }
    .fourChild {
      .pricing-button{
        border: 1px solid #0097FF;
        background: linear-gradient(127.63deg, #0097FF 15.23%, #0070FF 96.95%);
        color: #FFFFFF;
        &:hover {
          border: 1px solid #0097FF;
          background: linear-gradient(127.63deg, #0097FF 15.23%, #0070FF 96.95%);
          opacity: .8;
        }
      }
    }
  }
  .team-header {
    display: flex;
    justify-content: center;
    position: sticky;
    top: 0px;
    background: #fff;
    z-index: 2;
    .firstChild {
      width: 42%;
      font-size: 20px;
      font-weight: 700;
      line-height: 28px;
      color: #3F454B;
      display: flex;
      padding-top: 66px;
      padding-left: 10px;
    }
    .threeChild, .fourChild {
      width: 29%;
      .header-title{
        font-size: 16px;
        font-weight: 700;
        line-height: 26px;
        color: #3F454B;
        padding-top: 66px;
        padding-bottom: 32px;
      }
    }
    .threeChild {
      background: linear-gradient(0deg, #FFFFFF, #ffefeb);
      border-left: 1px solid #FF6C6C;
      border-right: 1px solid #FF6C6C;
      border-radius: 20px 20px 0px 0px;
      .popular {
        border-radius: 20px 20px 0px 0px;
        background: linear-gradient(100.04deg, #FF6B6B 25.32%, rgba(251, 92, 42, 0.85) 79.18%);
        font-size: 16px;
        font-weight: 700;
        line-height: 40px;
        text-align: center;
        color: #FFFFFF;
      }
      .header-title{
        padding-top: 26px;
        padding-bottom: 4px;
      }
      .header-des {
        font-size: 14px;
        line-height: 26px;
        padding-bottom: 22px;
        color: #606972;
      }
    }
  }
  .top-header {
    box-shadow: 0px 10px 10px 0px #0000000F;
  }
  .table-container {
    width: 100%;
    .label {
      margin-left: 8px;
      padding: 0px 10px;
      color: #FFFFFF;
      background-color: #FFB423;
      border-radius: 24px;
      font-size: 15px;
      line-height: 28px;
      font-weight: bold;
      box-shadow: 0px 2px 4px rgba(255, 154, 54, 0.3);
    }
    .table-title {
      background: #0097FF1A;
      width: 100%;
      font-size: 18px;
      font-weight: 700;
      line-height: 24px;
      text-align: left;
      display: flex;
      cursor: pointer;
      svg {
        flex-shrink: 0;
        vertical-align: middle;
        margin-bottom: 5px;
        margin-right: 18px;
        margin-left: 16px;
      }
      .active {
        transform: rotate(180deg);
      }
      .firstChild {
        padding: 12px 0px 7px;
        display: flex;
        line-height: 28px;
        align-items: center;
      }
    }
    .table-interval {
      height: 4px;
      display: flex;
    }
    .table-des {
      width: 100%;
      font-size: 16px;
      line-height: 22px;
      text-align: left;
      display: flex;
      color: #606972;
      border-bottom: 1px solid #E6E6E6;
      .firstChild {
        padding: 12px 0px 12px 12px;
        display: flex;
        align-items: center;
      }
    }
    .last-table-des {
      border: none;
    }
    .last-tab {
      border-bottom: 1px solid #FF6C6C;
    }
    .last-tab-unfold {
      border-bottom: none;
    }
    .firstChild {
      width: 42%;
    }
    .threeChild, .fourChild {
      width: 29%;
      display: flex;
      justify-content: center;
      align-items: center;
      text-align: center;
      img {
        width: 20px;
      }
    }
    .fourChild {
      border-left: 1px solid #FF6C6C;
      border-right: 1px solid #FF6C6C;
    }
  }
}
@media screen and (max-width: 929px) {
  .container {
    padding: 0;
  }
  .nav {
    margin-top: 50px;
    margin-bottom: 40px;
    .title {
      font-size: 16px;
      line-height: 18px;
      margin-bottom: 24px;
    }
    .team-header {
      top: 56px;
      .firstChild {
        width: 50%;
        font-size: 10px;
        line-height: 12px;
        padding-top: 44px;
        padding-left: 10px;
      }
      .threeChild, .fourChild {
        width: 25%;
        .header-title{
          font-size: 10px;
          line-height: 12px;
          padding-top: 44px;
          padding-bottom: 44px;
        }
      }
      .threeChild {
        border-radius: 12px 12px 0px 0px;
        .popular {
          border-radius: 12px 12px 0px 0px;
          font-size: 8px;
          line-height: 20px;
        }
        .header-title{
          padding-top: 12px;
          padding-bottom: 10px;
        }
        .header-des {
          font-size: 10px;
          line-height: 16px;
          padding-bottom: 14px;
        }
      }
    }
    .edu-header {
      top: 56px;
      .firstChild {
        width: 50%;
        font-size: 10px;
        line-height: 12px;
        padding-top: 50px;
      }
      .threeChild, .fourChild {
        width: 25%;
        display: flex;
        flex-direction: column;
        justify-content: flex-end;
        .des {
          font-size: 10px;
          line-height: 12px;
          padding-top: 28px;
          padding-bottom: 4px;
        }
        .pricing-number {
          padding-bottom: 0px;
          .icon {
            font-size: 8px;
            line-height: 8px;
            margin-top: 4px;
          }
          .num {
            font-size: 16px;
            line-height: 18px;
          }
          .pricing {
            margin-left: 4px;
            font-size: 8px;
          }
        }
        .pricing-button{
          margin-bottom: 8px;
          margin-top: 10px;
          font-size: 8px;
          line-height: 20px;
        }
      }
      .threeChild {
        border-radius: 8px 8px 0px 0px;
        .popular {
          border-radius: 8px 8px 0px 0px;
          font-size: 8px;
          line-height: 20px;
        }
        .block {
          display: none;
        }
        .des {
          padding-top: 8px;
          padding-bottom: 4px;
        }
        .pricing-number {
          .pricing {
            font-size: 8px;
          }
        }
      }
    }
    .table-container {
      .table-title {
        font-size: 14px;
        line-height: 22px;
        svg {
          width: 12px;
          height: 12px;
          margin-top: 5px;
          margin-right: 12px;
          margin-left: 12px;
        }
        .firstChild {
          padding: 7px 0px 6px;
          display: flex;
          width: 50%;
        }
        .threeChild, .fourChild {
          width: 25%;
        }
      }
      .table-des {
        width: 100%;
        font-size: 10px;
        line-height: 15.5px;
        .firstChild {
          padding: 8px 0px 8px 12px;
        }
      }
      .firstChild {
        width: 50%;
      }
      .threeChild, .fourChild {
        width: 25%;
      }
    }
  }
}
@media screen and (max-width: 450px) {
  .nav {
    .header {
      .threeChild {
        .des {
          padding-bottom: 4px;
        }
      }
    }
  }
}
</style>
