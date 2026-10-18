import { useState } from 'preact/hooks'
import { toUnicode } from './converter'

const ORIGINAL_URL = 'https://ucsc.cmb.ac.lk/ltrl/services/feconverter/?maps=s_k-u.xml'
const ARCHIVE_URL =
  'https://web.archive.org/web/20150208061332/http://www.ucsc.cmb.ac.lk/ltrl/services/feconverter/??maps=s_k-u.xml'

export function App() {
  const [legacy, setLegacy] = useState('')
  const [unicode, setUnicode] = useState('')
  const [copyLabel, setCopyLabel] = useState('Copy')

  function update(value: string) {
    setLegacy(value)
    setUnicode(toUnicode(value))
  }

  function reset() {
    update('')
    setCopyLabel('Copy')
  }

  async function copy() {
    if (!unicode) {
      return
    }

    try {
      await navigator.clipboard.writeText(unicode)
      setCopyLabel('Copied')
      setTimeout(() => setCopyLabel('Copy'), 1500)
    } catch {
      setCopyLabel('Copy failed')
      setTimeout(() => setCopyLabel('Copy'), 1500)
    }
  }

  return (
    <div>
      <table width="600" style={{ marginLeft: 'auto', marginRight: 'auto' }}>
        <tbody>
          <tr>
            <td>
              <form name="txtBox" onSubmit={(event) => event.preventDefault()}>
                <br />
                <br />
                <span class="TableText">
                  kaputadotcom (<span style={{ fontFamily: 'kaputadotcom' }}>kpRt`@d`t|@k`m|</span>)
                </span>
                <br />
                <textarea
                  name="box1"
                  rows={7}
                  spellcheck={false}
                  autoFocus
                  class="box1"
                  value={legacy}
                  onInput={(event) => update(event.currentTarget.value)}
                />
                <br />
                <input
                  type="button"
                  value="Reset"
                  class="action"
                  onClick={reset}
                />
                <br />
                <span class="TableText">
                  Unicode (<span style={{ fontFamily: 'Potha, Noto Sans Sinhala, Iskoola Pota, sans-serif' }}>යුනිකෝඩ්</span>)
                </span>
                <br />
                <textarea
                  name="box2"
                  rows={7}
                  spellcheck={true}
                  class="box2"
                  value={unicode}
                  onInput={(event) => setUnicode(event.currentTarget.value)}
                />
                <br />
                <input
                  type="button"
                  value={copyLabel}
                  class="action"
                  onClick={copy}
                />
              </form>
              <hr />
              <div style={{ textAlign: 'center' }}>
                <span class="p">
                  © 2011 Language Technology Research Laboratory - University of Colombo School of
                  Computing
                </span>
                <br />
                <span class="p" style={{ color: 'red' }}>
                  Best viewed with Internet Explorer 5.x or higher in 1024 x 768 resolution.
                </span>
                <br />
                <span class="p">
                  The original service is currently offline, so this is an independent redeployment
                  that keeps the converter available. View the{' '}
                  <a href={ORIGINAL_URL} rel="noreferrer">
                    original
                  </a>{' '}
                  or its{' '}
                  <a href={ARCHIVE_URL} rel="noreferrer">
                    archived copy
                  </a>
                  .
                </span>
              </div>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  )
}
