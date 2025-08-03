import Link from 'next/link';
import styles from './signup.module.css'
import Image from 'next/image';

export const metadata = {
    title: "Sign in -  Slew accounts",
    description: "Manage your info, privacy and security to make Slew work better for you.",
};

export default async function Home({params}) {
    const step = (await params).step;

    if (step == "email") {
        return(
            <div className={styles.__container}>
            <div className={styles.__main} >
                <div className={styles.__left_container} style={{maxWidth: '490px !important'}}>
                    <Image alt="slew_logo" src="/slew_purple_log.png" width={113.65} height={48} loading='lazy' />
                    <div className={styles.__content}>
                        <h1><span>Sign in</span></h1>
                        <span>with your Slew Account. This account will be available to other Slew apps in the browser.</span>
                    </div>
                </div>
                <div className={styles.__right_container}>
                    <form action="" method="post">
                        <div className={styles.__input_text}>
                            <input type="email" className={styles.__input} placeholder='Email Address' aria-disabled="false" autoCapitalize="sentences" name="firstName" required />
                            <label className={styles.__label} htmlFor="firstname">Email Address</label>
                        </div>
                        <div className={styles.__input_text}>
                            <input type="password" aria-disabled="false" placeholder='Password' autoCapitalize="sentences" name="Password" required />
                            <label htmlFor="Password">Password</label>
                        </div>
                        <div className={styles.__input_btn}>
                            <Link href={"/v3/signup/name"}>Create account</Link>
                            <button>Next</button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
        )
    }
}
