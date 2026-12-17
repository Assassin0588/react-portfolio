import { useState } from 'react'
import {
  CheckCircleOutlined,
  GithubOutlined,
  LinkedinOutlined,
  MailOutlined,
  SendOutlined,
} from '@ant-design/icons'
import Reveal from '../components/Reveal'
import { Input, message } from 'antd';
import { addDoc, collection } from 'firebase/firestore';
import { firestore } from '../config/firebase';
const data = { name: "", email: "", description: "" }
const Contact = () => {
  const [form, setForm] = useState(data)
  const [submitted, setSubmitted] = useState(false)

  // Input fiedls

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    })
  }
  const handleSubmit = async (event) => {
    event.preventDefault()
    let { name, email, description } = form
    if (!name || !email || !description) { return message.error("Please fill all the fields") }
    name = name.trim()
    email = email.trim()
    description = description.trim()
    setSubmitted(true)
    
    // firebase

    try {
      await addDoc(collection(firestore, "mail"), {
        to: "codewithawais.pk@gmail.com", // Replace with your receiving email
        message: {
          subject: `New Contact Message from ${form.name}`,
          text: `Name: ${form.name}\nEmail: ${form.email}\nMessage:\n${form.description}`,
          html: `
            <h3>New Contact Form Submission</h3>
            <p><strong>Name:</strong> ${form.name}</p>
            <p><strong>Email:</strong> ${form.email}</p>
            <p><strong>Message:</strong><br/>${form.description}</p>
          `

        }
      });
      setForm({ name: "", email: "", description: "" }); // Reset form
    } catch (error) {
      console.error("Error sending message:", error);
    }
  }

  return (
    <section id="contact" className="scroll-mt-20 py-24 bg-white">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="text-xs font-semibold uppercase tracking-widest text-emerald-600">
              Let&apos;s Connect
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mt-2">
              Get in Touch
            </h2>
            <p className="text-slate-600 mt-3 text-base sm:text-lg">
              Have a project in mind or looking for a developer ? Send a message below.
            </p>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-5 gap-8 items-start">
          <Reveal delay={100} className="md:col-span-2 space-y-4">
            <div className="rounded-2xl border border-slate-200 p-6 bg-slate-50/70 space-y-5">
              <h3 className="text-lg font-bold text-slate-900">Direct Channels</h3>

              <p
                className="flex items-center gap-3 p-3 rounded-xl bg-white border border-slate-200/80 hover:border-emerald-300 hover:-translate-y-0.5 transition-all duration-200"
              >
                <span className="w-10 h-10 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center text-lg">
                  <MailOutlined />
                </span>
                <div>
                  <p className="text-xs text-slate-500 font-medium">Email</p>
                  <p className="text-sm font-semibold text-slate-900">codewithawais@gmail.com</p>
                </div>
              </p>

              <a
                href="https://github.com/Assassin0588?tab=repositories"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-3 p-3 rounded-xl bg-white border border-slate-200/80 hover:border-emerald-300 hover:-translate-y-0.5 transition-all duration-200"
              >
                <span className="w-10 h-10 rounded-lg bg-slate-100 text-slate-800 flex items-center justify-center text-lg">
                  <GithubOutlined />
                </span>
                <div>
                  <p className="text-xs text-slate-500 font-medium">GitHub</p>
                  <p className="text-sm font-semibold text-slate-900">View Repositories</p>
                </div>
              </a>

              <a
                href="https://www.linkedin.com/in/code-dev-109097457/"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-3 p-3 rounded-xl bg-white border border-slate-200/80 hover:border-emerald-300 hover:-translate-y-0.5 transition-all duration-200"
              >
                <span className="w-10 h-10 rounded-lg bg-sky-50 text-sky-600 flex items-center justify-center text-lg">
                  <LinkedinOutlined />
                </span>
                <div>
                  <p className="text-xs text-slate-500 font-medium">LinkedIn</p>
                  <p className="text-sm font-semibold text-slate-900">Connect Professionally</p>
                </div>
              </a>
            </div>
          </Reveal>

          <Reveal delay={200} className="md:col-span-3">
            <form
              onSubmit={handleSubmit}
              className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-xs space-y-5"
            >
              {submitted && (
                <div className="flex items-center gap-2.5 p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-sm font-medium animate-fade-up">
                  <CheckCircleOutlined className="text-emerald-600 text-base" />
                  Thanks for reaching out! Your message has been received.
                </div>
              )}
              {!submitted && (
                <div className="flex items-center align-center justify-center gap-2.5 p-4 rounded-xl bg-emerald-500 border border-emerald-200 text-black text-lg font-medium animate-fade-up">
                 
                  Contact Us
                </div>
              )}
              <div className="mt-8 flex flex-col gap-3 sm:flex-col sm:justify-center">
                <Input size='large' placeholder='Enter Your Name' name='name' onChange={handleChange} />
                <Input size='large' placeholder='Enter Your Email' name='email' onChange={handleChange} />
                <Input.TextArea size='large' placeholder='Tell us your problem' name='description' onChange={handleChange} />
              </div>
              <button
                type="submit"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-emerald-400 hover:bg-emerald-500 text-slate-950 font-semibold text-sm shadow-xs hover:shadow-md transition-all duration-200 hover:-translate-y-0.5 cursor-pointer"
                onClick={handleSubmit}
              >
                <SendOutlined />
                Send Message
              </button>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

export default Contact
