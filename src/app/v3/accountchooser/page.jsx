import Link from 'next/link';
import styles from './signup.module.css'
import Image from 'next/image';
import EmailChooser from '@/components/emailChooser/emailChooser';

export const metadata = {
    title: "Sign in -  Slew accounts",
    description: "Manage your info, privacy and security to make Slew work better for you.",
};

export default async function Home() {

    return (
        <div className={styles.__container}>
            <div className={styles.__main} >
                <div className={styles.__left_container} style={{ maxWidth: '490px !important' }}>
                    <Image alt="slew_logo" src="/slew_purple_log.png" width={113.65} height={48} loading='lazy' />
                    <div className={styles.__content}>
                        <h1><span>Choose Account</span></h1>
                        <span>Select one of your account to continue.</span>
                    </div>
                </div>
                <div className={styles.__right_container}>
                    <div className={styles.__acc_choose}>
                        <EmailChooser />
                        <EmailChooser unknown={true} />
                    </div>
                </div>
            </div>
        </div>
    )

}
