/** Consumer-side request preservation and cancellation, independent of any viewer. */
import { expect, it, vi } from 'vitest'
import type { SessionId } from '@deepseek-ai/dsh-session/types'
import { ResourceLinksRuntime, type Gateway } from '../src/client/runtime.ts'
import { Config } from '../src/index.ts'

function fixture() {
  const resolve = vi.fn<Gateway['resolve']>().mockResolvedValue({ path: '/outside/a.ts', name: 'a.ts', kind: 'file' })
  const openFile = vi.fn<Gateway['openFile']>().mockResolvedValue(undefined)
  const gateway: Gateway = {
    cwd: () => '/workspace', knownSession: () => true,
    resolveMany: async () => [], resolve, openFile, openSession: vi.fn(),
  }
  const runtime = new ResourceLinksRuntime(gateway, Config({}))
  return { runtime, resolve, openFile, gateway, session: 'source' as SessionId }
}

it('keeps canonical paths, selection and confirmed kind without viewer knowledge', async () => {
  const f = fixture()
  try {
    await f.runtime.open(f.session, 'a.ts:12:3')
    expect(f.resolve).toHaveBeenCalledWith(f.session, 'a.ts', expect.any(AbortSignal))
    expect(f.openFile).toHaveBeenCalledWith(f.session, '/outside/a.ts', expect.any(AbortSignal), { line: 12, column: 3 }, 'file')
    f.resolve.mockResolvedValueOnce({ path: '/outside', name: 'outside', kind: 'directory' })
    await f.runtime.open(f.session, '/outside:12')
    expect(f.openFile).toHaveBeenLastCalledWith(f.session, '/outside', expect.any(AbortSignal), undefined, 'directory')
  } finally { await f.runtime.dispose() }
})

it('does not open after caller cancellation while metadata is settling', async () => {
  const f = fixture()
  const controller = new AbortController()
  f.resolve.mockImplementationOnce(async (_session, _path, signal) => {
    controller.abort()
    expect(signal.aborted).toBe(true)
    return { path: '/outside/a.ts', name: 'a.ts', kind: 'file' }
  })
  try {
    await expect(f.runtime.open(f.session, 'a.ts', controller.signal)).rejects.toMatchObject({ name: 'AbortError' })
    expect(f.openFile).not.toHaveBeenCalled()
  } finally { await f.runtime.dispose() }
})

it('preserves an accepted opener failure and keeps explicit Session navigation metadata-free', async () => {
  const f = fixture()
  const failure = new Error('consumer refused')
  f.openFile.mockRejectedValueOnce(failure)
  try {
    await expect(f.runtime.open(f.session, 'a.ts')).rejects.toBe(failure)
    expect(f.openFile).toHaveBeenCalledTimes(1)
    await f.runtime.open(f.session, 'dsh-session:destination')
    expect(f.gateway.openSession).toHaveBeenCalledWith('destination')
    expect(f.resolve).toHaveBeenCalledTimes(1)
  } finally { await f.runtime.dispose() }
})

it('keeps explicit Session links when automatic filesystem discovery is disabled', async () => {
  const f = fixture()
  try {
    expect(await f.runtime.resolve(f.session, 'a.ts', 'inline-code')).toEqual([])
    expect(await f.runtime.resolve(f.session, 'dsh-session:destination', 'target'))
      .toEqual([{ start: 0, end: 23, target: 'dsh-session:destination' }])
    expect(f.resolve).not.toHaveBeenCalled()
  } finally { await f.runtime.dispose() }
})
