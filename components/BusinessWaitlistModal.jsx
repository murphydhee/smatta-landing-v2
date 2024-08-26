import React, { useState } from 'react';
import '@/styles/components/TalentWaitlistModal.scss';
import icon from '@/assets/svgs/waitlist.svg';
import Image from 'next/image';
import WaitlistInput from './WaitlistInput';
import CheckBox from './CheckBox';
import { useJoinBusinessWaitlist } from '@/hooks/useJoinBusinessWaitlist';
import { useForm } from 'react-hook-form';
import { useWaitlistStore } from '@/store/waitlistStore';
import doodle from '@/assets/svgs/doodle.svg';
import logo from '@/assets/svgs/logo.svg';
import Linkedin from '@/assets/svgs/li.svg';
import Twitter from '@/assets/svgs/tw.svg';
import Facebook from '@/assets/svgs/fb.svg';
import Instagram from '@/assets/svgs/ig.svg';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';

const BusinessWaitlistModal = () => {
  const formSchema = z.object({
    fullName: z
      .string()
      .min(1, 'This field is required')
      .refine(
        (val) => {
          if (typeof val !== 'string') return false;
          const nameParts = val.trim().split(' ');
          return (
            nameParts.length === 2 &&
            nameParts[0].length > 0 &&
            nameParts[1].length > 0
          );
        },
        {
          message: 'Full Name must include both first and last name',
        },
      ),
    businessName: z.string().min(1, 'This field is required'),
    businessIndustry: z.string().min(1, 'This field is required'),
    email: z.string().email({ message: 'Invalid email address' }),
  });

  const { joinWaitlist, isJoiningWaitlist, waitlistMessage, isSuccess } =
    useJoinBusinessWaitlist();
  const showJoinWaitlistSuccessful = useWaitlistStore(
    (state) => state.showJoinWaitlistSuccessful,
  );

  const { register, handleSubmit, formState } = useForm({
    resolver: zodResolver(formSchema, {}, { raw: true }),
    mode: 'onBlur',
  });
  const { errors } = formState;

  // State to manage the checkbox
  const [isSubscribed, setIsSubscribed] = useState(false);

  const onSubmit = (data) => {
    const formData = {
      ...data,
      isSubscribed,
    };
    console.log('waitlist data:', formData);

    try {
      joinWaitlist(formData);
    } catch (error) {
      console.error('Error joining waitlist:', error);
    }
  };

  return (
    <>
      {showJoinWaitlistSuccessful ? (
        <div className="wModal wModal--waitlist">
          <div className="wModal__waitLeft">
            <Image src={logo} alt="logo" className="wModal__waitLeft__logo" />
            <div className="wModal__waitLeft__mid">
              <p className="wModal__waitLeft__mid__heading">
                <span>THANK YOU</span> FOR JOINING OUR WAITLIST
              </p>
              <p className="wModal__waitLeft__mid__text">
                We just sent you a <span>confirmation email.</span> Stay tuned
                and while you wait, please share with friends and follow
                Colonees on all our socials.
              </p>
            </div>
            <div className="wModal__waitLeft__bottom">
              <Image src={Linkedin} alt="Linkedin" />
              <Image src={Facebook} alt="Facebook" />
              <Image src={Twitter} alt="Twitter" />
              <Image src={Instagram} alt="Instagram" />
            </div>
            <Image
              src={doodle}
              alt="dooodle icon"
              className="wModal__waitLeft__icon"
            />
          </div>
          <div className="wModal__waitRightBg" />
        </div>
      ) : (
        <form className="wModal" onSubmit={handleSubmit(onSubmit)}>
          <p className="wModal__heading">
            Join as a <span>Business</span>
          </p>
          <Image src={icon} alt="waitlist icon" className="wModal__icon" />
          <div className="wModal__box">
            <p className="wModal__box__heading">
              Please, fill out the form with your information.
            </p>
            <div className="wModal__box__cont">
              <div className="wModal__box__wrapper">
                <WaitlistInput
                  heading="Full Name"
                  placeholder="John Doe"
                  type="text"
                  id="fullName"
                  disabled={isJoiningWaitlist}
                  register={register}
                  fullName={true}
                  error={errors?.fullName?.message}
                />
                <WaitlistInput
                  heading="Business Name"
                  placeholder="Ex: Apple"
                  type="text"
                  id="businessName"
                  disabled={isJoiningWaitlist}
                  register={register}
                  fullName={false}
                  error={errors?.businessName?.message}
                />
              </div>
              <div className="wModal__box__wrapper">
                <WaitlistInput
                  heading="Email Address"
                  placeholder="name@company.com"
                  type="email"
                  id="email"
                  disabled={isJoiningWaitlist}
                  register={register}
                  fullName={false}
                  error={errors?.email?.message}
                />
                <WaitlistInput
                  heading="Business Industry"
                  placeholder="Ex: Fintech"
                  type="text"
                  id="businessIndustry"
                  disabled={isJoiningWaitlist}
                  register={register}
                  fullName={false}
                  error={errors?.businessIndustry?.message}
                />
              </div>
            </div>
            <div></div>
          </div>
          <div className="wModal__bottom">
            <CheckBox
              label="Yes, I would like to receive email and text messages with news from Colonees."
              checked={isSubscribed}
              onClick={() => setIsSubscribed(!isSubscribed)}
            />
            <button
              type="submit"
              disabled={isJoiningWaitlist}
              className="wModal__bottom__button"
            >
              {isJoiningWaitlist ? 'Joining waitlist...' : 'Join waitlist'}
            </button>
          </div>
        </form>
      )}
    </>
  );
};

export default BusinessWaitlistModal;
