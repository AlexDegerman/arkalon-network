'use server'

import { redirect } from 'next/navigation'
import { revalidatePath } from 'next/cache'
import {
  checkAdminKey,
  isFeedbackAdmin,
  setAdminCookie
} from '@/lib/feedbackAdmin'
import { addDevReply, cleanFeedbackBody, closeThread } from '@/lib/feedback'

const CLOSE_NOTE = 'Thanks, noted.'

function parseThreadNumber(value: FormDataEntryValue | null): number | null {
  const number = Number(value)
  return Number.isInteger(number) && number > 0 ? number : null
}

export async function adminLoginAction(formData: FormData): Promise<void> {
  const number = parseThreadNumber(formData.get('number'))
  const path = number ? `/admin/feedback/${number}` : '/'
  if (!checkAdminKey(formData.get('key'))) {
    redirect(number ? `${path}?denied=1` : path)
  }
  await setAdminCookie()
  redirect(path)
}

export async function adminReplyAction(formData: FormData): Promise<void> {
  if (!(await isFeedbackAdmin())) return
  const number = parseThreadNumber(formData.get('number'))
  const body = cleanFeedbackBody(formData.get('body'))
  if (!number || !body) return
  await addDevReply(number, body)
  revalidatePath(`/admin/feedback/${number}`)
}

export async function adminCloseAction(formData: FormData): Promise<void> {
  if (!(await isFeedbackAdmin())) return
  const number = parseThreadNumber(formData.get('number'))
  if (!number) return
  if (formData.get('withNote') === '1') {
    await addDevReply(number, CLOSE_NOTE)
  }
  await closeThread(number)
  revalidatePath(`/admin/feedback/${number}`)
}
