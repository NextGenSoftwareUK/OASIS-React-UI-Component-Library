// @vitest-environment jsdom
import React, { act } from 'react';
import { createRoot } from 'react-dom/client';
import { afterEach, describe, expect, it, vi } from 'vitest';

vi.mock('@oasisomniverse/web4-api/messaging', () => {
  const state = { connection: 'offline', conversations: [], messages: {}, typing: {}, pendingCount: 0 };
  return {
    messagingFromClient: vi.fn(() => ({
      start: vi.fn(),
      dispose: vi.fn(),
      subscribe: vi.fn(() => () => {}),
      getState: () => state
    })),
    createMessagingView: vi.fn(() => ({ destroy: vi.fn() }))
  };
});

import { messagingFromClient } from '@oasisomniverse/web4-api/messaging';
import { OASISMessaging, useOASISMessaging } from '../src/components/common/OASISMessaging';
import { OASISChatWidget } from '../src/components/common/OASISChatWidget';

globalThis.IS_REACT_ACT_ENVIRONMENT = true;

const client = {
  http: { baseUrl: 'https://api.example.test' },
  tokenStore: { getToken: () => 'jwt' },
  auth: { getSession: () => ({ avatarId: 'avatar-1' }) }
};

let root;
let host;
function render(element) {
  host = document.createElement('div');
  document.body.appendChild(host);
  root = createRoot(host);
  act(() => root.render(element));
}

afterEach(() => {
  act(() => root.unmount());
  host.remove();
  vi.mocked(messagingFromClient).mockClear();
});

function HookProbe(props) {
  useOASISMessaging(props);
  return null;
}

describe('messaging components: end-to-end encryption', () => {
  const cases = [
    ['<OASISMessaging>', (extra) => <OASISMessaging client={client} {...extra} />],
    ['<OASISChatWidget>', (extra) => <OASISChatWidget client={client} {...extra} />],
    ['useOASISMessaging', (extra) => <HookProbe client={client} {...extra} />]
  ];

  for (const [name, make] of cases) {
    it(`${name} creates its controller with encryption 'required' by default`, () => {
      render(make({}));
      expect(messagingFromClient).toHaveBeenCalledWith(client, 'avatar-1', { encryption: 'required' });
    });

    it(`${name} passes an explicit opt-out through`, () => {
      render(make({ encryption: 'off' }));
      expect(messagingFromClient).toHaveBeenCalledWith(client, 'avatar-1', { encryption: 'off' });
    });
  }
});
