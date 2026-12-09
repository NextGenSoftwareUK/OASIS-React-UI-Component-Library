import React, { useEffect, useMemo, useRef, useSyncExternalStore } from 'react';
import { messagingFromClient, createMessagingView } from '@oasisomniverse/web4-api/messaging';
import { messagingEncryption } from './messagingEncryption';

/** Avatar id of the signed-in OASISClient session, unless one is passed explicitly. */
function resolveAvatarId(client, avatarId) {
  return avatarId || client?.auth?.getSession?.()?.avatarId;
}

/**
 * Creates, starts and disposes an offline-first messaging controller for the signed-in avatar
 * (OASIS SSO / HerzID). Share the result between <OASISMessaging> and <OASISChatWidget>.
 * End-to-end encryption is 'required' unless `encryption` is 'whenAvailable' or 'off' (local tests only).
 */
export function useOASISMessaging({ client, avatarId, encryption }) {
  const id = resolveAvatarId(client, avatarId);
  const mode = messagingEncryption(encryption);
  const controller = useMemo(() => (client && id ? messagingFromClient(client, id, { encryption: mode }) : null), [client, id, mode]);
  useEffect(() => {
    if (!controller) return undefined;
    controller.start();
    return () => controller.dispose();
  }, [controller]);
  return controller;
}

const EMPTY_STATE = { connection: 'offline', conversations: [], messages: {}, typing: {}, pendingCount: 0 };

/** Live messaging state (conversations, messages, connection, pending count) for custom UIs. */
export function useOASISMessagingState(controller) {
  return useSyncExternalStore(
    (cb) => (controller ? controller.subscribe(() => cb()) : () => {}),
    () => (controller ? controller.getState() : EMPTY_STATE),
    () => EMPTY_STATE
  );
}

/**
 * OASISMessaging — complete chat: conversations, groups, receipts, typing, offline banner.
 * Messages are saved locally and sent when the network returns.
 *
 * Props: client (OASISClient, signed in) | controller (shared), avatarId?, theme ('oasis'|'dark'|'light'),
 * resolveName(avatarId), initialConversationId, allowNewConversations, placeholder, style,
 * encryption ('required' default | 'whenAvailable' | 'off' for local tests; a shared controller keeps its own mode).
 */
export function OASISMessaging({ client, avatarId, controller: shared, encryption, theme = 'oasis', resolveName, initialConversationId, allowNewConversations, placeholder, style }) {
  const own = useOASISMessaging({ client: shared ? null : client, avatarId, encryption });
  const controller = shared || own;
  const host = useRef(null);
  useEffect(() => {
    if (!host.current || !controller) return undefined;
    const view = createMessagingView(host.current, controller, { theme, resolveName, initialConversationId, allowNewConversations, placeholder });
    return () => view.destroy();
  }, [controller, theme, resolveName, initialConversationId, allowNewConversations, placeholder]);
  return <div ref={host} style={{ height: '100%', minHeight: 360, ...style }} />;
}

export default OASISMessaging;
