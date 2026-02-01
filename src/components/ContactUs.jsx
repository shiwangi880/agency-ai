import React from 'react';
import Title from './Title';
import toast from 'react-hot-toast';
import assets from '../assets/assets';
import {motion} from 'motion/react';


const ContactUs = () => {
  const onSubmit = async (event) => {
    event.preventDefault();

    const formData = new FormData(event.target);
    formData.append('access_key', '347f5a0d-97b9-41cd-b172-397846ce103c');

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        body: formData,
      });

      const data = await response.json();

      if (data.success) {
        toast.success('Thank you for your submission');
        event.target.reset();
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.message);
    }
  };

  return (
    <motion.section

    initial='hidden'
    whileInView='visible'
    viewport={{once:true}}
    transition={{staggerChildren:0.2}}
       
      id='contact-us'
      className='flex flex-col items-center gap-7 px-4 sm:px-12 lg:px-24 xl:px-40 pt-30 text-gray-700 dark:text-white'
    >
      <Title
        title='Reach out to us'
        desc='From strategy to execution, we craft digital solutions that move your business forward.'
      />

      <motion.form
      
      initial={{opacity:0, y:30}}
      whileInView={{opacity:1, Y:0}}
      transition={{duration:0.5, delay:0.4}}
      viewport={{once:true}}

        onSubmit={onSubmit}
        className='grid sm:grid-cols-2 gap-5 max-w-2xl w-full'
        noValidate
      >
        <div>
          <label htmlFor='name' className='mb-2 block text-sm font-medium'>
            Your name
          </label>
          <div className='flex items-center pl-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800'>
            <img src={assets.person_icon} alt='Person icon' />
            <input
              id='name'
              name='name'
              type='text'
              placeholder='Enter your name'
              className='w-full p-3 text-sm outline-none bg-transparent dark:text-white'
              required
            />
          </div>
        </div>

        <div>
          <label htmlFor='email' className='mb-2 block text-sm font-medium'>
            Email id
          </label>
          <div className='flex items-center pl-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800'>
            <img src={assets.email_icon} alt='Email icon' />
            <input
              id='email'
              name='email'
              type='email'
              placeholder='Enter your email'
              className='w-full p-3 text-sm outline-none bg-transparent dark:text-white'
              required
            />
          </div>
        </div>

        <div className='sm:col-span-2'>
          <label htmlFor='message' className='mb-2 block text-sm font-medium'>
            Message
          </label>
          <textarea
            id='message'
            name='message'
            rows={8}
            placeholder='Enter your message'
            className='w-full p-3 text-sm outline-none rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 dark:text-white'
            required
          />
        </div>

        <button
          type='submit'
          className='w-max flex gap-2 bg-primary text-white text-sm px-10 py-3 rounded-full cursor-pointer hover:scale-105 transition-all'
        >
          Submit <img src={assets.arrow_icon} alt='Arrow icon' className='w-4' />
        </button>
      </motion.form>
    </motion.section>
  );
};

export default ContactUs;
