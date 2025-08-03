import Image from 'next/image';
import styles from './email.module.css';

export default function EmailChooser({ unknown }) {

    if (unknown) {
        return (
            <div className={styles.__container}>
                <div className={styles.__dp_pic}>
                    <svg aria-hidden="true" className="Qk3oof" fill="currentColor" focusable="false" width="24px" height="24px" viewBox="0 0 24 24" xmlns="https://www.w3.org/2000/svg"><path d="M12,2C6.48,2,2,6.48,2,12c0,5.52,4.48,10,10,10c5.52,0,10-4.48,10-10C22,6.48,17.52,2,12,2z M7.07,18.28 c0.43-0.9,3.05-1.78,4.93-1.78s4.51,0.88,4.93,1.78C15.57,19.36,13.86,20,12,20S8.43,19.36,7.07,18.28z M18.36,16.83 c-1.43-1.74-4.9-2.33-6.36-2.33s-4.93,0.59-6.36,2.33C4.62,15.49,4,13.82,4,12c0-4.41,3.59-8,8-8c4.41,0,8,3.59,8,8 C20,13.82,19.38,15.49,18.36,16.83z"></path><path d="M12,6c-1.94,0-3.5,1.56-3.5,3.5S10.06,13,12,13c1.94,0,3.5-1.56,3.5-3.5S13.94,6,12,6z M12,11c-0.83,0-1.5-0.67-1.5-1.5 C10.5,8.67,11.17,8,12,8c0.83,0,1.5,0.67,1.5,1.5C13.5,10.33,12.83,11,12,11z"></path></svg>
                </div>
                <div className={styles.__acc_info}>
                    <span className={styles.__unknown_acc}>Use another account</span>
                </div>
            </div>

        )
    } else {
        return (
            <div className={styles.__container}>
                <div className={styles.__dp_pic}>
                    <Image src={'/unnamed.gif'} width={30} height={30} alt='__profile_picture' />
                </div>
                <div className={styles.__acc_info}>
                    <span className={styles.__acc_name}>Ansh Varshney</span>
                    <span className={styles.__acc_email}>anshvar19@gmail.com</span>
                </div>
            </div>
        )
    }
}