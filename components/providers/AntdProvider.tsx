'use client'

import { ConfigProvider } from 'antd'
import viVN from 'antd/locale/vi_VN'
import dayjs from 'dayjs'
import 'dayjs/locale/vi'
import type { ReactNode } from 'react'

dayjs.locale('vi')

/** antd chỉ dùng cho form, theme theo token Quiet Luxury để không lộ màu xanh mặc định (RULES R5). */
export function AntdProvider({ children }: { children: ReactNode }) {
  return (
    <ConfigProvider
      locale={viVN}
      theme={{
        token: {
          colorPrimary: '#111111',
          colorText: '#111111',
          colorTextPlaceholder: '#66645f',
          colorTextDescription: '#66645f',
          colorBorder: '#8e8c87', // viền input ≥ 3:1 trên paper (REQUIREMENTS mục 7)
          colorBgContainer: 'transparent',
          colorBgElevated: '#ffffff',
          colorError: '#8a3b33',
          colorLink: '#111111',
          controlItemBgActive: '#ede6da',
          controlItemBgHover: '#faf8f3',
          borderRadius: 2,
          borderRadiusLG: 2,
          borderRadiusSM: 2,
          controlHeight: 46,
          fontFamily: 'var(--font-be-vietnam), system-ui, sans-serif',
          fontSize: 15,
          boxShadowSecondary: '0 12px 32px rgba(17,17,17,0.08)',
        },
        components: {
          Form: { labelColor: '#66645f', labelFontSize: 12, verticalLabelPadding: '0 0 2px' },
          Select: { optionSelectedBg: '#ede6da', optionSelectedFontWeight: 400 },
          DatePicker: { cellActiveWithRangeBg: '#ede6da' },
        },
      }}
    >
      {children}
    </ConfigProvider>
  )
}
