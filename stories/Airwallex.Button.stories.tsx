import { Meta, StoryObj } from '@storybook/react';
import React from 'react';
import Airwallex from '../components/Airwallex';
import { AirwallexButtonRef } from '../components/Airwallex/interface';
import { PAYPAL_URL } from './common';

const metaButton: Meta<typeof Airwallex.Button> = {
  title: 'Components/Airwallex/Button',
  component: Airwallex.Button,
  tags: ['autodocs'],
};

export default metaButton;

type StoryButton = StoryObj<typeof Airwallex.Button>;

export const AirwallexH5: StoryButton = {
  name: '基础｜内嵌｜createOrder 获取凭证｜Popup',
  args: {
    payMode: 'embedded',
    displayType: 'popup',
    createOrder: async () => {
      return {
        type: 'fullFeaturedCard',
        initOptions: {
          env: 'demo',
          locale: 'en',
        },
        options: {
          currency: 'USD',
          intent: {
            id: 'test_id',
            client_secret: 'test_client_secret',
          },
          client_secret: 'test_client_secret',
        },
        onSuccess: () => {
          // 支付成功后跳转的页面
          window.location.replace(PAYPAL_URL);
        },
        onError: () => {},
      };
    },
  },
};

export const AirwallexPc: StoryButton = {
  name: '基础｜内嵌｜直接传入凭证｜Modal',
  args: {
    payMode: 'embedded',
    displayType: 'modal',
    modalProps: {
      airwallexProps: {
        type: 'fullFeaturedCard',
        initOptions: {
          env: 'demo',
          locale: 'en',
        },
        options: {
          currency: 'USD',
          intent: {
            id: 'test_id',
            client_secret: 'test_client_secret',
          },
          client_secret: 'test_client_secret',
        },
        onSuccess: () => {
          // 支付成功后跳转的页面
          window.location.replace(PAYPAL_URL);
        },
        onError: () => {},
      },
    },
  },
};

export const AirwallexH5Redirect: StoryButton = {
  name: '基础｜跳转｜createOrder 获取链接',
  args: {
    payMode: 'redirect',
    createOrder: async () => {
      return {
        airwallexUrl: PAYPAL_URL,
      };
    },
  },
};

export const AirwallexPcRedirect: StoryButton = {
  name: '基础｜跳转｜直接传入链接',
  args: {
    payMode: 'redirect',
    airwallexUrl: PAYPAL_URL,
  },
};

export const AirwallexButtonWithRef: StoryButton = {
  name: '基础｜ref 手动打开内嵌收银台',
  render: (args) => <AirwallexButtonWithRefExample {...args} />,
  args: {
    createOrder: async () => {
      return {
        type: 'fullFeaturedCard',
        initOptions: {
          env: 'demo',
          locale: 'en',
        },
        options: {
          currency: 'USD',
          intent: {
            id: 'test_id',
            client_secret: 'test_client_secret',
          },
          client_secret: 'test_client_secret',
        },
        onSuccess: () => {},
        onError: () => {},
      };
    },
  },
};

import { makeButtonStory } from './_shared/buttonScenarios';

export const CoverageDirectParameters = {
  ...makeButtonStory('Airwallex', 'direct', 'redirect'),
  name: '参数｜直接传入跳转链接',
  tags: ['sdk-test'],
  play: makeButtonStory('Airwallex', 'direct', 'redirect').play,
};

export const CoverageAsyncCreateOrder = {
  ...makeButtonStory('Airwallex', 'create', 'redirect'),
  name: '参数｜createOrder 获取跳转链接',
  tags: ['sdk-test'],
  play: makeButtonStory('Airwallex', 'create', 'redirect').play,
};

export const CoverageDisabledState = {
  ...makeButtonStory('Airwallex', 'disabled', 'redirect'),
  name: '状态｜disabled 禁止触发支付',
  tags: ['sdk-test'],
  play: makeButtonStory('Airwallex', 'disabled', 'redirect').play,
};

export const CoverageLoadingState = {
  ...makeButtonStory('Airwallex', 'loading', 'redirect'),
  name: '状态｜外部 loading 禁止触发支付',
  tags: ['sdk-test'],
  play: makeButtonStory('Airwallex', 'loading', 'redirect').play,
};

export const CoverageKeyboardActivation = {
  ...makeButtonStory('Airwallex', 'keyboard', 'redirect'),
  name: '交互｜键盘触发支付按钮',
  tags: ['sdk-test'],
  play: makeButtonStory('Airwallex', 'keyboard', 'redirect').play,
};

export const CoverageCustomButtonContent = {
  ...makeButtonStory('Airwallex', 'custom', 'redirect'),
  name: '展示｜自定义按钮内容与样式',
  tags: ['sdk-test'],
  play: makeButtonStory('Airwallex', 'custom', 'redirect').play,
};

export const CoverageEmptyParameters = {
  ...makeButtonStory('Airwallex', 'empty', 'redirect'),
  name: '边界｜缺少支付参数不打开界面',
  tags: ['sdk-test'],
  play: makeButtonStory('Airwallex', 'empty', 'redirect').play,
};

export const CoverageNativeButtonRef = {
  ...makeButtonStory('Airwallex', 'nativeRef', 'redirect'),
  name: '交互｜ref 获取原生按钮',
  tags: ['sdk-test'],
  play: makeButtonStory('Airwallex', 'nativeRef', 'redirect').play,
};

export const ManagedSlowOrder = {
  ...makeButtonStory('Airwallex', 'slow', 'redirect'),
  name: '异步｜受管理下单慢响应与重复点击锁',
  tags: ['sdk-test'],
  play: makeButtonStory('Airwallex', 'slow', 'redirect').play,
};

