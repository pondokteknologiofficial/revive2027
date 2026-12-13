export interface SurveySubmitPayload {
  sheetName: 'Alumni Pra-Event' | 'Riset Audiens Baru'
  timestamp: string
  headers: string[]
  row: string[]
}

/**
 * Tempel URL Web App Google Apps Script (1 Spreadsheet dengan 2 tab otomatis:
 * "Alumni Pra-Event" & "Riset Audiens Baru") di sini setelah di-deploy.
 */
export const SURVEY_ENDPOINT =
  'https://script.google.com/macros/s/AKfycbzl5h2GCHZB3z_HAdRLnR5HfcRmIvtWWRjQjwp3_d66KVJcq2S8HrQGUGn9Zcw-67Vmxw/exec'

export async function submitSurveyToSheets(payload: SurveySubmitPayload): Promise<'sheets' | 'local'> {
  const endpoint = SURVEY_ENDPOINT.trim()
  if (!endpoint) {
    return 'local'
  }

  const bodyText = JSON.stringify(payload)
  const sendPromise = fetch(endpoint, {
    method: 'POST',
    mode: 'no-cors',
    keepalive: true,
    headers: { 'Content-Type': 'text/plain;charset=utf-8' },
    body: bodyText,
  })

  sendPromise.catch(() => {
    if (typeof navigator !== 'undefined' && typeof navigator.sendBeacon === 'function') {
      navigator.sendBeacon(endpoint, bodyText)
    }
  })

  await Promise.race([
    sendPromise,
    new Promise<void>((resolve) => window.setTimeout(resolve, 350)),
  ])

  return 'sheets'
}
