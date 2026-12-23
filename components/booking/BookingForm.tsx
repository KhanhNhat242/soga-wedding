'use client'

import { useEffect, useState, useTransition } from 'react'
import { Checkbox, DatePicker, Form, Input, Select } from 'antd'
import type { Dayjs } from 'dayjs'
import dayjs from 'dayjs'
import { submitBooking, type BookingInput } from '@/app/actions/booking'
import { BOOKING_EVENT, CONCEPTS, CONSENT_ERROR, CONSENT_LABEL, NEEDS, isValidVnPhone, type BookingPrefill, type Concept, type Need } from '@/lib/booking'
import { siteConfig } from '@/lib/site-config'
import { nb } from '@/lib/text'
import { buttonPrimary, buttonGhost } from '@/components/ui/button-styles'
import { ArrowRight } from '@/components/ui/icons'

type Values = {
  name: string
  phone: string
  need?: Need
  concept?: Concept
  appointmentDate?: Dayjs
  weddingDate?: Dayjs
  note?: string
  consent?: boolean
  website?: string
}

const DATE_FORMAT = 'DD/MM/YYYY'

/** F1 — form đặt lịch tư vấn / hẹn thử váy (REQUIREMENTS mục 8.1). */
export function BookingForm() {
  const [form] = Form.useForm<Values>()
  const [pending, startTransition] = useTransition()
  const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle')
  const [errorMessage, setErrorMessage] = useState('')

  // Nhận yêu cầu điền sẵn từ các nút "Đặt lịch concept này", "Nhận tư vấn"...
  useEffect(() => {
    const onPrefill = (e: Event) => {
      const { need, concept } = (e as CustomEvent<BookingPrefill>).detail ?? {}
      setStatus('idle')
      form.setFieldsValue({ ...(need ? { need } : {}), ...(concept ? { concept } : {}) })
    }
    window.addEventListener(BOOKING_EVENT, onPrefill)
    return () => window.removeEventListener(BOOKING_EVENT, onPrefill)
  }, [form])

  const onFinish = (values: Values) => {
    const payload: BookingInput = {
      name: values.name,
      phone: values.phone,
      need: values.need ?? '',
      concept: values.concept,
      appointmentDate: values.appointmentDate?.format('YYYY-MM-DD'),
      weddingDate: values.weddingDate?.format('YYYY-MM-DD'),
      note: values.note,
      consent: values.consent === true,
      website: values.website,
    }
    startTransition(async () => {
      const result = await submitBooking(payload)
      if (result.ok) {
        setStatus('success')
        form.resetFields()
        return
      }
      setStatus('error')
      setErrorMessage(result.message)
      if (result.fieldErrors) {
        form.setFields(
          Object.entries(result.fieldErrors).map(([name, error]) => ({ name: name as keyof Values, errors: [error] })),
        )
      }
    })
  }

  if (status === 'success') {
    return (
      <div role="status" className="lightbox-fade border-y border-ink/15 py-12 lg:py-16">
        <p className="eyebrow">Đã nhận thông tin</p>
        <p className="mt-4 font-serif text-[2rem] leading-tight font-light lg:text-[2.4rem]">
          Cảm ơn bạn. SOGA sẽ liên hệ bạn trong thời gian sớm&nbsp;nhất.
        </p>
        <button type="button" onClick={() => setStatus('idle')} className={`${buttonGhost} mt-8`}>
          Gửi yêu cầu khác
        </button>
      </div>
    )
  }

  return (
    <Form<Values>
      form={form}
      layout="vertical"
      requiredMark={false}
      onFinish={onFinish}
      disabled={pending}
      className="soga-form"
      validateTrigger={['onBlur', 'onSubmit']}
    >
      <div className="grid gap-x-8 sm:grid-cols-2">
        <Form.Item<Values>
          label="Họ và tên *"
          name="name"
          rules={[
            { required: true, whitespace: true, message: 'Vui lòng nhập họ và tên.' },
            { min: 2, max: 80, message: 'Họ và tên từ 2–80 ký tự.' },
          ]}
        >
          <Input variant="underlined" placeholder="Họ và tên của bạn" autoComplete="name" />
        </Form.Item>

        <Form.Item<Values>
          label="Số điện thoại / Zalo *"
          name="phone"
          rules={[
            { required: true, message: 'Vui lòng nhập số điện thoại.' },
            {
              validator: (_, v: string | undefined) =>
                !v || isValidVnPhone(v) ? Promise.resolve() : Promise.reject(new Error('Số điện thoại gồm 10 số, bắt đầu bằng 0.')),
            },
          ]}
        >
          <Input variant="underlined" placeholder="09xx xxx xxx" inputMode="tel" autoComplete="tel" />
        </Form.Item>

        <Form.Item<Values> label="Nhu cầu *" name="need" rules={[{ required: true, message: 'Vui lòng chọn nhu cầu.' }]}>
          <Select
            variant="underlined"
            placeholder="Chọn nhu cầu"
            options={NEEDS.map((n) => ({ value: n, label: n }))}
          />
        </Form.Item>

        <Form.Item<Values> label="Concept quan tâm" name="concept">
          <Select
            variant="underlined"
            placeholder="Lilac In Dreams, Concrete Silence…"
            allowClear
            options={CONCEPTS.map((c) => ({ value: c, label: c }))}
          />
        </Form.Item>

        <Form.Item<Values> label="Ngày hẹn mong muốn" name="appointmentDate">
          <DatePicker
            variant="underlined"
            className="w-full"
            format={DATE_FORMAT}
            placeholder="Chọn ngày hẹn"
            disabledDate={(d) => d.isBefore(dayjs().startOf('day'))}
            inputReadOnly
          />
        </Form.Item>

        <Form.Item<Values> label="Ngày cưới dự kiến" name="weddingDate">
          <DatePicker
            variant="underlined"
            className="w-full"
            format={DATE_FORMAT}
            placeholder="Chọn ngày cưới"
            disabledDate={(d) => d.isBefore(dayjs().startOf('day'))}
            inputReadOnly
          />
        </Form.Item>
      </div>

      <Form.Item<Values> label="Ghi chú" name="note" rules={[{ max: 1000, message: 'Ghi chú tối đa 1000 ký tự.' }]}>
        <Input.TextArea variant="underlined" autoSize={{ minRows: 2, maxRows: 5 }} placeholder="Phong cách bạn thích, số người đi cùng…" />
      </Form.Item>

      <Form.Item<Values>
        name="consent"
        valuePropName="checked"
        validateTrigger={['onChange', 'onSubmit']}
        rules={[
          {
            validator: (_, v: boolean | undefined) =>
              v ? Promise.resolve() : Promise.reject(new Error(CONSENT_ERROR)),
          },
        ]}
      >
        <Checkbox className="text-[0.9rem] leading-[1.6]">{nb(`${CONSENT_LABEL} *`)}</Checkbox>
      </Form.Item>

      {/* Honeypot chống spam — ẩn với người dùng thật */}
      <div aria-hidden className="pointer-events-none absolute -left-[9999px] h-0 overflow-hidden">
        <Form.Item<Values> name="website" noStyle>
          <Input tabIndex={-1} autoComplete="off" />
        </Form.Item>
      </div>

      {status === 'error' ? (
        <p role="alert" className="mb-5 text-sm text-[#8a3b33]">
          {errorMessage}
        </p>
      ) : null}

      <div className="mt-2 flex flex-col gap-5 sm:flex-row sm:items-center sm:gap-8">
        <button type="submit" disabled={pending} className={`${buttonPrimary} w-full disabled:opacity-60 sm:w-auto`}>
          {pending ? 'Đang gửi…' : 'Gửi yêu cầu đặt lịch'}
          {pending ? null : <ArrowRight className="h-3.5 w-3.5 transition-transform duration-500 group-hover:translate-x-1" />}
        </button>
        <p className="text-[0.85rem] text-cement-deep">
          Hoặc gọi{' '}
          <a href={siteConfig.phone.tel} className="text-ink underline decoration-cement-light underline-offset-4">
            {siteConfig.phone.display}
          </a>
        </p>
      </div>
    </Form>
  )
}