export const CancelLateOrder = {
  ...makeButtonStory('Airwallex', 'cancel', 'redirect'),
  name: '取消｜忽略取消后返回的下单结果',
  tags: ['sdk-test'],
  play: makeButtonStory('Airwallex', 'cancel', 'redirect').play,
};

export const UnmountLateOrder = {
  ...makeButtonStory('Airwallex', 'unmount', 'redirect'),
  name: '资源｜忽略卸载后返回的下单结果',
  tags: ['sdk-test'],
  play: makeButtonStory('Airwallex', 'unmount', 'redirect').play,
};

export const FailureRetry = {
  ...makeButtonStory('Airwallex', 'failure', 'redirect'),
  name: '异常｜创建失败后重试',
  tags: ['sdk-test'],
  play: makeButtonStory('Airwallex', 'failure', 'redirect').play,
};

export const InvalidOrderResult = {
  ...makeButtonStory('Airwallex', 'invalid', 'redirect'),
  name: '边界｜拒绝无效的下单结果',
  tags: ['sdk-test'],
  play: makeButtonStory('Airwallex', 'invalid', 'redirect').play,
};

export const BeforePayStops = {
  ...makeButtonStory('Airwallex', 'before', 'redirect'),
  name: '校验｜beforePay 阻止创建订单',
  tags: ['sdk-test'],
  play: makeButtonStory('Airwallex', 'before', 'redirect').play,
};

export const NullOrderStops = {
  ...makeButtonStory('Airwallex', 'null', 'redirect'),
  name: '边界｜createOrder 返回 null 中止执行',
  tags: ['sdk-test'],
  play: makeButtonStory('Airwallex', 'null', 'redirect').play,
};

export const PreventDefaultStops = {
  ...makeButtonStory('Airwallex', 'prevent', 'redirect'),
  name: '交互｜preventDefault 阻止支付',
  tags: ['sdk-test'],
  play: makeButtonStory('Airwallex', 'prevent', 'redirect').play,
};

export const RefOpen = {
  ...makeButtonStory('Airwallex', 'ref', 'redirect'),
  name: '交互｜ref 打开与关闭支付界面',
  tags: ['sdk-test'],
  play: makeButtonStory('Airwallex', 'ref', 'redirect').play,
};

export const ModalDirect = {
  ...makeButtonStory('Airwallex', 'direct', 'modal'),
  name: '内嵌｜直接传入凭证｜Modal',
  tags: ['sdk-test'],
  play: makeButtonStory('Airwallex', 'direct', 'modal').play,
};

export const ModalCreate = {
  ...makeButtonStory('Airwallex', 'create', 'modal'),
  name: '内嵌｜createOrder 获取凭证｜Modal',
  tags: ['sdk-test'],
  play: makeButtonStory('Airwallex', 'create', 'modal').play,
};

export const ModalRef = {
  ...makeButtonStory('Airwallex', 'ref', 'modal'),
  name: '内嵌｜ref 手动打开｜Modal',
  tags: ['sdk-test'],
  play: makeButtonStory('Airwallex', 'ref', 'modal').play,
};

export const PopupDirect = {
  ...makeButtonStory('Airwallex', 'direct', 'popup'),
  name: '内嵌｜直接传入凭证｜Popup',
  tags: ['sdk-test'],
  play: makeButtonStory('Airwallex', 'direct', 'popup').play,
};

export const PopupCreate = {
  ...makeButtonStory('Airwallex', 'create', 'popup'),
  name: '内嵌｜createOrder 获取凭证｜Popup',
  tags: ['sdk-test'],
  play: makeButtonStory('Airwallex', 'create', 'popup').play,
};

export const PopupRef = {
  ...makeButtonStory('Airwallex', 'ref', 'popup'),
  name: '内嵌｜ref 手动打开｜Popup',
  tags: ['sdk-test'],
  play: makeButtonStory('Airwallex', 'ref', 'popup').play,
};

const AirwallexButtonWithRefExample = (_args: any) => {
  const airwallexButtonRef = React.useRef<AirwallexButtonRef>(null);

  return (
    <div>
      <Airwallex.Button
        ref={airwallexButtonRef}
        payMode="embedded"
        displayType="modal"
        onClick={() =>
          airwallexButtonRef.current?.openModal({
            type: 'fullFeaturedCard',
            initOptions: {
              env: 'demo',
              locale: 'en',
            },
            options: {
              currency: 'USD',
              intent: {
                id: 'test_id',
                client_secret: 'test_client_secret',
              },
              client_secret: 'test_client_secret',
            },
            onSuccess: () => {},
            onError: () => {},
          })
        }
        modalProps={{
          retryButtonProps: {
            onClick: () => {
              airwallexButtonRef.current?.closeModal();
            },
          },
          finishButtonProps: {
            onClick: () => {
              airwallexButtonRef.current?.closeModal();
            },
          },
        }}
      >
        Ref Modal Airwallex
      </Airwallex.Button>
      <div style={{ marginTop: '16px' }}>
        <Airwallex.Button
          ref={airwallexButtonRef}
          payMode="embedded"
          displayType="popup"
          onClick={() =>
            airwallexButtonRef.current?.openPopup({
              type: 'fullFeaturedCard',
              initOptions: {
                env: 'demo',
                locale: 'en',
              },
              options: {
                currency: 'USD',
                intent: {
                  id: 'test_id',
                  client_secret: 'test_client_secret',
                },
                client_secret: 'test_client_secret',
              },
              onSuccess: () => {},
              onError: () => {},
            })
          }
          popupProps={{
            onClose: () => {
              airwallexButtonRef.current?.closePopup();
            },
          }}
        >
          Ref Popup Airwallex
        </Airwallex.Button>
      </div>
    </div>
  );
};
