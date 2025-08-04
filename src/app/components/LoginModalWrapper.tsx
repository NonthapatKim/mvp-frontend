'use client';

import { useSelector } from 'react-redux';
import { RootState } from '@/store';
import LoginModal from './login-modal';

export default function LoginModalWrapper() {
  const showLoginModal = useSelector((state: RootState) => state.ui.showLoginModal);

  return showLoginModal ? <LoginModal /> : null;
}
