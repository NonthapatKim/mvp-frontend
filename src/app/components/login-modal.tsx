'use client';

import { useDispatch } from 'react-redux';
import { AppDispatch } from '@/store';
import { setUser, setLoading } from '@/store/slices/authSlice';
import { loginWithGoogle } from '@/lib/authClient';

import apiClient from '@/api/apiClient';

import Image from 'next/image';
import React from 'react';
import { closeLoginModal } from '@/store/slices/uiSlice';


export default function LoginModal() {
    const dispatch = useDispatch<AppDispatch>();

    const handleLogin = async () => {
        try {
            dispatch(setLoading(true));
            const { token } = await loginWithGoogle();
            
            await apiClient.post("/auth/login", { id_token: token });
            
            const authRes = await apiClient.get('/auth'); 

            const user = authRes.data.user;
            dispatch(setUser(user));
            dispatch(closeLoginModal());
        } catch (error) {
            console.error('Login error:', error);
        } finally {
            dispatch(setLoading(false));
        }
    };

    return (
        <div
            className="fixed inset-0 bg-overlay/50 default-backdrop flex items-center justify-center z-50 font-adellesansThai"
            onClick={() => dispatch(closeLoginModal())}
        >
            <div
                className="bg-white rounded-lg shadow-lg w-full max-w-md p-8"
                onClick={(e) => e.stopPropagation()}
            >
                <div className="flex flex-1 flex-col gap-3 px-6 py-2">
                    <div className="flex flex-col items-center justify-center gap-y-6 p-6">
                        <Image
                            src="/tixxa-logo.png"
                            alt="tixxa-logo"
                            width={100}
                            height={56}
                        />
                        <div className="text-2xl font-bold">เข้าสู่ระบบ</div>

                        <button
                            type="button"
                            onClick={(e) => {
                                e.stopPropagation();
                                handleLogin();
                            }}
                            className="rounded-[100px] flex items-center justify-center gap-x-2 bg-white border border-grey-border text-foreground w-full py-5 text-xl font-semibold cursor-pointer"
                        >
                            <Image
                                src="/google-logo.png"
                                alt="google-logo"
                                width={24}
                                height={24}
                            />
                            เข้าสู่ระบบด้วย Google
                        </button>

                        <div className="text-gray text-sm text-center">
                            By proceeding, you confirm that you&apos;re 16 years or older and agree with our{' '}
                            <a className="text-tertiary" target="_blank" href="/terms-of-service">
                                เงื่อนไขและข้อตกลงในการให้บริการ
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </div>

    );
}
