/**
 * Supabase keeps one channel per room code. Opening a room again while the old one is
 * still closing must not end with the new game on a closed connection.
 */
type Cb = (status: string) => void;
class FakeChannel {
  cb?: Cb;
  closed = false;
  sent: string[] = [];
  constructor(public topic: string) {}
  on() {
    return this;
  }
  subscribe(cb: Cb) {
    if (this.cb) return this; // like the real one: a second subscribe does nothing
    this.cb = cb;
    setTimeout(() => !this.closed && cb('SUBSCRIBED'), 50);
    return this;
  }
  send(m: { event: string }) {
    if (!this.closed) this.sent.push(m.event);
    return Promise.resolve('ok');
  }
}
const mockMade: FakeChannel[] = [];
let mockOpen: FakeChannel[] = [];
const mockClient = {
  channel(topic: string) {
    const old = mockOpen.find((c) => c.topic === topic);
    if (old) return old;
    const c = new FakeChannel(topic);
    mockOpen.push(c);
    mockMade.push(c);
    return c;
  },
  removeChannel(c: FakeChannel) {
    return new Promise((r) =>
      setTimeout(() => {
        c.closed = true;
        mockOpen = mockOpen.filter((x) => x.topic !== c.topic);
        c.cb?.('CLOSED');
        r('ok');
      }, 40),
    );
  },
};
jest.mock('@supabase/supabase-js', () => ({ createClient: () => mockClient }));
jest.mock('@react-native-async-storage/async-storage', () => ({}));
jest.mock('react-native', () => ({ Platform: { OS: 'web' }, AppState: { addEventListener: () => {} } }));

process.env.EXPO_PUBLIC_SUPABASE_URL = 'https://example.test';
process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY = 'key';
// eslint-disable-next-line @typescript-eslint/no-require-imports
const { createSupabaseTransport } = require('../supabase') as typeof import('../supabase');
// eslint-disable-next-line @typescript-eslint/no-require-imports
const { onOnlineStatus } = require('../status') as typeof import('../status');

const join = { action: { type: 'ping' as const }, from: 'me' };
let online = false;
onOnlineStatus((o) => (online = o));

beforeEach(() => {
  jest.useFakeTimers();
  mockMade.length = 0;
  mockOpen = [];
});
afterEach(() => jest.useRealTimers());

test('joining the same room twice ends on a live connection that delivers', async () => {
  const first = createSupabaseTransport('ABCD');
  first.sendAction(join);
  const second = createSupabaseTransport('ABCD');
  second.sendAction(join);
  setTimeout(() => first.close(), 300);
  await jest.advanceTimersByTimeAsync(2000);
  expect(online).toBe(true);
  expect(mockMade).toHaveLength(2);
  expect(mockMade[1].closed).toBe(false);
  expect(mockMade[1].sent).toEqual(['action']);
  second.close();
  await jest.advanceTimersByTimeAsync(2000);
  expect(online).toBe(false);
  expect(mockOpen).toHaveLength(0);
});

test('a connection closed by the server is opened again', async () => {
  const t = createSupabaseTransport('WXYZ');
  await jest.advanceTimersByTimeAsync(100);
  await Promise.all([mockClient.removeChannel(mockMade[0]), jest.advanceTimersByTimeAsync(2000)]);
  expect(online).toBe(true);
  expect(mockMade).toHaveLength(2);
  t.close();
  await jest.advanceTimersByTimeAsync(100);
  expect(online).toBe(false);
});
