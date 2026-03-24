<template>
  <div class="container pricing">
    <div class="description">
      {{ data.title }}
    </div>
    <div class="main">
      <div class="short">
        <div class="short-border">
          <div class="pricing-nav">
            <div class="title">{{ $t("macSuccess.price.free.title") }}</div>
            <div class="pricing-number">
              <span class="icon">{{ $t("macSuccess.price.free.priceIcon") }}</span>
              <span class="num">{{ $t("macSuccess.price.free.priceNum") }}</span>
            </div>
            <div class="pricing-hr"></div>
            <div class="pricing-info">
              <div class="first-info">
                <Error />
                <span>{{ $t("macSuccess.price.free.list[0]") }}</span>
                <div class="info-icon">
                  <Info />
                  <div class="tip">{{ $t("macSuccess.price.free.info") }}</div>
                </div>
              </div>
              <div v-for="(item, index) in data.free" :key="index">
                <Error /> <span>{{ item }}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div class="long" :class="{ 'long-off': onPermanentSale }">
        <div class="pricing-nav">
          <div class="title">{{ $t("macSuccess.price.permanent.title") }}</div>
          <div class="pricing-number pricing-number-other" :class="{ 'pricing-off': onPermanentSale }">
            <span class="icon">{{ $t("macSuccess.price.permanent.priceIcon") }}</span>
            <span v-if="onPermanentSale" class="num">{{ $t("macSuccess.price.permanent.originalNuw") }}</span>
            <span v-else class="num">{{ $t("macSuccess.price.permanent.priceNum") }}</span>
          </div>
          <span v-if="onPermanentSale" class="discountUnder">
            {{ $t("macSuccess.price.permanent.priceIcon") }}{{ $t("macSuccess.price.permanent.priceNum") }}
          </span>
          <div class="pricing-description">{{ $t("macSuccess.price.one") }}</div>
          <div class="pricing-tax">{{ $t("macSuccess.price.tax") }}</div>
          <a :href="onPermanentSale ? data.permanent.activeLink : data.permanent.link" class="pricing-button"
            :class="{ 'pricing-button-off': onPermanentSale }">{{ $t("macSuccess.price.buy") }}</a>
          <div class="pricing-hr"></div>
          <div class="pricing-info">
            <div>
              <Right /> <span>{{ $t("macSuccess.price.permanent.list[0]") }}</span>
            </div>
            <div v-for="(item, index) in data.permanent.list" :key="index">
              <Right /> <span>{{ item }}</span>
            </div>
          </div>
          <div v-if="onPermanentSale" class="popular-active-icon">
            {{ $t('store.card.salePopularNum') }}
            <span>{{ $t('store.card.salePopularOff') }}</span>
          </div>
          <div v-if="onPermanentSale" class="popular popular-off">
            {{ $t("macSuccess.price.mostActive") }}
          </div>
          <div v-else class="popular">
            <Star /> {{ $t("macSuccess.price.most") }}
          </div>
        </div>
      </div>
      <div class="short">
        <div class="short-border">
          <div class="pricing-nav">
            <div class="title">{{ $t("macSuccess.price.premium.title") }}</div>
            <div class="pricing-number pricing-number-other">
              <span class="icon">{{ $t("macSuccess.price.premium.priceIcon") }}</span>
              <span class="num">{{ $t("macSuccess.price.premium.priceNum") }}</span>
            </div>
            <div class="pricing-description">{{ $t("macSuccess.price.one") }}</div>
            <div class="pricing-tax">{{ $t("macSuccess.price.tax") }}</div>
            <a :href="data.premium.link" class="pricing-button">{{ $t("macSuccess.price.buy") }}</a>
            <div class="pricing-hr"></div>
            <div class="pricing-info">
              <div class="first-info">
                <Error />
                <span>{{ $t("macSuccess.price.premium.list[0]") }}</span>
                <div class="info-icon">
                  <Info />
                  <div class="tip premium-tip">{{ $t("macSuccess.price.premium.info") }}
                  </div>
                </div>
              </div>
              <div v-for="(item, index) in data.premium.list" :key="index">
                <Right /> <span>{{ item }}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
  <!-- <SchoolBanner :lang="$i18n.locale" :backTopShow="true" /> -->
</template>

