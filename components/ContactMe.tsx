"use client";
import { EnvelopeIcon, PhoneIcon } from "@heroicons/react/16/solid";
import { MapPinIcon } from "lucide-react";
import { useForm } from "react-hook-form";
import { useToast } from "./ui/use-toast";
import { useState } from "react";

type Inputs = {
  name: string;
  email: string;
  subject: string;
  message: string;
};

const ContactMe = () => {
  

  // const onSubmit: SubmitHandler<Inputs> = (formData) => {
  //   setIsSubmitting(true);
  //   fetch("/api/contact", {
  //     method: "POST",
  //     headers: {
  //       Accept: "application/json, text/plain, */*",
  //       "Content-Type": "application/json",
  //     },
  //     body: JSON.stringify(formData),
  //   })
  //     .then((response) => {
  //       if (!response.ok) {
  //         throw new Error("Network response was not ok");
  //       }
  //       return response.json();
  //     })
  //     .then((data) => {
  //       toast({
  //         variant: "default",
  //         title: "Email Sent!",
  //         description: "Your message has been sent successfully.",
  //       });
  //       reset();
  //     })
  //     .catch((error) => {
  //       console.error("There was an error!", error);
  //       toast({
  //         variant: "destructive",
  //         title: "Uh oh! Something went wrong.",
  //         description: "There was a problem with your request.",
  //       });
  //     })
  //     .finally(() => {
  //       setIsSubmitting(false);
  //     });
  // };

  return (
    <div className="h-screen flex relative flex-col text-center md:text-left md:flex-row px-10 justify-center mx-auto items-center overflow-hidden">
      <div className="flex flex-col px-4 space-y-5 lg:space-y-10">
        <h4 className="text-2xl lg:text-4xl font-semibold">
          The Kind of Employee You Want to{" "}
          <span className="text-[#F7AB0A]">Hire. </span>:{")"}
        </h4>
        <div className="space-y-5">
          <div
            className="flex items-center space-x-2 
          lg:space-x-5 justify-center"
          >
          </div>
          <div className="flex items-center lg:space-x-5 space-x-2 justify-center">
            <EnvelopeIcon className="h-7 w-7 animate-pulse text-[#F7AB0A]" />
            <p className="text-xl lg:text-2xl">tirththakkar15@yahoo.com</p>
          </div>
          <div className="flex items-center lg:space-x-5 space-x-2 justify-center">
            <EnvelopeIcon className="h-7 w-7 animate-pulse text-[#F7AB0A]" />
            <p className="text-xl lg:text-2xl">tirththakkar713@gmail.com</p>
          </div>
          <div
            className="flex items-center space-x-2 
          lg:space-x-5 justify-center"
          >
            <MapPinIcon className="h-7 w-7 animate-pulse text-[#F7AB0A]" />
            <p className="text-xl lg:text-2xl">Brampton, ON , CA</p>
          </div>
        </div>

      </div>
    </div>
  );
};

export default ContactMe;
