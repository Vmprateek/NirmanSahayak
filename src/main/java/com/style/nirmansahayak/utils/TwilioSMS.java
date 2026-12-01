package com.style.nirmansahayak.utils;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Component;

import com.twilio.Twilio;
import com.twilio.rest.api.v2010.account.Message;
import com.twilio.type.PhoneNumber;
@Component
public class TwilioSMS {

	

    @Value("${twilio.accountSid}")
    private String accountSid;

    @Value("${twilio.authToken}")
    private String authToken;

    @Value("${twilio.phoneNumber}")
    private String twilioPhoneNumber;

    public  void sendMessage(String msg,String phoneNumber ) {
        Twilio.init(accountSid, authToken);

        // Send the SMS
        Message message = Message.creator(
                new PhoneNumber(phoneNumber),  // To phone number
                new PhoneNumber(twilioPhoneNumber), // From Twilio phone number
                msg)  // Message body
            .create();

        // Print the SID of the sent message
        System.out.println("Message SID: " + message.getSid());
    }
}