<script setup lang='ts'>
import Error from '../assets/images/upDownload/error.svg?component'
import Right from '../assets/images/upDownload/right.svg?component'
import Star from '../assets/images/upDownload/star.svg?component'
import Info from '../assets/images/store/product/info.svg?component'
import StoreJack from '../assets/images/christmas/storeJack.svg?component'
// import SchoolBanner from '~/components/SchoolBanner.vue'
defineProps(['onPermanentSale', 'data'])

</script>

<style scoped lang="scss">
.pricing {
  background: rgba(255, 255, 255, 0.8);
  border-radius: 8px 8px 0px 0px;
  margin-top: -60px;
  padding-bottom: 80px;

  .description {
    max-width: 905px;
    margin: 0 auto;
    padding: 42px 0px 48px;
    text-align: center;
    font-size: 20px;
    line-height: 30px;
    color: #1D2023;

    span {
      color: #0097FF;
    }
  }

  .main {
    display: flex;
    justify-content: space-between;

    .short {
      width: 30%;
      min-width: 310px;
      padding-top: 36px;
      padding-bottom: 36px;

      .short-border {
        height: 100%;
        box-sizing: border-box;
        padding: 1px;
        border-radius: 18px;
        background-image: -webkit-linear-gradient(0deg, #253E5C4D, #253E5C4D);
      }

      .pricing-nav {
        background: #FFFFFF;
        border-radius: 16px;
        height: 100%;
        text-align: center;

        .title {
          padding-top: 54px;
          padding-bottom: 28px;
          text-align: center;
          font-weight: 700;
          font-size: 20px;
          line-height: 23px;
          color: #1D2023;
        }

        .pricing-number {
          text-align: center;
          padding-bottom: 30px;

          .icon {
            font-weight: 700;
            font-size: 24px;
            line-height: 28px;
            color: #0097ff;
            vertical-align: top;
            margin-top: 10px;
            display: inline-block;
          }

          .num {
            font-weight: 700;
            font-size: 72px;
            line-height: 83px;
            color: #0097ff;
          }
        }

        .pricing-number-other {
          padding-bottom: 8px;
        }

        .pricing-description {
          font-size: 14px;
          line-height: 16px;
          text-align: center;
          padding-bottom: 10px;
        }

        .pricing-tax {
          font-size: 15px;
          font-weight: 700;
          line-height: 20px;
          text-align: center;
          padding-bottom: 20px;
          color: #999;
        }

        .pricing-button {
          display: inline-block;
          text-align: center;
          // background: linear-gradient(127.63deg, #0097ff 15.23%, #0070ff 96.95%);
          color: #0097FF;
          border: 1px solid #0097FF;
          border-radius: 30.3808px;
          margin: 0 auto;
          margin-bottom: 30px;
          width: 75%;
          font-weight: 700;
          font-size: 20px;
          line-height: 60px;

          &:hover {
            background: linear-gradient(90.36deg, #3185E0 20.19%, #05AFF8 88.6%);
            color: #FFFFFF;
          }

          &:hover>.pricing-nav {
            border: 1px solid #0097FF;
            box-shadow: 0px 11px 28px rgba(0, 104, 176, 0.13);
          }
        }

        .pricing-hr {
          margin: 0 21px;
          border-top: 1px solid #EBEBEA;
        }

        .pricing-info {
          display: inline-block;
          padding-top: 10px;
          text-align: left;

          div {
            margin-top: 20px;
            vertical-align: middle;

            svg {
              vertical-align: middle;
              width: 16px;
              height: 16px;
            }

            span {
              display: inline-block;
              margin-left: 16px;
            }
          }

          .first-info {
            font-size: 18px;
            font-weight: 700;
            line-height: 21px;
            color: #565656;
            display: flex;
            align-items: center;

            .info-icon {
              margin-left: 7px;
              margin-top: 0px;
              padding: 0;
              cursor: pointer;
              position: relative;
              display: flex;
              align-items: center;

              &:hover .tip {
                display: block;
              }
            }

            .tip {
              display: none;
              position: absolute;
              z-index: 2;
              top: 18px;
              right: -240px;
              width: 240px;
              padding: 8px 12px;
              background-color: #36383B;
              color: #FFF;
              border-radius: 4px;
              font-size: 14px;
              font-weight: 400;
              line-height: 21px;
              text-align: left;
            }

            .premium-tip {
              margin-top: 14px;
              right: -20px;
            }
          }
        }
      }
    }

    .long {
      width: 32.5%;
      min-width: 310px;
      margin: 0px 10px;
      box-sizing: border-box;
      border-radius: 18px;
      padding: 2px;
      background-image: -webkit-linear-gradient(0deg, #238CFF, #23BDFF);
      box-shadow: 0px 11px 28px rgba(0, 104, 176, 0.13);

      .pricing-nav {
        background: #FFFFFF;
        border-radius: 16px;
        text-align: center;
        position: relative;

        .title {
          padding-top: 69px;
          padding-bottom: 28px;
          text-align: center;
          font-weight: 700;
          font-size: 20px;
          line-height: 23px;
          color: #1D2023;
          // color: #891900;
        }

        .pricing-number {
          text-align: center;
          padding-bottom: 30px;
          color: #0097ff;

          .icon {
            font-weight: 700;
            font-size: 24px;
            line-height: 28px;
            vertical-align: top;
            margin-top: 10px;
            display: inline-block;
          }

          .num {
            font-weight: 700;
            font-size: 72px;
            line-height: 83px;
          }
        }

        .pricing-off {
          color: #38DEE8;
        }

        .pricing-number-other {
          padding-bottom: 8px;
        }

        .discountUnder {
          color: #999;
          font-size: 13px;
          line-height: 15.1px;
          text-decoration: line-through;
        }

        .pricing-description {
          font-size: 14px;
          line-height: 16px;
          text-align: center;
          padding-bottom: 10px;
        }

        .pricing-tax {
          font-size: 15px;
          font-weight: 700;
          line-height: 20px;
          text-align: center;
          padding-bottom: 20px;
          color: #999;
        }

        .pricing-button {
          display: inline-block;
          text-align: center;
          border: none;
          border-radius: 30.3808px;
          margin: 0 auto;
          margin-bottom: 30px;
          width: 75%;
          font-weight: 700;
          font-size: 20px;
          line-height: 60px;
          color: #FFFFFF;
          background: linear-gradient(90.36deg, #238CFF 20.19%, #23BDFF 88.6%);

          // background: linear-gradient(275.06deg, #FFBC50 9.23%, #FF5A96 111.96%);
          &:hover {
            opacity: .8;
          }
        }

        .pricing-button-off {
          background: #38DEE8;
        }

        .pricing-hr {
          margin: 0 36px;
          border-top: 1px solid #EBEBEA;
        }

        .pricing-info {
          display: inline-block;
          padding-top: 10px;
          padding-bottom: 60px;
          text-align: left;

          div {
            margin-top: 20px;
            vertical-align: middle;

            svg {
              vertical-align: middle;
              width: 16px;
              height: 16px;
            }

            span {
              display: inline-block;
              margin-left: 16px;
            }
          }

          div:first-child {
            font-weight: 700;
            color: #238CFF;
          }
        }
      }

      .popular {
        position: absolute;
        top: -2px;
        left: 16px;
        width: 210px;
        height: 40px;
        background: url('~/assets/images/upDownload/popular.png') center center/cover no-repeat;
        display: flex;
        align-items: center;
        justify-content: center;
        font-family: Helvetica;
        font-size: 20px;
        font-weight: 700;
        line-height: 40px;
        color: #fff;

        svg {
          margin-right: 5px;
          margin-bottom: 5px;
        }
      }

      .popular-off {
        font-size: 16px;
        background: url('/images/summer/popular_active.png') center center/cover no-repeat;

        svg {
          margin-right: 8px;
        }
      }

      .popular-active-icon {
        position: absolute;
        z-index: 10;
        right: -19px;
        top: -30px;
        width: 60px;
        height: 62px;
        font-size: 16px;
        font-weight: 700;
        line-height: 16px;
        color: #fff;
        display: flex;
        flex-direction: column;
        justify-content: center;
        align-items: center;
        background: url('/images/spring/off_bg.png') center center/100% no-repeat;

        span {
          font-size: 10px;
          line-height: 13px;
        }
      }
    }

    .long-off {
      background-image: linear-gradient(180deg, #38DEE8 100%, #DAFDFF 100%);
      background-image: -webkit-linear-gradient(180deg, #38DEE8 100%, #DAFDFF 100%);
    }
  }
}

@media screen and (min-width: 1500px) {
  .pricing {
    padding: 0 80px 80px 80px;
    max-width: 1400px;
  }
}
</style>
